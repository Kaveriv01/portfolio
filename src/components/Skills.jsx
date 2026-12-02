// src/components/Skills.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiMonitor,
  FiServer,
  FiDatabase,
  FiShoppingBag,
  FiCpu,
  FiTool,
} from 'react-icons/fi';
import skills from '../data/skills';

const categoryIcons = {
  frontend: FiMonitor,
  backend: FiServer,
  databases: FiDatabase,
  'cms-ecommerce': FiShoppingBag,
  'ai-dev': FiCpu,
  tools: FiTool,
};

export default function Skills() {
  const [activeId, setActiveId] = useState(null);

  return (
    <section id="skills" className="py-20 sm:py-24 max-w-7xl mx-auto px-5 sm:px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F05A16]" />
            <span className="text-xs font-mono uppercase font-bold tracking-[0.16em] text-[#5E4E45] dark:text-[#C2B5AC]">
              Development Toolkit
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#21140E] dark:text-[#F5F0E8]">
            Technology <span className="text-[#F05A16]">Ecosystem.</span>
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-[#5E4E45] dark:text-[#C2B5AC] max-w-md leading-relaxed">
          Full-stack web technologies, enterprise banking databases, e-commerce platforms, and AI-assisted development tools used in production.
        </p>
      </div>

      {/* Connected Ecosystem Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((group, idx) => {
          const Icon = categoryIcons[group.id] || FiTool;
          const isHighlighted = activeId === group.id;

          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              onMouseEnter={() => setActiveId(group.id)}
              onMouseLeave={() => setActiveId(null)}
              className={`rounded-3xl p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between ${
                isHighlighted
                  ? 'bg-[#21140E] text-[#F5F0E8] border-[#F05A16] shadow-editorial -translate-y-1'
                  : 'bg-white dark:bg-[#281912] text-[#21140E] dark:text-[#F5F0E8] border-[#21140E]/10 dark:border-[#F5F0E8]/12'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                      isHighlighted
                        ? 'bg-[#F05A16] text-white'
                        : 'bg-[#E8DED1] dark:bg-[#21140E] text-[#F05A16]'
                    }`}
                  >
                    <Icon size={22} />
                  </div>
                  <span className="font-mono text-xs text-[#F05A16] font-bold">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold mb-1">{group.category}</h3>
                <p
                  className={`text-xs mb-5 ${
                    isHighlighted ? 'text-[#C2B5AC]' : 'text-[#5E4E45] dark:text-[#C2B5AC]'
                  }`}
                >
                  {group.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      isHighlighted
                        ? 'bg-white/10 text-[#F5F0E8] border border-white/15'
                        : 'bg-[#F5F0E8] dark:bg-[#21140E] text-[#21140E] dark:text-[#F5F0E8] border border-[#21140E]/10 dark:border-[#F5F0E8]/12'
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
