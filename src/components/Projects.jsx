// src/components/Projects.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiExternalLink,
  FiGithub,
  FiArrowUpRight,
  FiX,
  FiCheckCircle,
  FiAlertTriangle,
  FiLayers,
  FiChevronLeft,
  FiChevronRight,
  FiLock,
  FiShield,
  FiDatabase,
  FiServer,
  FiFilter,
  FiTrendingUp,
  FiGlobe,
  FiCode,
  FiGrid,
} from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';
import projects from '../data/projects';
import Tilt3DCard from './Tilt3DCard';

const filters = ['All', 'Full Stack', 'E-commerce', 'Enterprise'];

function getDynamicSpan(index, total, isAllView) {
  if (isAllView) {
    if (index === 0) return 'lg:col-span-7';
    if (index === 1) return 'lg:col-span-5';
    return 'lg:col-span-6';
  }
  if (total === 1) return 'lg:col-span-12';
  if (total === 3) return 'lg:col-span-4';
  return 'lg:col-span-6';
}

function MockupPreview({ project }) {
  if (project.slug === 'venzowood-crm') {
    return (
      <div className="w-full h-full bg-[#0D0D16] text-[#F4F4F8] p-4 sm:p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <div className="bg-white rounded-lg px-3 py-1.5 shadow-sm flex items-center justify-center">
            <img
              src="/images/venzo-banner.png"
              alt="Venzo Wood CRM"
              loading="lazy"
              decoding="async"
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#8B5CF6]/15 border border-[#8B5CF6]/40 text-[#C4B5FD] text-[10px] font-mono font-bold uppercase tracking-wider">
            CRM Platform
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 my-3">
          {[
            { icon: FiLayers, label: 'Order Pipeline', sub: 'Live Kanban' },
            { icon: FiGrid, label: 'QR Certificates', sub: 'Automated PDF' },
            { icon: FiDatabase, label: 'Cloud Sync', sub: 'MongoDB + Supabase' },
            { icon: FiTrendingUp, label: 'Analytics', sub: 'Client Portal' },
          ].map(({ icon: Icon, label, sub }) => (
            <div
              key={label}
              className="rounded-xl bg-white/[0.04] border border-white/10 px-2.5 py-2 flex items-start gap-2"
            >
              <Icon size={13} className="text-[#8B5CF6] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-[#F4F4F8] truncate">{label}</p>
                <p className="text-[10px] text-[#A1A1B5] truncate">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-[#A1A1B5]">
          <span>Next.js • Node.js</span>
          <span className="text-emerald-400">Live</span>
        </div>
      </div>
    );
  }

  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.shortName} preview`}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
      />
    );
  }

  if (project.mockupVariant === 'enterprise') {
    return (
      <div className="w-full h-full bg-[#0D0D16] text-[#F4F4F8] p-4 sm:p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-2 min-w-0">
            <FiShield className="w-4 h-4 text-[#8B5CF6] shrink-0" />
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#C4B5FD] truncate">
              MISCOT Banking Module
            </span>
          </div>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-mono text-[#F4F4F8]/85 shrink-0">
            <FiLock size={10} /> Internal
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 my-3">
          {[
            { icon: FiShield, title: 'PAN & eKYC', sub: 'OVD Validation' },
            { icon: FiServer, title: 'SFTP Jobs', sub: 'Windows Services' },
            { icon: FiDatabase, title: 'Oracle DB', sub: 'Batch Processing', span: 'col-span-2 sm:col-span-1' },
          ].map(({ icon: Icon, title, sub, span }) => (
            <div
              key={title}
              className={`rounded-xl bg-white/[0.04] border border-white/10 p-2.5 flex items-center sm:block gap-2.5 ${span || ''}`}
            >
              <Icon size={14} className="text-[#2563EB] sm:mb-1.5 shrink-0" />
              <div>
                <span className="block text-[11px] font-bold text-[#F4F4F8]">{title}</span>
                <span className="block text-[10px] text-[#A1A1B5]">{sub}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-[10px] font-mono text-[#A1A1B5] flex items-center justify-between pt-2 border-t border-white/10">
          <span>VB.NET • ASP.NET</span>
          <span className="text-[#C4B5FD]">CKYC Core</span>
        </div>
      </div>
    );
  }

  if (project.mockupVariant === 'analytics') {
    return (
      <div className="w-full h-full bg-[#131322] text-[#F4F4F8] p-4 sm:p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-2 min-w-0">
            <FaGraduationCap className="w-4 h-4 text-[#8B5CF6] shrink-0" />
            <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#C4B5FD] truncate">
              Admission Cutoff Matcher
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-[#2563EB]/25 border border-[#2563EB]/50 text-white text-[10px] font-mono shrink-0">
            Predictor
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 my-3">
          <div className="rounded-xl bg-[#09090F]/80 border border-white/10 p-2.5 sm:p-3">
            <FiFilter size={13} className="text-[#8B5CF6] mb-1" />
            <p className="text-[11px] sm:text-xs font-bold text-[#F4F4F8]">Rank &amp; Score</p>
            <p className="text-[10px] text-[#A1A1B5]">Category Filter</p>
          </div>
          <div className="rounded-xl bg-[#09090F]/80 border border-white/10 p-2.5 sm:p-3">
            <FiTrendingUp size={13} className="text-[#2563EB] mb-1" />
            <p className="text-[11px] sm:text-xs font-bold text-[#F4F4F8]">Matched List</p>
            <p className="text-[10px] text-[#A1A1B5]">Cutoff Trends</p>
          </div>
        </div>

        <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-[#A1A1B5]">
          <span>React.js • Node.js</span>
          <span className="text-[#C4B5FD]">EdTech App</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#0D0D16] text-[#F4F4F8] p-4 sm:p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2 min-w-0">
          <FiGlobe className="w-4 h-4 text-[#8B5CF6] shrink-0" />
          <span className="font-mono text-[10px] sm:text-[11px] text-[#A1A1B5] truncate">{project.domainLabel}</span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#8B5CF6]/20 text-[#C4B5FD] text-[10px] font-mono font-bold shrink-0">
          Business Web
        </span>
      </div>

      <div className="my-3 grid grid-cols-12 gap-2 items-stretch">
        <div className="col-span-7 rounded-xl bg-white/[0.04] border border-white/10 p-3 flex flex-col justify-between">
          <p className="font-display text-sm sm:text-base font-bold text-[#F4F4F8]">{project.shortName}</p>
          <p className="text-[10px] sm:text-[11px] text-[#A1A1B5] leading-snug mt-1">
            Structured service pages &amp; conversion landing flow.
          </p>
        </div>
        <div className="col-span-5 rounded-xl bg-[#2563EB]/15 border border-[#2563EB]/35 p-3 flex flex-col justify-between">
          <FiCode size={14} className="text-[#C4B5FD]" />
          <div className="text-[10px] font-mono text-[#F4F4F8]">
            Responsive UI
            <span className="block text-[#A1A1B5]">Lead Flows</span>
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-[#A1A1B5]">
        <span>React.js • JavaScript</span>
        <span className="text-[#C4B5FD]">Corporate Web</span>
      </div>
    </div>
  );
}

function BentoProjectCard({ project, spanClass, index, onOpen }) {
  return (
    <Tilt3DCard
      layout
      maxTilt={5}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      onClick={() => onOpen(project)}
      className={`${spanClass} group cursor-pointer rounded-2xl overflow-hidden bg-[#11111C] light:bg-white shadow-card transition-colors duration-300 flex flex-col justify-between`}
    >
      <div style={{ transform: 'translateZ(12px)' }}>
        <div className="px-4 py-2.5 bg-[#09090F] text-[#F4F4F8] flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
            <span className="w-2 h-2 rounded-full bg-[#C4B5FD]/40" />
          </div>
          <span className="text-[10px] font-mono text-[#A1A1B5] truncate max-w-[180px]">
            {project.domainLabel}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#C4B5FD]">
            {project.liveUrl ? 'Live' : project.isEnterprise ? 'Enterprise' : 'System'}
          </span>
        </div>

        <div className="relative overflow-hidden bg-[#09090F] border-b border-white/10 min-h-[190px] sm:aspect-[16/10]">
          <MockupPreview project={project} />
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider text-[#C4B5FD] light:text-[#7C3AED]">
              {project.category}
            </span>
            {project.company && (
              <span className="text-[10px] sm:text-[11px] font-mono text-[#A1A1B5] light:text-[#52526B]">
                {project.company}
              </span>
            )}
          </div>

          <h3 className="font-display text-lg sm:text-xl font-bold text-[#F4F4F8] light:text-[#0F0F1A] group-hover:text-[#C4B5FD] light:group-hover:text-[#7C3AED] transition-colors mb-1.5">
            {project.title}
          </h3>

          <p className="text-xs sm:text-sm text-[#A1A1B5] light:text-[#52526B] leading-relaxed line-clamp-2 mb-3">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 4).map((t, ti) => (
              <span
                key={t}
                className={`badge-warm text-[10px] sm:text-[11px] ${ti === 3 ? 'hidden sm:inline-flex' : ''}`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        style={{ transform: 'translateZ(18px)' }}
        className="px-4 sm:px-5 py-3 border-t border-white/10 light:border-black/10 flex items-center justify-between gap-2 bg-[#0D0D16]/70 light:bg-[#F6F6FB]"
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen(project);
          }}
          className="text-xs font-semibold text-[#C4B5FD] light:text-[#5B21B6] hover:text-white transition-colors inline-flex items-center gap-1"
        >
          <span>Case Study</span>
          <FiArrowUpRight size={14} className="text-[#8B5CF6]" />
        </button>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold bg-gradient-to-r from-[#8B5CF6] to-[#2563EB] text-white hover:brightness-110 transition-all inline-flex items-center gap-1.5 shadow-sm"
          >
            <span>View Live</span>
            <FiExternalLink size={12} />
          </a>
        ) : (
          <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono bg-white/5 light:bg-black/5 text-[#A1A1B5] light:text-[#52526B] border border-white/10 light:border-black/10">
            {project.isEnterprise ? 'Internal App' : 'Academic App'}
          </span>
        )}
      </div>
    </Tilt3DCard>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.filterGroup === activeFilter);

  const selectedProject = selectedIndex !== null ? filteredProjects[selectedIndex] : null;

  const openModal = (project) => {
    const idx = filteredProjects.findIndex((p) => p.id === project.id);
    setSelectedIndex(idx >= 0 ? idx : 0);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % filteredProjects.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIndex, filteredProjects.length]);

  return (
    <section id="projects" className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 relative">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 sm:mb-10 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#8B5CF6] shadow-[0_0_8px_#8B5CF6]" />
            <span className="text-[11px] sm:text-xs font-mono uppercase font-bold tracking-[0.18em] text-[#C4B5FD] light:text-[#6D28D9]">
              Featured Projects
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F4F4F8] light:text-[#0F0F1A]">
            Selected Products &amp;{' '}
            <span className="bg-gradient-to-r from-[#8B5CF6] to-[#2563EB] bg-clip-text text-transparent">
              Systems.
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1 bg-[#11111C] light:bg-white p-1.5 rounded-full border border-white/10 light:border-black/10 w-fit">
          {filters.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => {
                  setActiveFilter(filter);
                  setSelectedIndex(null);
                }}
                className={`relative px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-medium transition-colors ${
                  active
                    ? 'text-white font-semibold'
                    : 'text-[#A1A1B5] light:text-[#52526B] hover:text-white light:hover:text-[#0F0F1A]'
                }`}
              >
                <span className="relative z-10">{filter}</span>
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#2563EB]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {filteredProjects.map((project, idx) => (
          <BentoProjectCard
            key={project.id}
            project={project}
            spanClass={getDynamicSpan(idx, filteredProjects.length, activeFilter === 'All')}
            index={idx}
            onOpen={openModal}
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#09090F]/85 backdrop-blur-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              className="bg-[#11111C] light:bg-white text-[#F4F4F8] light:text-[#0F0F1A] rounded-2xl sm:rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#8B5CF6]/35 shadow-glow relative"
              initial={{ scale: 0.96, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 16 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-[#11111C]/95 light:bg-white/95 backdrop-blur-md px-4 sm:px-6 py-3.5 border-b border-white/10 light:border-black/10 flex items-center justify-between gap-3 z-10">
                <div className="min-w-0">
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase font-bold text-[#C4B5FD] light:text-[#7C3AED] tracking-wider">
                    Case Study • {selectedProject.category}
                  </span>
                  <h3 id="project-modal-title" className="font-display text-base sm:text-xl font-bold truncate">
                    {selectedProject.title}
                  </h3>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex - 1 + filteredProjects.length) % filteredProjects.length)
                    }
                    className="p-2 rounded-full border border-white/15 light:border-black/15 hover:border-[#8B5CF6]"
                    aria-label="Previous project"
                  >
                    <FiChevronLeft size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((selectedIndex + 1) % filteredProjects.length)}
                    className="p-2 rounded-full border border-white/15 light:border-black/15 hover:border-[#8B5CF6]"
                    aria-label="Next project"
                  >
                    <FiChevronRight size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    className="p-2 rounded-full hover:bg-white/10 light:hover:bg-black/5 ml-1"
                    aria-label="Close case study"
                  >
                    <FiX size={19} />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-7 space-y-5">
                <div className="rounded-2xl overflow-hidden border border-white/10 min-h-[190px] sm:aspect-[16/9] max-h-72 w-full bg-[#09090F]">
                  <MockupPreview project={selectedProject} />
                </div>

                <p className="text-xs sm:text-base text-[#A1A1B5] light:text-[#52526B] leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="grid md:grid-cols-2 gap-3.5">
                  <div className="p-4 rounded-2xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/30">
                    <div className="flex items-center gap-2 text-[#C4B5FD] light:text-[#6D28D9] font-mono font-bold text-xs uppercase mb-1">
                      <FiAlertTriangle size={14} /> Problem Context
                    </div>
                    <p className="text-xs sm:text-sm text-[#F4F4F8]/90 light:text-[#0F0F1A] leading-relaxed">
                      {selectedProject.problemSolved}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#2563EB]/10 border border-[#2563EB]/30">
                    <div className="flex items-center gap-2 text-[#93C5FD] light:text-[#2563EB] font-mono font-bold text-xs uppercase mb-1">
                      <FiCode size={14} /> Engineering Approach
                    </div>
                    <p className="text-xs sm:text-sm text-[#F4F4F8]/90 light:text-[#0F0F1A] leading-relaxed">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#C4B5FD] light:text-[#6D28D9] mb-2 flex items-center gap-2">
                    <FiLayers size={14} /> Key Capabilities
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {selectedProject.features.map((f) => (
                      <div
                        key={f}
                        className="p-3 rounded-xl bg-white/[0.03] light:bg-[#F6F6FB] border border-white/10 light:border-black/10 flex items-start gap-2 text-xs sm:text-sm"
                      >
                        <FiCheckCircle size={15} className="text-[#8B5CF6] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#F4F4F8] light:text-[#0F0F1A] mb-1.5">
                    My Role &amp; Contributions
                  </h4>
                  <p className="text-xs sm:text-sm text-[#A1A1B5] light:text-[#52526B] leading-relaxed bg-white/[0.03] light:bg-[#F6F6FB] p-4 rounded-2xl border border-white/10 light:border-black/10">
                    {selectedProject.contribution}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#A1A1B5] mb-2">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tech.map((t) => (
                      <span key={t} className="badge-warm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 light:border-black/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-mono text-[#A1A1B5]">
                    {selectedIndex + 1} / {filteredProjects.length} Projects
                  </span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-accent text-xs py-2.5 px-5"
                      >
                        <FiExternalLink size={14} /> View Live Project
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-dark text-xs py-2.5 px-5"
                      >
                        <FiGithub size={14} /> GitHub Repository
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
