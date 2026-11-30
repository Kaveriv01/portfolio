// src/components/Services.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const services = [
  {
    num: '01.',
    title: 'MERN Stack Web Development',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    description:
      'Designing & building scalable, modern, high-performance web applications focused on seamless user experiences, rock-solid security, and business growth.',
  },
  {
    num: '02.',
    title: 'Frontend Architecture & Responsive UI',
    tags: ['Tailwind CSS', 'Framer Motion', 'Micro-Interactions', 'Component Design', 'Mobile-First'],
    description:
      'Translating UI/UX designs into pixel-perfect, accessible, and responsive user interfaces that delight users on desktop, tablet, and mobile devices.',
  },
  {
    num: '03.',
    title: 'Backend Engineering & API Integrations',
    tags: ['RESTful APIs', 'Authentication', 'Database Optimization', 'SFTP Pipelines', 'Server Logic'],
    description:
      'Developing robust server-side APIs, database query optimizations (MongoDB, Oracle, SQL), and secure integrations with third-party web services.',
  },
  {
    num: '04.',
    title: 'Enterprise Banking & Financial Modules',
    tags: ['CKYC Workflows', 'PAN Verification', 'eKYC', 'Batch Processing', 'Compliance'],
    description:
      'Professional experience engineering secure enterprise banking modules, customer onboarding pipelines, and financial database operations.',
  },
  {
    num: '05.',
    title: 'E-commerce & Custom Web Platforms',
    tags: ['Inventory Tracking', 'Product Management', 'Cart & Wishlist', 'Order Pipelines'],
    description:
      'Building commercial e-commerce storefronts and custom operations platforms (JODO, Tarini, Venzo Wood CRM) tailored to business workflows.',
  },
];

export default function Services() {
  const [activeIdx, setActiveIdx] = useState(0);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-20 max-w-7xl mx-auto px-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ea580c]"></span>
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#6b5c52] dark:text-[#a8988d]">
              My Services &amp; Capabilities
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#1e130c] dark:text-white">
            How I Bring <span className="text-[#ea580c]">Ideas to Life</span>
          </h2>
        </div>

        <button
          onClick={scrollToContact}
          className="btn-accent text-xs uppercase tracking-wider font-bold self-start md:self-auto"
        >
          <span>Get in Touch</span>
          <ArrowUpRight size={15} />
        </button>
      </div>

      {/* Accordion / Tabbed Services List */}
      <div className="space-y-4">
        {services.map((item, idx) => {
          const isActive = activeIdx === idx;
          return (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              onClick={() => setActiveIdx(isActive ? -1 : idx)}
              className={`cursor-pointer rounded-2xl transition-all duration-300 border ${
                isActive
                  ? 'bg-[#1e130c] text-white border-[#1e130c] shadow-xl dark:bg-[#1a110a] dark:border-[#ea580c]/40'
                  : 'bg-white dark:bg-[#1f150f] text-[#1e130c] dark:text-white border-black/10 dark:border-white/10 hover:border-[#ea580c]/50'
              }`}
            >
              <div className="p-6 md:p-8 flex items-center justify-between">
                <div className="flex items-center gap-6 md:gap-10">
                  <span
                    className={`font-mono font-bold text-sm md:text-base ${
                      isActive ? 'text-[#ea580c]' : 'text-[#ea580c]/80'
                    }`}
                  >
                    {item.num}
                  </span>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight">
                    {item.title}
                  </h3>
                </div>

                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform shrink-0 ${
                    isActive
                      ? 'bg-[#ea580c] text-white rotate-45'
                      : 'bg-[#ea580c]/10 text-[#ea580c]'
                  }`}
                >
                  <ArrowUpRight size={18} />
                </div>
              </div>

              {/* Collapsible Content */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden px-6 md:px-8 pb-6 md:pb-8 pt-0"
                  >
                    <div className="pl-0 md:pl-16 space-y-4 pt-2 border-t border-white/10">
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map(tag => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white/90 border border-white/10"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-3xl">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
