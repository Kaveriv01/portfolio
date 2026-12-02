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
} from 'react-icons/fi';
import { IoBulbOutline, IoShieldCheckmarkOutline, IoSchoolOutline, IoGlobeOutline } from 'react-icons/io5';
import projects from '../data/projects';

const filters = ['All', 'Full Stack', 'E-commerce', 'Enterprise'];

function MockupPreview({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.shortName} preview`}
        loading="lazy"
        decoding="async"
        className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${
          project.slug === 'venzowood-crm'
            ? 'object-contain p-8 bg-[#F5F0E8]'
            : 'object-cover object-top'
        }`}
      />
    );
  }

  if (project.mockupVariant === 'enterprise') {
    return (
      <div className="w-full h-full bg-[#21140E] text-[#F5F0E8] p-6 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <IoShieldCheckmarkOutline className="w-5 h-5 text-[#F05A16]" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#F5F0E8]/80">
              MISCOT Banking Module
            </span>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] font-mono text-[#F5F0E8]/85">
            <FiLock size={10} /> Enterprise
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-3">
          {['PAN Check', 'eKYC / OVD', 'SFTP Batch'].map((step) => (
            <div
              key={step}
              className="rounded-xl bg-white/5 border border-white/10 p-2.5 text-center"
            >
              <span className="block w-1.5 h-1.5 rounded-full bg-[#F05A16] mx-auto mb-1.5" />
              <span className="text-[10px] font-mono text-[#F5F0E8]/90">{step}</span>
            </div>
          ))}
        </div>
        <div className="text-[11px] font-mono text-[#C2B5AC] flex items-center justify-between pt-2 border-t border-white/10">
          <span>VB.NET • ASP.NET</span>
          <span className="text-[#F05A16]">Oracle DB</span>
        </div>
      </div>
    );
  }

  if (project.mockupVariant === 'analytics') {
    return (
      <div className="w-full h-full bg-[#E8DED1] dark:bg-[#281912] p-6 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#21140E] dark:text-[#F5F0E8]">
            <IoSchoolOutline className="w-5 h-5 text-[#F05A16]" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
              Admission Cutoff Matcher
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-[#F05A16]/15 text-[#F05A16] text-[10px] font-bold">
            Predictor
          </span>
        </div>
        <div className="space-y-2 my-3">
          <div className="rounded-xl bg-white dark:bg-[#21140E] border border-[#21140E]/10 dark:border-white/10 px-3 py-2 flex items-center justify-between text-[11px]">
            <span className="font-semibold text-[#21140E] dark:text-[#F5F0E8]">Score / Rank Filter</span>
            <span className="font-mono text-[#F05A16]">Category + Branch</span>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#21140E] border border-[#21140E]/10 dark:border-white/10 px-3 py-2 flex items-center justify-between text-[11px]">
            <span className="font-semibold text-[#21140E] dark:text-[#F5F0E8]">Shortlisted Matches</span>
            <span className="font-mono text-[#5E4E45] dark:text-[#C2B5AC]">Historical Trends</span>
          </div>
        </div>
        <div className="text-[10px] font-mono text-[#5E4E45] dark:text-[#C2B5AC]">
          Interactive Counseling &amp; Eligibility System
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#21140E] text-[#F5F0E8] p-6 flex flex-col justify-between relative overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#F05A16]" />
          <span className="w-2 h-2 rounded-full bg-white/30" />
          <span className="w-2 h-2 rounded-full bg-white/30" />
        </div>
        <span className="font-mono text-[10px] text-[#C2B5AC] truncate">{project.domainLabel}</span>
        <IoGlobeOutline className="w-4 h-4 text-[#F05A16]" />
      </div>
      <div className="my-auto py-3">
        <p className="font-mono text-[10px] uppercase tracking-widest text-[#F05A16] mb-1">
          Digital Solutions Web Presence
        </p>
        <p className="font-display text-xl font-bold text-[#F5F0E8]">{project.shortName}</p>
        <p className="text-xs text-[#C2B5AC] mt-1 line-clamp-2">
          Structured service architecture &amp; conversion-ready corporate frontend.
        </p>
      </div>
      <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-[#C2B5AC]">
        <span>Responsive Web UI</span>
        <span className="text-[#F05A16]">Case Study →</span>
      </div>
    </div>
  );
}

function BentoProjectCard({ project, index, onOpen }) {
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
    setTilt({ rotateX: -y * 5, rotateY: x * 5 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const isWide = project.bentoSpan === 'lg:col-span-12' || project.bentoSpan === 'lg:col-span-7';

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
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
      className={`${project.bentoSpan || 'lg:col-span-4'} group cursor-pointer rounded-3xl overflow-hidden bg-white dark:bg-[#281912] border border-[#21140E]/10 dark:border-[#F5F0E8]/12 hover:border-[#F05A16] shadow-sm hover:shadow-editorial transition-colors duration-300 flex flex-col justify-between relative`}
    >
      {/* Animated top orange accent bar */}
      <span className="absolute top-0 left-0 h-[3px] w-0 bg-[#F05A16] group-hover:w-full transition-all duration-500 z-20" />

      <div>
        {/* Browser Chrome Header */}
        <div className="px-4 py-2.5 bg-[#21140E] text-[#F5F0E8] flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#F05A16]" />
            <span className="w-2 h-2 rounded-full bg-white/25" />
            <span className="w-2 h-2 rounded-full bg-white/25" />
          </div>
          <span className="text-[10px] font-mono text-[#C2B5AC] truncate max-w-[200px]">
            {project.domainLabel}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#F05A16]">
            {project.liveUrl ? 'Live' : project.isEnterprise ? 'Enterprise' : 'System'}
          </span>
        </div>

        {/* Media / Preview Window */}
        <div
          className={`relative overflow-hidden bg-[#E8DED1] dark:bg-[#180E0A] border-b border-[#21140E]/10 dark:border-white/10 ${
            project.bentoSpan === 'lg:col-span-12'
              ? 'aspect-[16/8] lg:aspect-[21/7]'
              : isWide
              ? 'aspect-[16/10]'
              : 'aspect-[16/11]'
          }`}
        >
          <MockupPreview project={project} />
        </div>

        {/* Body */}
        <div className="p-6">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#F05A16]">
              {project.category}
            </span>
            {project.company && (
              <span className="text-[11px] font-semibold text-[#5E4E45] dark:text-[#C2B5AC]">
                {project.company}
              </span>
            )}
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#21140E] dark:text-[#F5F0E8] group-hover:text-[#F05A16] transition-colors mb-2.5">
            {project.title}
          </h3>

          <p className="text-sm text-[#5E4E45] dark:text-[#C2B5AC] leading-relaxed line-clamp-3 mb-4">
            {project.shortDescription}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 5).map((t) => (
              <span key={t} className="badge-warm text-[11px]">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-6 py-4 border-t border-[#21140E]/10 dark:border-[#F5F0E8]/10 flex flex-wrap items-center justify-between gap-3 bg-[#F5F0E8]/45 dark:bg-[#21140E]/50">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen(project);
          }}
          className="text-xs font-bold text-[#21140E] dark:text-[#F5F0E8] hover:text-[#F05A16] transition-colors inline-flex items-center gap-1.5"
        >
          <span>View Case Study</span>
          <FiArrowUpRight size={14} className="text-[#F05A16]" />
        </button>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="px-4 py-2 rounded-full text-xs font-bold bg-[#21140E] text-[#F5F0E8] dark:bg-[#F5F0E8] dark:text-[#21140E] hover:bg-[#F05A16] hover:text-white dark:hover:bg-[#F05A16] dark:hover:text-white transition-colors inline-flex items-center gap-1.5"
          >
            <span>View Live Project</span>
            <FiExternalLink size={12} />
          </a>
        ) : (
          <span className="px-3.5 py-1.5 rounded-full text-[11px] font-mono font-semibold bg-[#E8DED1] dark:bg-[#21140E] text-[#5E4E45] dark:text-[#C2B5AC]">
            {project.isEnterprise ? 'Internal Banking App' : 'Project Showcase'}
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
    <section id="projects" className="py-20 sm:py-24 max-w-7xl mx-auto px-5 sm:px-6">
      {/* Header + Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F05A16]" />
            <span className="text-xs font-mono uppercase font-bold tracking-[0.16em] text-[#5E4E45] dark:text-[#C2B5AC]">
              Featured Projects
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#21140E] dark:text-[#F5F0E8]">
            Selected Products &amp; <span className="text-[#F05A16]">Systems.</span>
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 bg-[#E8DED1]/80 dark:bg-[#21140E] p-1.5 rounded-full border border-[#21140E]/10 dark:border-[#F5F0E8]/10 w-fit">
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
                className={`relative px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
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

      {/* Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {filteredProjects.map((project, idx) => (
          <BentoProjectCard key={project.id} project={project} index={idx} onOpen={openModal} />
        ))}
      </div>

      {/* Case Study Modal with Prev/Next Navigation */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#21140E]/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              className="bg-[#F5F0E8] dark:bg-[#1E120D] text-[#21140E] dark:text-[#F5F0E8] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#21140E]/15 dark:border-[#F5F0E8]/15 shadow-2xl relative"
              initial={{ scale: 0.96, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 18 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Sticky Header */}
              <div className="sticky top-0 bg-[#F5F0E8]/95 dark:bg-[#1E120D]/95 backdrop-blur-md px-6 py-4 border-b border-[#21140E]/10 dark:border-[#F5F0E8]/10 flex items-center justify-between gap-4 z-10">
                <div className="min-w-0">
                  <span className="text-[11px] font-mono uppercase font-bold text-[#F05A16] tracking-wider">
                    Case Study • {selectedProject.category}
                  </span>
                  <h3 id="project-modal-title" className="font-display text-lg md:text-xl font-bold truncate">
                    {selectedProject.title}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex - 1 + filteredProjects.length) % filteredProjects.length)
                    }
                    className="p-2 rounded-full border border-[#21140E]/15 dark:border-[#F5F0E8]/15 hover:border-[#F05A16] transition-colors"
                    aria-label="Previous project"
                  >
                    <FiChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((selectedIndex + 1) % filteredProjects.length)}
                    className="p-2 rounded-full border border-[#21140E]/15 dark:border-[#F5F0E8]/15 hover:border-[#F05A16] transition-colors"
                    aria-label="Next project"
                  >
                    <FiChevronRight size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    className="p-2 rounded-full hover:bg-[#21140E]/10 dark:hover:bg-white/10 transition-colors ml-1"
                    aria-label="Close case study"
                  >
                    <FiX size={20} />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 md:p-8 space-y-6">
                <div className="rounded-2xl overflow-hidden border border-[#21140E]/10 dark:border-[#F5F0E8]/10 aspect-video max-h-72 w-full bg-[#21140E]">
                  {selectedProject.previewImage || selectedProject.image ? (
                    <img
                      src={selectedProject.image || selectedProject.previewImage}
                      alt={selectedProject.title}
                      className={`w-full h-full ${
                        selectedProject.slug === 'venzowood-crm'
                          ? 'object-contain p-6 bg-[#F5F0E8]'
                          : 'object-cover object-top'
                      }`}
                    />
                  ) : (
                    <MockupPreview project={selectedProject} />
                  )}
                </div>

                <p className="text-sm sm:text-base text-[#5E4E45] dark:text-[#C2B5AC] leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-[#F05A16]/10 border border-[#F05A16]/25">
                    <div className="flex items-center gap-2 text-[#F05A16] font-bold text-xs uppercase mb-1.5">
                      <FiAlertTriangle size={14} /> Problem Context
                    </div>
                    <p className="text-xs sm:text-sm text-[#21140E] dark:text-[#F5F0E8]/90 leading-relaxed">
                      {selectedProject.problemSolved}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#E8DED1] dark:bg-[#281912] border border-[#21140E]/10 dark:border-white/10">
                    <div className="flex items-center gap-2 text-[#21140E] dark:text-[#F05A16] font-bold text-xs uppercase mb-1.5">
                      <IoBulbOutline size={15} /> Engineering Approach
                    </div>
                    <p className="text-xs sm:text-sm text-[#5E4E45] dark:text-[#C2B5AC] leading-relaxed">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#F05A16] mb-3 flex items-center gap-2">
                    <FiLayers size={14} /> Key Capabilities
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2.5">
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
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#21140E] dark:text-[#F5F0E8] mb-2">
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
                  <div className="flex flex-wrap gap-2">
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
                  <div className="flex flex-wrap items-center gap-3">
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
