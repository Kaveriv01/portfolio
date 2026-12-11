// src/components/Projects.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiExternalLink,
  FiGithub,
  FiArrowRight,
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

function MockupPreview({ project }) {
  if (project.slug === 'venzowood-crm') {
    return (
      <div className="w-full h-full bg-[#0F2744] text-white p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <div className="bg-white rounded-lg px-2.5 py-1 shadow-sm flex items-center justify-center">
            <img
              src="/images/venzo-banner.png"
              alt="Venzo Wood CRM"
              loading="lazy"
              decoding="async"
              className="h-6 sm:h-7 w-auto object-contain"
            />
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#FACC15] text-[#0F2744] text-[10px] font-mono font-bold uppercase">
            CRM Platform
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 my-2.5">
          {[
            { icon: FiLayers, label: 'Order Pipeline', sub: 'Live Kanban' },
            { icon: FiGrid, label: 'QR Certificates', sub: 'Automated PDF' },
            { icon: FiDatabase, label: 'Cloud Sync', sub: 'MongoDB + Supabase' },
            { icon: FiTrendingUp, label: 'Analytics', sub: 'Client Portal' },
          ].map(({ icon: Icon, label, sub }) => (
            <div
              key={label}
              className="rounded-xl bg-white/10 border border-white/10 px-2.5 py-2 flex items-start gap-2"
            >
              <Icon size={13} className="text-[#FACC15] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-white truncate">{label}</p>
                <p className="text-[10px] text-white/70 truncate">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/75">
          <span>Next.js • Node.js</span>
          <span className="text-[#FACC15]">Live</span>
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
      <div className="w-full h-full bg-[#0F2744] text-white p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-2 min-w-0">
            <FiShield className="w-4 h-4 text-[#FACC15] shrink-0" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-white/85 truncate">
              MISCOT Banking Module
            </span>
          </div>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-mono text-white/90 shrink-0">
            <FiLock size={10} /> Internal
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 my-2.5">
          {[
            { icon: FiShield, title: 'PAN & eKYC', sub: 'OVD Validation' },
            { icon: FiServer, title: 'SFTP Jobs', sub: 'Windows Services' },
            { icon: FiDatabase, title: 'Oracle DB', sub: 'Batch Processing', span: 'col-span-2 sm:col-span-1' },
          ].map(({ icon: Icon, title, sub, span }) => (
            <div
              key={title}
              className={`rounded-xl bg-white/10 border border-white/10 p-2.5 flex items-center sm:block gap-2 ${span || ''}`}
            >
              <Icon size={13} className="text-[#FACC15] sm:mb-1 shrink-0" />
              <div>
                <span className="block text-[11px] font-bold text-white">{title}</span>
                <span className="block text-[10px] text-white/70">{sub}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-[10px] font-mono text-white/75 flex items-center justify-between pt-2 border-t border-white/10">
          <span>VB.NET • ASP.NET</span>
          <span className="text-[#FACC15]">CKYC Core</span>
        </div>
      </div>
    );
  }

  if (project.mockupVariant === 'analytics') {
    return (
      <div className="w-full h-full bg-[#EAF3FD] dark:bg-[#102036] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#0F2744]/10 dark:border-white/10 pb-2">
          <div className="flex items-center gap-2 text-[#0F2744] dark:text-white min-w-0">
            <FaGraduationCap className="w-4 h-4 text-[#2563EB] shrink-0" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider truncate">
              Admission Cutoff Matcher
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-[#2563EB] text-white text-[10px] font-bold shrink-0">
            Predictor
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 my-2.5">
          <div className="rounded-xl bg-white dark:bg-[#13253E] border border-[#0F2744]/8 dark:border-white/10 p-2.5">
            <FiFilter size={13} className="text-[#2563EB] mb-1" />
            <p className="text-[11px] font-bold text-[#0F2744] dark:text-white">Rank &amp; Score</p>
            <p className="text-[10px] text-[#55657B] dark:text-[#A9B8CC]">Category Filter</p>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#13253E] border border-[#0F2744]/8 dark:border-white/10 p-2.5">
            <FiTrendingUp size={13} className="text-[#EAB308] mb-1" />
            <p className="text-[11px] font-bold text-[#0F2744] dark:text-white">Matched List</p>
            <p className="text-[10px] text-[#55657B] dark:text-[#A9B8CC]">Cutoff Trends</p>
          </div>
        </div>

        <div className="pt-2 border-t border-[#0F2744]/10 dark:border-white/10 flex items-center justify-between text-[10px] font-mono text-[#55657B] dark:text-[#A9B8CC]">
          <span>React.js • Node.js</span>
          <span className="text-[#2563EB] dark:text-[#FACC15] font-semibold">EdTech App</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#0F2744] text-white p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2 min-w-0">
          <FiGlobe className="w-4 h-4 text-[#FACC15] shrink-0" />
          <span className="font-mono text-[10px] text-white/80 truncate">{project.domainLabel}</span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#2563EB] text-white text-[10px] font-mono font-bold shrink-0">
          Business Web
        </span>
      </div>

      <div className="my-2.5 grid grid-cols-12 gap-2 items-stretch">
        <div className="col-span-7 rounded-xl bg-white/10 border border-white/10 p-3 flex flex-col justify-between">
          <p className="font-display text-sm font-bold text-white">{project.shortName}</p>
          <p className="text-[10px] text-white/75 leading-snug mt-1">
            Structured service pages &amp; conversion landing flow.
          </p>
        </div>
        <div className="col-span-5 rounded-xl bg-[#FACC15] text-[#0F2744] p-3 flex flex-col justify-between">
          <FiCode size={14} />
          <div className="text-[10px] font-mono font-bold">
            Responsive UI
            <span className="block font-normal opacity-80">Lead Flows</span>
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/75">
        <span>React.js • JavaScript</span>
        <span className="text-[#FACC15]">Corporate Web</span>
      </div>
    </div>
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
    <section id="projects" className="py-12 sm:py-16 bg-[#FFFDF8] dark:bg-[#0B1626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Asymmetric Header + Filter Bar matching reference */}
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-8 sm:mb-10">
          <div className="lg:col-span-5">
            <span className="text-[11px] font-mono uppercase font-bold tracking-[0.18em] text-[#EAB308] block mb-1.5">
              SELECTED WORK
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F2744] dark:text-white mb-2">
              A few recent{' '}
              <span className="font-script text-4xl sm:text-5xl text-[#2563EB] dark:text-[#60A5FA]">
                favorites
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-[#55657B] dark:text-[#A9B8CC] max-w-md leading-relaxed">
              Every project is built with clean architecture, responsive layouts, and real business utility.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-wrap lg:justify-end items-center gap-2">
            <div className="flex flex-wrap items-center gap-1 bg-[#EAF3FD] dark:bg-[#13253E] p-1 rounded-2xl sm:rounded-full border border-[#0F2744]/8 dark:border-white/10 max-w-full">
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
                    className={`relative px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition-colors ${
                      active
                        ? 'text-white'
                        : 'text-[#55657B] dark:text-[#A9B8CC] hover:text-[#0F2744] dark:hover:text-white'
                    }`}
                  >
                    <span className="relative z-10">{filter}</span>
                    {active && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#2563EB]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clean 3-Column Studio Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredProjects.map((project, idx) => (
            <Tilt3DCard
              key={project.id}
              layout
              maxTilt={5}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              onClick={() => openModal(project)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-white dark:bg-[#13253E] border border-[#0F2744]/8 dark:border-white/10 shadow-cardSoft hover:shadow-cardHover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Preview Window */}
                <div className="relative overflow-hidden bg-[#EAF3FD] dark:bg-[#0B1626] min-h-[190px] sm:aspect-[16/10] border-b border-[#0F2744]/6 dark:border-white/10">
                  <MockupPreview project={project} />
                </div>

                {/* Short Tech Pills */}
                <div className="px-4 pt-3.5 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 3).map((t) => (
                    <span key={t} className="badge-studio text-[10px]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Bar matching reference: Title + Category on left, Yellow Circle Arrow on right */}
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#0F2744] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#FACC15] transition-colors truncate">
                    {project.shortName}
                  </h3>
                  <p className="text-xs text-[#55657B] dark:text-[#A9B8CC] truncate">
                    {project.category}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open live ${project.shortName}`}
                      className="p-2 rounded-full bg-[#EAF3FD] dark:bg-white/10 text-[#2563EB] dark:text-[#93C5FD] hover:bg-[#2563EB] hover:text-white transition-colors"
                    >
                      <FiExternalLink size={14} />
                    </a>
                  )}

                  <span
                    className="w-9 h-9 rounded-full bg-[#FACC15] text-[#0F2744] group-hover:bg-[#2563EB] group-hover:text-white transition-colors flex items-center justify-center shadow-sm"
                    aria-hidden="true"
                  >
                    <FiArrowRight size={15} />
                  </span>
                </div>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0C1E35]/75 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              className="bg-[#FFFDF8] dark:bg-[#13253E] text-[#0F2744] dark:text-white rounded-2xl sm:rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#0F2744]/12 dark:border-white/15 shadow-2xl relative"
              initial={{ scale: 0.96, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 16 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-[#FFFDF8]/95 dark:bg-[#13253E]/95 backdrop-blur-md px-4 sm:px-6 py-3.5 border-b border-[#0F2744]/10 dark:border-white/10 flex items-center justify-between gap-3 z-10">
                <div className="min-w-0">
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase font-bold text-[#2563EB] dark:text-[#FACC15] tracking-wider">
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
                    className="p-2 rounded-full border border-[#0F2744]/15 dark:border-white/15 hover:border-[#2563EB]"
                    aria-label="Previous project"
                  >
                    <FiChevronLeft size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((selectedIndex + 1) % filteredProjects.length)}
                    className="p-2 rounded-full border border-[#0F2744]/15 dark:border-white/15 hover:border-[#2563EB]"
                    aria-label="Next project"
                  >
                    <FiChevronRight size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 ml-1"
                    aria-label="Close case study"
                  >
                    <FiX size={19} />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-7 space-y-5">
                <div className="rounded-2xl overflow-hidden border border-[#0F2744]/10 dark:border-white/10 min-h-[190px] sm:aspect-[16/9] max-h-72 w-full bg-[#0F2744]">
                  <MockupPreview project={selectedProject} />
                </div>

                <p className="text-xs sm:text-base text-[#55657B] dark:text-[#A9B8CC] leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="grid md:grid-cols-2 gap-3.5">
                  <div className="p-4 rounded-2xl bg-[#FEF9C3]/60 dark:bg-[#FACC15]/10 border border-[#FACC15]/50">
                    <div className="flex items-center gap-2 text-[#B45309] dark:text-[#FACC15] font-bold text-xs uppercase mb-1">
                      <FiAlertTriangle size={14} /> Problem Context
                    </div>
                    <p className="text-xs sm:text-sm text-[#0F2744] dark:text-white/90 leading-relaxed">
                      {selectedProject.problemSolved}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#EAF3FD] dark:bg-[#2563EB]/15 border border-[#2563EB]/25">
                    <div className="flex items-center gap-2 text-[#2563EB] dark:text-[#93C5FD] font-bold text-xs uppercase mb-1">
                      <FiCode size={14} /> Engineering Approach
                    </div>
                    <p className="text-xs sm:text-sm text-[#0F2744] dark:text-white/90 leading-relaxed">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#FACC15] mb-2 flex items-center gap-2">
                    <FiLayers size={14} /> Key Capabilities
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {selectedProject.features.map((f) => (
                      <div
                        key={f}
                        className="p-3 rounded-xl bg-white dark:bg-[#0B1626] border border-[#0F2744]/8 dark:border-white/10 flex items-start gap-2 text-xs sm:text-sm"
                      >
                        <FiCheckCircle size={15} className="text-[#2563EB] dark:text-[#FACC15] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#0F2744] dark:text-white mb-1.5">
                    My Role &amp; Contributions
                  </h4>
                  <p className="text-xs sm:text-sm text-[#55657B] dark:text-[#A9B8CC] leading-relaxed bg-white dark:bg-[#0B1626] p-4 rounded-2xl border border-[#0F2744]/8 dark:border-white/10">
                    {selectedProject.contribution}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#55657B] dark:text-[#A9B8CC] mb-2">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tech.map((t) => (
                      <span key={t} className="badge-studio">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#0F2744]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-mono text-[#55657B] dark:text-[#A9B8CC]">
                    {selectedIndex + 1} / {filteredProjects.length} Projects
                  </span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-blue text-xs py-2.5 px-5"
                      >
                        <FiExternalLink size={14} /> View Live Project
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline-studio text-xs py-2.5 px-5"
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
