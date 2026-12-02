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
    <section id="skills" className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-8 gap-3">
        <div>
          <div className="inline-flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-[#F05A16]" />
            <span className="text-[11px] sm:text-xs font-mono uppercase font-bold tracking-[0.16em] text-[#5E4E45] dark:text-[#C2B5AC]">
              Development Toolkit
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl md:text-[2.75rem] font-bold tracking-tight text-[#21140E] dark:text-[#F5F0E8]">
            Technology <span className="text-[#F05A16]">Ecosystem.</span>
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-[#5E4E45] dark:text-[#C2B5AC] max-w-md leading-relaxed">
          Full-stack web technologies, enterprise banking databases, e-commerce platforms, and modern development tools.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
        {skills.map((group, idx) => {
          const Icon = categoryIcons[group.id] || FiTool;
          const isHighlighted = activeId === group.id;

          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              onMouseEnter={() => setActiveId(group.id)}
              onMouseLeave={() => setActiveId(null)}
              className={`rounded-2xl p-4 sm:p-6 border transition-all duration-300 flex flex-col justify-between ${
                isHighlighted
                  ? 'bg-[#21140E] text-[#F5F0E8] border-[#F05A16] shadow-editorial -translate-y-1'
                  : 'bg-white dark:bg-[#281912] text-[#21140E] dark:text-[#F5F0E8] border-[#21140E]/10 dark:border-[#F5F0E8]/12'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                        isHighlighted
                          ? 'bg-[#F05A16] text-white'
                          : 'bg-[#E8DED1] dark:bg-[#21140E] text-[#F05A16]'
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-bold">{group.category}</h3>
                      <p
                        className={`text-[11px] sm:text-xs ${
                          isHighlighted ? 'text-[#C2B5AC]' : 'text-[#5E4E45] dark:text-[#C2B5AC]'
                        }`}
                      >
                        {group.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#F05A16] font-bold">
                    0{idx + 1}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-colors ${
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
