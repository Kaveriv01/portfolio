// src/components/Services.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight, FiPlus, FiMinus, FiCheckCircle } from 'react-icons/fi';
import MagneticButton from './MagneticButton';

const services = [
  {
    num: '01',
    title: 'MERN Stack Web Development',
    projectType: 'MERN Web App',
    summary: 'End-to-end full-stack applications engineered for speed, reliability, and scale.',
    tags: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'SQL', 'REST APIs'],
    deliverables: [
      'Custom dashboards, CRMs, and role-based web applications',
      'Clean REST API architecture with secure authentication & validation',
      'MongoDB, MySQL, PostgreSQL, and Oracle-backed data workflows',
    ],
  },
  {
    num: '02',
    title: 'Frontend Architecture & Responsive UI',
    projectType: 'Frontend / UI Redesign',
    summary: 'Futuristic, responsive interfaces with crisp typography, 3D depth, and smooth motion.',
    tags: ['React.js', 'Next.js', 'Tailwind CSS', 'Three.js', 'GSAP', 'Framer Motion'],
    deliverables: [
      'Reusable component libraries and scalable design systems',
      'Smooth micro-interactions and accessible keyboard navigation',
      'Pixel-accurate responsive layouts across mobile, tablet, and desktop',
    ],
  },
  {
    num: '03',
    title: 'E-commerce & Business Solutions',
    projectType: 'E-commerce / Shopify / WordPress',
    summary: 'Conversion-focused storefronts and operational tools tailored to real business growth.',
    tags: ['Shopify', 'WordPress', 'Custom Storefronts', 'Inventory Tracking', 'Cart & Checkout'],
    deliverables: [
      'Custom-coded e-commerce apps, WordPress websites, and Shopify stores',
      'Catalog filtering, wishlist/cart experiences, and multi-branch inventory',
      'Lead capture, inquiry pipelines, and SEO-structured landing pages',
    ],
  },
  {
    num: '04',
    title: 'AI-Powered Development & Automation',
    projectType: 'AI Integration & Automation',
    summary: 'Modern AI integrations and automated workflows that accelerate delivery and cut manual effort.',
    tags: ['AI Integrations', 'Workflow Automation', 'AI-Assisted Dev', 'API Orchestration'],
    deliverables: [
      'Integrating intelligent assistants, search, and content workflows into web apps',
      'Automating repetitive business operations, notifications, and data processing',
      'Rapid prototyping and production delivery powered by modern AI tooling',
    ],
  },
];

export default function Services({ onSelectProjectType }) {
  const [activeIdx, setActiveIdx] = useState(0);

  const handleServiceCta = (e, projectType) => {
    e.stopPropagation();
    if (onSelectProjectType) onSelectProjectType(projectType);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#8B5CF6] shadow-[0_0_8px_#8B5CF6]" />
            <span className="text-[11px] sm:text-xs font-mono uppercase font-bold tracking-[0.18em] text-[#C4B5FD] light:text-[#6D28D9]">
              What I Build
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F4F4F8] light:text-[#0F0F1A]">
            Services Designed for{' '}
            <span className="bg-gradient-to-r from-[#8B5CF6] to-[#2563EB] bg-clip-text text-transparent">
              Real Impact.
            </span>
          </h2>
        </div>

        <MagneticButton
          type="button"
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="btn-accent text-xs uppercase tracking-wider px-5 py-2.5 sm:px-6 sm:py-3 self-start md:self-auto"
        >
          <span>Start a Project</span>
          <FiArrowUpRight size={15} />
        </MagneticButton>
      </div>

      <div className="space-y-3.5">
        {services.map((item, idx) => {
          const isActive = activeIdx === idx;
          return (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className={`gradient-border-card rounded-2xl transition-all duration-300 overflow-hidden ${
                isActive
                  ? 'bg-[#141424] light:bg-white shadow-glow'
                  : 'bg-[#11111C]/75 light:bg-white/90 hover:bg-[#141424]'
              }`}
            >
              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => setActiveIdx(isActive ? -1 : idx)}
                className="w-full text-left p-4 sm:p-6 flex items-center justify-between gap-3 sm:gap-4"
              >
                <div className="flex items-start sm:items-center gap-3 sm:gap-7">
                  <span className="font-mono font-bold text-xs sm:text-sm text-[#8B5CF6] pt-1 sm:pt-0">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-display text-base sm:text-xl md:text-2xl font-bold tracking-tight text-[#F4F4F8] light:text-[#0F0F1A]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm mt-0.5 text-[#A1A1B5] light:text-[#52526B]">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <span
                  className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#8B5CF6] to-[#2563EB] text-white'
                      : 'bg-white/5 light:bg-black/5 text-[#C4B5FD] light:text-[#6D28D9]'
                  }`}
                >
                  {isActive ? <FiMinus size={16} /> : <FiPlus size={16} />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-6 pb-5 sm:pb-6 pt-2 md:pl-20 border-t border-white/10 light:border-black/10 space-y-3.5">
                      <ul className="space-y-1.5 pt-2">
                        {item.deliverables.map((del) => (
                          <li key={del} className="flex items-start gap-2 text-xs sm:text-sm text-[#F4F4F8]/90 light:text-[#0F0F1A]">
                            <FiCheckCircle size={14} className="text-[#8B5CF6] shrink-0 mt-0.5" />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.slice(0, 5).map((tag) => (
                            <span key={tag} className="badge-warm text-[11px]">
                              {tag}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => handleServiceCta(e, item.projectType)}
                          className="px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#2563EB] text-white hover:brightness-110 transition-all inline-flex items-center gap-1.5"
                        >
                          <span>Request This Service</span>
                          <FiArrowUpRight size={13} />
                        </button>
                      </div>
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
