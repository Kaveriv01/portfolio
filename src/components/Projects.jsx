// src/components/Projects.jsx
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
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
      <div className="w-full h-full bg-[#21140E] text-[#F5F0E8] p-4 sm:p-5 flex flex-col justify-between">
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
          <span className="px-2.5 py-1 rounded-full bg-[#F05A16]/15 border border-[#F05A16]/35 text-[#F05A16] text-[10px] font-mono font-bold uppercase tracking-wider">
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
              className="rounded-xl bg-white/[0.06] border border-white/10 px-2.5 py-2 flex items-start gap-2"
            >
              <Icon size={13} className="text-[#F05A16] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-[#F5F0E8] truncate">{label}</p>
                <p className="text-[10px] text-[#C2B5AC] truncate">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-[#C2B5AC]">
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
      <div className="w-full h-full bg-[#21140E] text-[#F5F0E8] p-4 sm:p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-2 min-w-0">
            <FiShield className="w-4 h-4 text-[#F05A16] shrink-0" />
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#F5F0E8]/85 truncate">
              MISCOT Banking Module
            </span>
          </div>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-mono text-[#F5F0E8]/85 shrink-0">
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
              className={`rounded-xl bg-white/[0.06] border border-white/10 p-2.5 flex items-center sm:block gap-2.5 ${span || ''}`}
            >
              <Icon size={14} className="text-[#F05A16] sm:mb-1.5 shrink-0" />
              <div>
                <span className="block text-[11px] font-bold text-[#F5F0E8]">{title}</span>
                <span className="block text-[10px] text-[#C2B5AC]">{sub}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-[10px] font-mono text-[#C2B5AC] flex items-center justify-between pt-2 border-t border-white/10">
          <span>VB.NET • ASP.NET</span>
          <span className="text-[#F05A16]">CKYC Core</span>
        </div>
      </div>
    );
  }

  if (project.mockupVariant === 'analytics') {
    return (
      <div className="w-full h-full bg-[#E8DED1] dark:bg-[#21140E] p-4 sm:p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#21140E]/10 dark:border-white/10 pb-2">
          <div className="flex items-center gap-2 text-[#21140E] dark:text-[#F5F0E8] min-w-0">
            <FaGraduationCap className="w-4 h-4 text-[#F05A16] shrink-0" />
            <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider truncate">
              Admission Cutoff Matcher
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-[#F05A16] text-white text-[10px] font-bold shrink-0">
            Predictor
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 my-3">
          <div className="rounded-xl bg-white dark:bg-[#281912] border border-[#21140E]/10 dark:border-white/10 p-2.5 sm:p-3">
            <FiFilter size={13} className="text-[#F05A16] mb-1" />
            <p className="text-[11px] sm:text-xs font-bold text-[#21140E] dark:text-[#F5F0E8]">Rank &amp; Score</p>
            <p className="text-[10px] text-[#5E4E45] dark:text-[#C2B5AC]">Category Filter</p>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#281912] border border-[#21140E]/10 dark:border-white/10 p-2.5 sm:p-3">
            <FiTrendingUp size={13} className="text-[#F05A16] mb-1" />
            <p className="text-[11px] sm:text-xs font-bold text-[#21140E] dark:text-[#F5F0E8]">Matched List</p>
            <p className="text-[10px] text-[#5E4E45] dark:text-[#C2B5AC]">Cutoff Trends</p>
          </div>
        </div>

        <div className="pt-2 border-t border-[#21140E]/10 dark:border-white/10 flex items-center justify-between text-[10px] font-mono text-[#5E4E45] dark:text-[#C2B5AC]">
          <span>React.js • Node.js</span>
          <span className="text-[#F05A16] font-semibold">EdTech App</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#21140E] text-[#F5F0E8] p-4 sm:p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2 min-w-0">
          <FiGlobe className="w-4 h-4 text-[#F05A16] shrink-0" />
          <span className="font-mono text-[10px] sm:text-[11px] text-[#C2B5AC] truncate">{project.domainLabel}</span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#F05A16]/15 text-[#F05A16] text-[10px] font-mono font-bold shrink-0">
          Business Web
        </span>
      </div>

      <div className="my-3 grid grid-cols-12 gap-2 items-stretch">
        <div className="col-span-7 rounded-xl bg-white/[0.06] border border-white/10 p-3 flex flex-col justify-between">
          <p className="font-display text-sm sm:text-base font-bold text-[#F5F0E8]">{project.shortName}</p>
          <p className="text-[10px] sm:text-[11px] text-[#C2B5AC] leading-snug mt-1">
            Structured service pages &amp; conversion landing flow.
          </p>
        </div>
        <div className="col-span-5 rounded-xl bg-[#F05A16]/12 border border-[#F05A16]/30 p-3 flex flex-col justify-between">
          <FiCode size={14} className="text-[#F05A16]" />
          <div className="text-[10px] font-mono text-[#F5F0E8]">
            Responsive UI
            <span className="block text-[#C2B5AC]">Lead Flows</span>
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-[#C2B5AC]">
        <span>React.js • JavaScript</span>
        <span className="text-[#F05A16]">Corporate Web</span>
      </div>
    </div>
  );
}

function BentoProjectCard({ project, spanClass, index, onOpen }) {
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    setCanTilt(window.matchMedia('(pointer: fine)').matches);
  }, []);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 4, rotateY: x * 4 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={
        shouldReduceMotion
          ? undefined
          : {
              rotateX: tilt.rotateX,
              rotateY: tilt.rotateY,
            }
      }
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
      onClick={() => onOpen(project)}
      className={`${spanClass} group cursor-pointer rounded-2xl overflow-hidden bg-white dark:bg-[#281912] border border-[#21140E]/10 dark:border-[#F5F0E8]/12 hover:border-[#F05A16] shadow-sm hover:shadow-editorial transition-colors duration-300 flex flex-col justify-between relative`}
    >
      <span className="absolute top-0 left-0 h-[3px] w-0 bg-[#F05A16] group-hover:w-full transition-all duration-500 z-20" />

      <div>
        <div className="px-4 py-2 bg-[#21140E] text-[#F5F0E8] flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#F05A16]" />
            <span className="w-2 h-2 rounded-full bg-white/25" />
            <span className="w-2 h-2 rounded-full bg-white/25" />
          </div>
          <span className="text-[10px] font-mono text-[#C2B5AC] truncate max-w-[180px]">
            {project.domainLabel}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#F05A16]">
            {project.liveUrl ? 'Live' : project.isEnterprise ? 'Enterprise' : 'System'}
          </span>
        </div>

        {/* Flexible height on mobile to prevent squeezing, uniform 16/10 on sm+ */}
        <div className="relative overflow-hidden bg-[#E8DED1] dark:bg-[#180E0A] border-b border-[#21140E]/10 dark:border-white/10 min-h-[190px] sm:aspect-[16/10]">
          <MockupPreview project={project} />
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-[#F05A16]">
              {project.category}
            </span>
            {project.company && (
              <span className="text-[10px] sm:text-[11px] font-semibold text-[#5E4E45] dark:text-[#C2B5AC]">
                {project.company}
              </span>
            )}
          </div>

          <h3 className="font-display text-base sm:text-xl font-bold text-[#21140E] dark:text-[#F5F0E8] group-hover:text-[#F05A16] transition-colors mb-1.5">
            {project.title}
          </h3>

          <p className="text-xs sm:text-sm text-[#5E4E45] dark:text-[#C2B5AC] leading-relaxed line-clamp-2 mb-3">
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

      <div className="px-4 sm:px-5 py-3 border-t border-[#21140E]/10 dark:border-[#F5F0E8]/10 flex items-center justify-between gap-2 bg-[#F5F0E8]/45 dark:bg-[#21140E]/50">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen(project);
          }}
          className="text-xs font-bold text-[#21140E] dark:text-[#F5F0E8] hover:text-[#F05A16] transition-colors inline-flex items-center gap-1"
        >
          <span>Case Study</span>
          <FiArrowUpRight size={14} className="text-[#F05A16]" />
        </button>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold bg-[#21140E] text-[#F5F0E8] dark:bg-[#F5F0E8] dark:text-[#21140E] hover:bg-[#F05A16] hover:text-white dark:hover:bg-[#F05A16] dark:hover:text-white transition-colors inline-flex items-center gap-1.5"
          >
            <span>View Live</span>
            <FiExternalLink size={12} />
          </a>
        ) : (
          <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-semibold bg-[#E8DED1] dark:bg-[#21140E] text-[#5E4E45] dark:text-[#C2B5AC]">
            {project.isEnterprise ? 'Internal App' : 'Academic App'}
          </span>
        )}
      </div>
    </motion.article>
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
    <section id="projects" className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-6 sm:mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-[#F05A16]" />
            <span className="text-[11px] sm:text-xs font-mono uppercase font-bold tracking-[0.16em] text-[#5E4E45] dark:text-[#C2B5AC]">
              Featured Projects
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl md:text-[2.75rem] font-bold tracking-tight text-[#21140E] dark:text-[#F5F0E8]">
            Selected Products &amp; <span className="text-[#F05A16]">Systems.</span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1 bg-[#E8DED1]/80 dark:bg-[#21140E] p-1 rounded-full border border-[#21140E]/10 dark:border-[#F5F0E8]/10 w-fit">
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
                className={`relative px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition-colors ${
                  active
                    ? 'text-white'
                    : 'text-[#5E4E45] dark:text-[#C2B5AC] hover:text-[#21140E] dark:hover:text-[#F5F0E8]'
                }`}
              >
                <span className="relative z-10">{filter}</span>
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#21140E] dark:bg-[#F05A16]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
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
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#21140E]/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              className="bg-[#F5F0E8] dark:bg-[#1E120D] text-[#21140E] dark:text-[#F5F0E8] rounded-2xl sm:rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#21140E]/15 dark:border-[#F5F0E8]/15 shadow-2xl relative"
              initial={{ scale: 0.96, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 16 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-[#F5F0E8]/95 dark:bg-[#1E120D]/95 backdrop-blur-md px-4 sm:px-6 py-3.5 border-b border-[#21140E]/10 dark:border-[#F5F0E8]/10 flex items-center justify-between gap-3 z-10">
                <div className="min-w-0">
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase font-bold text-[#F05A16] tracking-wider">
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
                    className="p-2 rounded-full border border-[#21140E]/15 dark:border-[#F5F0E8]/15 hover:border-[#F05A16]"
                    aria-label="Previous project"
                  >
                    <FiChevronLeft size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((selectedIndex + 1) % filteredProjects.length)}
                    className="p-2 rounded-full border border-[#21140E]/15 dark:border-[#F5F0E8]/15 hover:border-[#F05A16]"
                    aria-label="Next project"
                  >
                    <FiChevronRight size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    className="p-2 rounded-full hover:bg-[#21140E]/10 dark:hover:bg-white/10 ml-1"
                    aria-label="Close case study"
                  >
                    <FiX size={19} />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-7 space-y-5">
                <div className="rounded-2xl overflow-hidden border border-[#21140E]/10 dark:border-[#F5F0E8]/10 min-h-[190px] sm:aspect-[16/9] max-h-72 w-full bg-[#21140E]">
                  <MockupPreview project={selectedProject} />
                </div>

                <p className="text-xs sm:text-base text-[#5E4E45] dark:text-[#C2B5AC] leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="grid md:grid-cols-2 gap-3.5">
                  <div className="p-4 rounded-2xl bg-[#F05A16]/10 border border-[#F05A16]/25">
                    <div className="flex items-center gap-2 text-[#F05A16] font-bold text-xs uppercase mb-1">
                      <FiAlertTriangle size={14} /> Problem Context
                    </div>
                    <p className="text-xs sm:text-sm text-[#21140E] dark:text-[#F5F0E8]/90 leading-relaxed">
                      {selectedProject.problemSolved}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#E8DED1] dark:bg-[#281912] border border-[#21140E]/10 dark:border-white/10">
                    <div className="flex items-center gap-2 text-[#21140E] dark:text-[#F05A16] font-bold text-xs uppercase mb-1">
                      <FiCode size={14} /> Engineering Approach
                    </div>
                    <p className="text-xs sm:text-sm text-[#5E4E45] dark:text-[#C2B5AC] leading-relaxed">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#F05A16] mb-2 flex items-center gap-2">
                    <FiLayers size={14} /> Key Capabilities
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {selectedProject.features.map((f) => (
                      <div
                        key={f}
                        className="p-3 rounded-xl bg-white dark:bg-[#281912] border border-[#21140E]/8 dark:border-white/10 flex items-start gap-2 text-xs sm:text-sm"
                      >
                        <FiCheckCircle size={15} className="text-[#F05A16] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#21140E] dark:text-[#F5F0E8] mb-1.5">
                    My Role &amp; Contributions
                  </h4>
                  <p className="text-xs sm:text-sm text-[#5E4E45] dark:text-[#C2B5AC] leading-relaxed bg-white dark:bg-[#281912] p-4 rounded-2xl border border-[#21140E]/8 dark:border-white/10">
                    {selectedProject.contribution}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#5E4E45] dark:text-[#C2B5AC] mb-2">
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

                <div className="pt-4 border-t border-[#21140E]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-mono text-[#5E4E45] dark:text-[#C2B5AC]">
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
