// src/components/Services.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiArrowRight,
  FiCheck,
  FiCode,
  FiLayout,
  FiShoppingBag,
  FiCpu,
  FiChevronDown,
  FiChevronUp,
} from 'react-icons/fi';

const services = [
  {
    id: 'mern',
    icon: FiCode,
    title: 'MERN Stack Development',
    featured: true,
    badge: 'MOST REQUESTED',
    projectType: 'MERN Web App',
    summary: 'Full-stack web apps built for speed, security, and real growth.',
    tags: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'SQL'],
    deliverables: [
      'Custom dashboards, CRMs & portals',
      'REST API & database architecture',
      'Role-based authentication & security',
      'Deployment & ongoing support',
    ],
  },
  {
    id: 'frontend',
    icon: FiLayout,
    title: 'Frontend & UI Architecture',
    featured: false,
    projectType: 'Frontend / UI Redesign',
    summary: 'Clean, mobile-first interfaces with smooth interactive motion.',
    tags: ['React.js', 'Tailwind CSS', 'Three.js', 'GSAP', 'Framer Motion'],
    deliverables: [
      'Responsive UI across all screens',
      'Reusable component design systems',
      'Interactive 3D & scroll animations',
      'SEO & Core Web Vitals tuning',
    ],
  },
  {
    id: 'ecommerce',
    icon: FiShoppingBag,
    title: 'E-commerce & Business Sites',
    featured: false,
    projectType: 'E-commerce / Shopify / WordPress',
    summary: 'Storefronts and corporate websites engineered to convert visitors.',
    tags: ['Shopify', 'WordPress', 'Custom Storefronts', 'Inventory'],
    deliverables: [
      'Shopify, WordPress & custom builds',
      'Product catalog, cart & wishlists',
      'Lead capture & inquiry workflows',
      'Multi-branch inventory tooling',
    ],
  },
  {
    id: 'ai',
    icon: FiCpu,
    title: 'AI Workflows & Automation',
    featured: false,
    projectType: 'AI Integration & Automation',
    summary: 'Smart AI integrations that reduce manual work and boost speed.',
    tags: ['AI Integrations', 'Automation', 'AI-Assisted Dev', 'APIs'],
    deliverables: [
      'AI-powered search & smart assistants',
      'Automated reporting & notifications',
      'Third-party API workflow pipelines',
      'Rapid AI-assisted prototyping',
    ],
  },
];

export default function Services({ onSelectProjectType }) {
  const [expandedId, setExpandedId] = useState('mern');

  const handleRequest = (projectType) => {
    if (onSelectProjectType) onSelectProjectType(projectType);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      className="py-12 sm:py-16 bg-[#EAF3FD] dark:bg-[#102036] border-y border-[#0F2744]/8 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Editorial Intro Column matching reference */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <span className="text-[11px] font-mono uppercase font-bold tracking-[0.18em] text-[#55657B] dark:text-[#A9B8CC] block mb-2">
              SERVICES &amp; CAPABILITIES
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2744] dark:text-white leading-tight mb-3">
              Clear Solutions.{' '}
              <span className="block font-script text-4xl sm:text-5xl text-[#2563EB] dark:text-[#FACC15]">
                Big Impact.
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-[#55657B] dark:text-[#A9B8CC] leading-relaxed mb-5">
              Flexible full-stack engineering for startups, growing businesses, and agencies — from initial UI design to production deployment.
            </p>
            <div className="hidden lg:inline-flex items-center gap-2 text-sm font-script text-[#2563EB] dark:text-[#FACC15]">
              <span>Pick a capability to start →</span>
            </div>
          </div>

          {/* Right Service Cards Grid */}
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-5">
            {services.map((item, idx) => {
              const Icon = item.icon;
              const isExpanded = expandedId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.38, delay: idx * 0.05 }}
                  className={`relative rounded-2xl bg-white dark:bg-[#13253E] p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 ${
                    item.featured
                      ? 'border-2 border-[#FACC15] shadow-cardSoft pt-8'
                      : 'border border-[#0F2744]/8 dark:border-white/10 shadow-cardSoft hover:border-[#2563EB]'
                  }`}
                >
                  {item.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-0.5 rounded-full bg-[#FACC15] text-[#0F2744] text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm whitespace-nowrap">
                      {item.badge}
                    </span>
                  )}

                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h3 className="font-display text-lg font-bold text-[#0F2744] dark:text-white">
                        {item.title}
                      </h3>
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                          item.featured
                            ? 'bg-[#FACC15] text-[#0F2744]'
                            : 'bg-[#EAF3FD] dark:bg-[#2563EB]/20 text-[#2563EB] dark:text-[#93C5FD]'
                        }`}
                      >
                        <Icon size={16} />
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#55657B] dark:text-[#A9B8CC] mb-4 leading-relaxed">
                      {item.summary}
                    </p>

                    {/* Expandable / Deliverable Checklist */}
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : item.id)}
                      className="text-xs font-semibold text-[#2563EB] dark:text-[#FACC15] inline-flex items-center gap-1 mb-3"
                    >
                      <span>{isExpanded ? 'Hide deliverables' : 'See what is included'}</span>
                      {isExpanded ? <FiChevronUp size={14} /> : <FiChevronDown size={14} />}
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <ul className="space-y-1.5 mb-4 pb-1">
                            {item.deliverables.map((d) => (
                              <li
                                key={d}
                                className="flex items-start gap-2 text-xs text-[#0F2744] dark:text-white/90"
                              >
                                <FiCheck size={14} className="text-[#2563EB] dark:text-[#FACC15] shrink-0 mt-0.5" />
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {item.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="badge-studio text-[10px]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRequest(item.projectType)}
                    className={`w-full py-2.5 rounded-full text-xs font-bold transition-all inline-flex items-center justify-center gap-1.5 ${
                      item.featured
                        ? 'btn-yellow shadow-sm'
                        : 'btn-outline-studio hover:!bg-[#2563EB] hover:!text-white hover:!border-[#2563EB]'
                    }`}
                  >
                    <span>Get Started</span>
                    <FiArrowRight size={13} />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
