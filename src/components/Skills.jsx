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

// Coordinates on a 400x360 constellation canvas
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
    <section id="skills" className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-3">
        <div>
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#8B5CF6] shadow-[0_0_8px_#8B5CF6]" />
            <span className="text-[11px] sm:text-xs font-mono uppercase font-bold tracking-[0.18em] text-[#C4B5FD] light:text-[#6D28D9]">
              Technology Constellation
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F4F4F8] light:text-[#0F0F1A]">
            Interactive Stack{' '}
            <span className="bg-gradient-to-r from-[#8B5CF6] to-[#2563EB] bg-clip-text text-transparent">
              Ecosystem.
            </span>
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-[#A1A1B5] light:text-[#52526B] max-w-md leading-relaxed">
          Select or hover any constellation node to inspect how frontend, backend, databases, e-commerce, and AI tools connect.
        </p>
      </div>

      {/* Interactive Constellation Stage */}
      <div className="grid lg:grid-cols-12 gap-6 items-center mb-8">
        {/* Desktop Interactive SVG Constellation */}
        <div className="hidden lg:block lg:col-span-7">
          <div className="gradient-border-card rounded-3xl bg-[#11111C] light:bg-white p-6 bg-cyber-grid relative overflow-hidden">
            <div className="relative mx-auto w-full max-w-[480px] aspect-[400/360]">
              <svg
                viewBox="0 0 400 360"
                className="w-full h-full overflow-visible"
                aria-label="Interactive technology constellation diagram"
              >
                <defs>
                  <linearGradient id="constellationGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#2563EB" />
                  </linearGradient>
                </defs>

                {/* Orbital Rings */}
                <circle
                  cx="200"
                  cy="180"
                  r="130"
                  fill="none"
                  stroke="rgba(139,92,246,0.16)"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="200"
                  cy="180"
                  r="72"
                  fill="none"
                  stroke="rgba(37,99,235,0.2)"
                />

                {/* Outer Polygon Links */}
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
                      stroke={highlighted ? 'url(#constellationGrad)' : 'rgba(196,181,253,0.18)'}
                      strokeWidth={highlighted ? 2 : 1}
                    />
                  );
                })}

                {/* Spokes from Core to Nodes */}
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
                      stroke={isActive ? '#8B5CF6' : 'rgba(139,92,246,0.2)'}
                      strokeWidth={isActive ? 2.5 : 1}
                    />
                  );
                })}
              </svg>

              {/* Center Core Node */}
              <div
                style={{ left: '50%', top: '50%' }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-[#09090F] light:bg-[#0F0F1A] border border-[#8B5CF6]/60 shadow-glow flex flex-col items-center justify-center text-center pointer-events-none"
              >
                <FiLayers size={18} className="text-[#C4B5FD] mb-1" />
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#F4F4F8]">
                  Full Stack
                </span>
                <span className="font-mono text-[9px] text-[#8B5CF6]">Core</span>
              </div>

              {/* 6 Interactive Nodes */}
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
                        ? 'bg-gradient-to-r from-[#8B5CF6] to-[#2563EB] text-white border-[#C4B5FD] scale-105 shadow-glow z-20'
                        : 'bg-[#09090F]/90 light:bg-white text-[#F4F4F8] light:text-[#0F0F1A] border-white/15 light:border-black/15 hover:border-[#8B5CF6] z-10'
                    }`}
                  >
                    <Icon size={14} className={isActive ? 'text-white' : 'text-[#C4B5FD] light:text-[#7C3AED]'} />
                    <span className="font-display text-xs font-semibold whitespace-nowrap">
                      {group.category}
                    </span>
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
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#2563EB] text-white border-transparent shadow-sm'
                    : 'bg-[#11111C] light:bg-white text-[#A1A1B5] light:text-[#52526B] border-white/10 light:border-black/10'
                }`}
              >
                <Icon size={13} />
                <span>{group.category}</span>
              </button>
            );
          })}
        </div>

        {/* Constellation Node Inspector */}
        <div className="lg:col-span-5">
          <motion.div
            key={activeGroup.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="gradient-border-card rounded-3xl p-6 sm:p-7 bg-[#11111C] light:bg-white shadow-card"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#2563EB] text-white flex items-center justify-center shadow-glow">
                  <ActiveIcon size={21} />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C4B5FD] light:text-[#7C3AED]">
                    Active Node
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F4F4F8] light:text-[#0F0F1A]">
                    {activeGroup.category}
                  </h3>
                </div>
              </div>
              <span className="font-mono text-xs text-[#8B5CF6] font-bold">
                {activeGroup.items.length} Tools
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#A1A1B5] light:text-[#52526B] mb-5 leading-relaxed">
              {activeGroup.subtitle}
            </p>

            <div className="flex flex-wrap gap-2">
              {activeGroup.items.map((item) => (
                <span key={item} className="badge-warm text-xs">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full Toolkit Overview Grid (Desktop/Tablet scannable cards) */}
      <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {skills.map((group, idx) => {
          const Icon = categoryIcons[group.id] || FiTool;
          const isSelected = activeId === group.id;

          return (
            <Tilt3DCard
              key={group.id}
              maxTilt={5}
              onClick={() => setActiveId(group.id)}
              onMouseEnter={() => setActiveId(group.id)}
              className={`cursor-pointer rounded-2xl p-5 border transition-colors duration-300 flex flex-col justify-between ${
                isSelected
                  ? 'bg-[#151526] light:bg-white border-[#8B5CF6]/60 shadow-glow'
                  : 'bg-[#11111C]/80 light:bg-white border-white/10 light:border-black/10'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#8B5CF6] to-[#2563EB] text-white'
                          : 'bg-white/5 light:bg-[#ECECF6] text-[#C4B5FD] light:text-[#6D28D9]'
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#F4F4F8] light:text-[#0F0F1A]">
                        {group.category}
                      </h3>
                      <p className="text-[11px] text-[#A1A1B5] light:text-[#52526B]">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#8B5CF6] font-bold">
                    0{idx + 1}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {group.items.map((item) => (
                  <span key={item} className="badge-warm text-[11px]">
                    {item}
                  </span>
                ))}
              </div>
            </Tilt3DCard>
          );
        })}
      </div>
    </section>
  );
}
