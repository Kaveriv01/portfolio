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
  FiLayers,
} from 'react-icons/fi';
import skills from '../data/skills';
import Tilt3DCard from './Tilt3DCard';

const categoryIcons = {
  frontend: FiMonitor,
  backend: FiServer,
  databases: FiDatabase,
  'cms-ecommerce': FiShoppingBag,
  'ai-dev': FiCpu,
  tools: FiTool,
};

const nodeCoords = {
  frontend: { x: 200, y: 54 },
  backend: { x: 332, y: 128 },
  databases: { x: 320, y: 264 },
  'cms-ecommerce': { x: 200, y: 312 },
  'ai-dev': { x: 80, y: 264 },
  tools: { x: 68, y: 128 },
};

const orbitalLinks = [
  ['frontend', 'backend'],
  ['backend', 'databases'],
  ['databases', 'cms-ecommerce'],
  ['cms-ecommerce', 'ai-dev'],
  ['ai-dev', 'tools'],
  ['tools', 'frontend'],
];

export default function Skills() {
  const [activeId, setActiveId] = useState(skills[0].id);
  const activeGroup = skills.find((g) => g.id === activeId) || skills[0];
  const ActiveIcon = categoryIcons[activeGroup.id] || FiTool;

  return (
    <section id="skills" className="py-12 sm:py-16 bg-[#FFFDF8] dark:bg-[#0B1626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-3">
          <div>
            <span className="text-[11px] sm:text-xs font-mono uppercase font-bold tracking-[0.18em] text-[#EAB308] block mb-1.5">
              DEVELOPMENT TOOLKIT
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0F2744] dark:text-white">
              Technology{' '}
              <span className="font-script text-3xl sm:text-5xl text-[#2563EB] dark:text-[#60A5FA]">
                Constellation
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#55657B] dark:text-[#A9B8CC] max-w-md leading-relaxed">
            Click or hover any constellation node to inspect how frontend, backend, databases, e-commerce, and AI tools connect.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-5 items-center mb-6 sm:mb-8">
          {/* Desktop Interactive SVG Constellation */}
          <div className="hidden lg:block lg:col-span-7">
            <div className="rounded-3xl bg-[#0F2744] text-white p-6 relative overflow-hidden shadow-cardSoft">
              <div className="relative mx-auto w-full max-w-[480px] aspect-[400/360]">
                <svg
                  viewBox="0 0 400 360"
                  className="w-full h-full overflow-visible"
                  aria-label="Interactive technology constellation diagram"
                >
                  <circle
                    cx="200"
                    cy="180"
                    r="130"
                    fill="none"
                    stroke="rgba(250,204,21,0.28)"
                    strokeDasharray="4 6"
                  />
                  <circle
                    cx="200"
                    cy="180"
                    r="72"
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                  />

                  {orbitalLinks.map(([a, b]) => {
                    const p1 = nodeCoords[a];
                    const p2 = nodeCoords[b];
                    const highlighted = activeId === a || activeId === b;
                    return (
                      <line
                        key={`${a}-${b}`}
                        x1={p1.x}
                        y1={p1.y}
                        x2={p2.x}
                        y2={p2.y}
                        stroke={highlighted ? '#FACC15' : 'rgba(255,255,255,0.16)'}
                        strokeWidth={highlighted ? 2 : 1}
                      />
                    );
                  })}

                  {skills.map((group) => {
                    const pos = nodeCoords[group.id];
                    const isActive = activeId === group.id;
                    return (
                      <line
                        key={`spoke-${group.id}`}
                        x1="200"
                        y1="180"
                        x2={pos.x}
                        y2={pos.y}
                        stroke={isActive ? '#FACC15' : 'rgba(37,99,235,0.4)'}
                        strokeWidth={isActive ? 2.5 : 1}
                      />
                    );
                  })}
                </svg>

                <div
                  style={{ left: '50%', top: '50%' }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-[#2563EB] border-2 border-[#FACC15] shadow-lg flex flex-col items-center justify-center text-center pointer-events-none"
                >
                  <FiLayers size={18} className="text-[#FACC15] mb-1" />
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                    Full Stack
                  </span>
                  <span className="font-mono text-[9px] text-white/80">Core</span>
                </div>

                {skills.map((group) => {
                  const pos = nodeCoords[group.id];
                  const Icon = categoryIcons[group.id] || FiTool;
                  const isActive = activeId === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onMouseEnter={() => setActiveId(group.id)}
                      onClick={() => setActiveId(group.id)}
                      style={{
                        left: `${(pos.x / 400) * 100}%`,
                        top: `${(pos.y / 360) * 100}%`,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-2 rounded-2xl border transition-all duration-300 flex items-center gap-2 ${
                        isActive
                          ? 'bg-[#FACC15] text-[#0F2744] border-white scale-105 shadow-lg z-20 font-bold'
                          : 'bg-[#0C1E35] text-white border-white/20 hover:border-[#FACC15] z-10'
                      }`}
                    >
                      <Icon size={14} className={isActive ? 'text-[#0F2744]' : 'text-[#FACC15]'} />
                      <span className="font-display text-xs whitespace-nowrap">{group.category}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile Constellation Selector Pills */}
          <div className="flex flex-wrap gap-2 lg:hidden">
            {skills.map((group) => {
              const Icon = categoryIcons[group.id] || FiTool;
              const isActive = activeId === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveId(group.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all inline-flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#2563EB] text-white border-transparent shadow-sm'
                      : 'bg-white dark:bg-[#13253E] text-[#0F2744] dark:text-white border-[#0F2744]/10 dark:border-white/10'
                  }`}
                >
                  <Icon size={13} />
                  <span>{group.category}</span>
                </button>
              );
            })}
          </div>

          {/* Node Inspector */}
          <div className="lg:col-span-5">
            <motion.div
              key={activeGroup.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-3xl p-5 sm:p-7 bg-white dark:bg-[#13253E] border border-[#0F2744]/10 dark:border-white/10 shadow-cardSoft"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-[#2563EB] text-white flex items-center justify-center shadow-sm shrink-0">
                    <ActiveIcon size={20} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#EAB308] font-bold">
                      Active Node
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F2744] dark:text-white truncate">
                      {activeGroup.category}
                    </h3>
                  </div>
                </div>
                <span className="font-mono text-xs text-[#2563EB] dark:text-[#FACC15] font-bold shrink-0 whitespace-nowrap">
                  {activeGroup.items.length} Tools
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#55657B] dark:text-[#A9B8CC] mb-5 leading-relaxed">
                {activeGroup.subtitle}
              </p>

              <div className="flex flex-wrap gap-2">
                {activeGroup.items.map((item) => (
                  <span key={item} className="badge-studio text-xs">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Desktop Scannable Grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {skills.map((group, idx) => {
            const Icon = categoryIcons[group.id] || FiTool;
            const isSelected = activeId === group.id;

            return (
              <Tilt3DCard
                key={group.id}
                maxTilt={4}
                onClick={() => setActiveId(group.id)}
                onMouseEnter={() => setActiveId(group.id)}
                className={`cursor-pointer rounded-2xl p-5 border transition-colors duration-300 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#0F2744] text-white border-[#2563EB] shadow-cardSoft'
                    : 'bg-white dark:bg-[#13253E] text-[#0F2744] dark:text-white border-[#0F2744]/8 dark:border-white/10'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                          isSelected
                            ? 'bg-[#FACC15] text-[#0F2744]'
                            : 'bg-[#EAF3FD] dark:bg-[#0B1626] text-[#2563EB] dark:text-[#FACC15]'
                        }`}
                      >
                        <Icon size={18} />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold">{group.category}</h3>
                        <p
                          className={`text-[11px] ${
                            isSelected ? 'text-white/75' : 'text-[#55657B] dark:text-[#A9B8CC]'
                          }`}
                        >
                          {group.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#2563EB] dark:text-[#FACC15] font-bold">
                      0{idx + 1}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                        isSelected
                          ? 'bg-white/10 text-white border border-white/15'
                          : 'bg-[#EAF3FD] dark:bg-[#0B1626] text-[#1D4ED8] dark:text-[#93C5FD]'
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
