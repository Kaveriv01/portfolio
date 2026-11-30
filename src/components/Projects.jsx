// src/components/Projects.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Building2,
  Layers,
  Sparkles,
  ArrowRight,
  X,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Globe,
  SlidersHorizontal,
} from 'lucide-react';
import projects from '../data/projects';
import websites from '../data/websites';

const categories = ['All Projects', 'Full Stack', 'MERN Stack', 'React.js', 'Backend', 'Frontend'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);

  // Filter projects based on categories
  const filteredProjects = projects.filter(p => {
    if (activeFilter === 'All Projects') return true;
    return p.categories && p.categories.includes(activeFilter);
  });

  // Top featured projects for large alternating showcase cards
  const featuredProjects = filteredProjects.filter(p => p.featured);
  // Bento grid projects: other projects or websites
  const bentoWebsites = websites;

  return (
    <section id="projects" className="py-20 max-w-7xl mx-auto px-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold text-purple-400 bg-purple-500/10 border border-purple-500/20 mb-3">
              <Sparkles size={13} />
              <span>Proven Development Work</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight gradient-text">
              Featured Projects & Portfolio
            </h2>
            <p className="text-gray-400 text-sm md:text-base mt-2 max-w-2xl leading-relaxed">
              Explore production web applications, enterprise banking architectures, and live client platforms built with the MERN stack and modern technologies.
            </p>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-black/40 border border-white/10 rounded-2xl backdrop-blur-md self-start md:self-auto">
            <SlidersHorizontal size={14} className="text-gray-500 ml-2 mr-1 hidden sm:inline-block" />
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-300 ${
                  activeFilter === cat
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-[0_4px_15px_rgba(139,92,246,0.35)]'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* 2. FEATURED PROJECTS: Alternating Showcase Cards */}
      <div className="space-y-16 mb-24">
        {featuredProjects.map((project, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass rounded-3xl overflow-hidden border border-white/10 hover:border-purple-500/40 transition-all duration-500 group shadow-2xl"
            >
              <div className={`grid lg:grid-cols-12 gap-8 items-center p-6 md:p-10 ${isEven ? '' : 'lg:grid-flow-dense'}`}>
                {/* Project Visual / Screenshot */}
                <div
                  className={`lg:col-span-7 cursor-pointer relative overflow-hidden rounded-2xl group/img ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="relative aspect-[16/10] bg-gradient-to-br from-purple-950/40 via-black to-cyan-950/40 rounded-2xl overflow-hidden border border-white/10">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover/img:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-8 text-center bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:16px_16px]">
                        <Building2 size={54} className="text-purple-400/50 animate-pulse" />
                        <div>
                          <p className="text-white font-bold text-lg">{project.company || 'Enterprise Solution'}</p>
                          <p className="text-gray-400 text-xs mt-1">High-Security Production Banking Infrastructure</p>
                        </div>
                      </div>
                    )}

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover/img:opacity-30 transition-opacity pointer-events-none" />

                    {/* Status badge */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      {project.isEnterprise ? (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 backdrop-blur-md">
                          Enterprise Grade
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 backdrop-blur-md flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                          Live Production
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className={`lg:col-span-5 flex flex-col justify-center ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  {project.company && (
                    <p className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-1.5 flex items-center gap-1.5">
                      <Building2 size={13} /> {project.company}
                    </p>
                  )}
                  <h3
                    onClick={() => setSelectedProject(project)}
                    className="text-2xl md:text-3xl font-bold text-white group-hover:text-purple-300 transition-colors cursor-pointer mb-3 leading-snug"
                  >
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    {project.shortDescription || project.description}
                  </p>

                  {/* Problem & Contribution Highlights */}
                  <div className="mb-5 space-y-2.5 bg-white/5 p-4 rounded-2xl border border-white/5">
                    {project.problemSolved && (
                      <div className="text-xs text-gray-300">
                        <strong className="text-purple-300">Problem: </strong>
                        <span className="text-gray-400">{project.problemSolved}</span>
                      </div>
                    )}
                    <div className="text-xs text-gray-300">
                      <strong className="text-cyan-300">My Role: </strong>
                      <span className="text-gray-400">{project.contribution}</span>
                    </div>
                  </div>

                  {/* Key Features (3–4 pills) */}
                  <div className="mb-6">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-2">Key Highlights</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {project.features.slice(0, 4).map(f => (
                        <li key={f} className="text-xs text-gray-300 flex items-start gap-1.5">
                          <CheckCircle2 size={13} className="text-purple-400 mt-0.5 shrink-0" />
                          <span className="truncate">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-7">
                    {project.tech.map(t => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary text-xs py-2.5 px-4 flex items-center gap-2 font-semibold"
                      >
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-outline text-xs py-2.5 px-4 flex items-center gap-2 font-semibold"
                      >
                        <Github size={14} /> Repository
                      </a>
                    )}
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-300 bg-white/5 border border-white/10 hover:border-purple-500/50 hover:text-white transition-all flex items-center gap-1.5 ml-auto sm:ml-0"
                    >
                      View Case Study <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 3. BENTO GRID: Additional Projects & Live Websites */}
      <div className="mt-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-xs uppercase font-bold tracking-widest text-cyan-400 mb-1">Production Portfolio</p>
            <h3 className="text-2xl md:text-3xl font-bold text-white">Live Web Platforms & Experiences</h3>
            <p className="text-gray-400 text-xs md:text-sm mt-1">
              Selected client and commercial websites I contributed to across e-commerce, media, and digital services.
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-gray-400">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{bentoWebsites.length} Active Sites</span>
          </div>
        </div>

        {/* Responsive Bento Grid with Varied Card Dimensions */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {bentoWebsites.map((site, index) => {
            // Strategic bento spanning: card 0 and 5 get larger 2-column span on medium/large screens
            const isFeaturedBento = index === 0 || index === 4;

            return (
              <motion.div
                key={site.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`glass rounded-2xl overflow-hidden group hover:border-cyan-500/50 transition-all duration-300 flex flex-col justify-between ${
                  isFeaturedBento ? 'md:col-span-2' : 'col-span-1'
                }`}
              >
                {/* Browser top-bar */}
                <div className="bg-black/60 px-3.5 py-2 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500/70" />
                    <span className="w-2 h-2 rounded-full bg-amber-500/70" />
                    <span className="w-2 h-2 rounded-full bg-emerald-500/70" />
                  </div>
                  <span className="text-[10px] text-gray-400 font-mono bg-white/5 px-2 py-0.5 rounded-md truncate max-w-[150px]">
                    {new URL(site.url).hostname}
                  </span>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${site.name}`}
                    className="text-gray-500 hover:text-cyan-400 transition-colors"
                  >
                    <ExternalLink size={12} />
                  </a>
                </div>

                {/* Banner Area */}
                <div
                  className={`relative flex flex-col items-center justify-center overflow-hidden border-b border-white/5 bg-gradient-to-br ${
                    site.gradient || 'from-purple-900/20 to-cyan-900/20'
                  } ${isFeaturedBento ? 'h-32 md:h-36' : 'h-24'}`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:12px_12px]" />
                  <span className="text-3xl font-black text-white/10 group-hover:text-white/30 group-hover:scale-110 transition-all select-none">
                    {site.name.charAt(0)}
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-black/50 text-gray-200 border border-white/10 mt-1">
                    {site.tag || 'Production'}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-4 md:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h4 className="text-white font-bold text-sm group-hover:text-cyan-300 transition-colors">
                        {site.name}
                      </h4>
                      <span className="text-[10px] text-purple-400 font-semibold px-2 py-0.5 rounded bg-purple-500/10 shrink-0">
                        {site.category}
                      </span>
                    </div>
                    <p className="text-gray-400 text-xs leading-relaxed line-clamp-2 mb-4">
                      {site.description}
                    </p>
                  </div>

                  {/* Action Link */}
                  <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                    <span className="text-gray-500 text-[11px] font-mono">Status: Live</span>
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-cyan-400 hover:text-cyan-300 font-medium flex items-center gap-1 group/btn"
                    >
                      Visit Website <ArrowRight size={12} className="group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 5. COMPREHENSIVE PROJECT DETAILS MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="glass rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-white/15 shadow-2xl relative"
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={e => e.stopPropagation()}
            >
              {/* Sticky Modal Top Bar */}
              <div className="sticky top-0 bg-black/80 backdrop-blur-xl px-6 py-4 border-b border-white/10 flex items-center justify-between z-10">
                <div>
                  <span className="text-xs uppercase font-bold text-purple-400 tracking-wider">Project Case Study</span>
                  <h3 className="text-lg md:text-xl font-bold text-white truncate max-w-md">{selectedProject.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 md:p-8 space-y-6">
                {/* Visual Banner Preview */}
                {(selectedProject.image || selectedProject.previewImage) && (
                  <div className="rounded-2xl overflow-hidden border border-white/10 aspect-video max-h-72 w-full bg-black">
                    <img
                      src={selectedProject.previewImage || selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                )}

                {/* Problem & Solution Grid */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-red-500/5 border border-red-500/15">
                    <div className="flex items-center gap-2 text-red-400 font-semibold text-xs uppercase mb-1.5">
                      <AlertTriangle size={15} /> Problem Statement
                    </div>
                    <p className="text-gray-300 text-xs leading-relaxed">
                      {selectedProject.problemSolved || 'Complex workflows demanding streamlined digital automation and performance optimization.'}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/15">
                    <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase mb-1.5">
                      <Lightbulb size={15} /> Solution Implemented
                    </div>
                    <p className="text-gray-300 text-xs leading-relaxed">
                      {selectedProject.solution || selectedProject.description}
                    </p>
                  </div>
                </div>

                {/* Key Features */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-3 flex items-center gap-2">
                    <Layers size={14} /> Key Features & Capabilities
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {selectedProject.features.map(f => (
                      <div key={f} className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-start gap-2 text-xs text-gray-300">
                        <CheckCircle2 size={14} className="text-purple-400 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* My Responsibilities */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">My Responsibilities</h4>
                  <p className="text-gray-300 text-xs leading-relaxed bg-white/5 p-4 rounded-2xl border border-white/5">
                    {selectedProject.contribution}
                  </p>
                </div>

                {/* Challenges & What I Learned */}
                <div className="grid md:grid-cols-2 gap-4">
                  {selectedProject.challenges && (
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <h5 className="text-xs font-semibold text-amber-300 mb-1">Technical Challenges</h5>
                      <p className="text-gray-400 text-xs leading-relaxed">{selectedProject.challenges}</p>
                    </div>
                  )}
                  {selectedProject.learnings && (
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <h5 className="text-xs font-semibold text-purple-300 mb-1">What I Learned</h5>
                      <p className="text-gray-400 text-xs leading-relaxed">{selectedProject.learnings}</p>
                    </div>
                  )}
                </div>

                {/* Tech Stack Pills */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Technologies Used</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tech.map(t => (
                      <span key={t} className="px-2.5 py-1 rounded-lg text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal Actions */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary text-xs py-2.5 px-5 flex items-center gap-2"
                    >
                      <ExternalLink size={14} /> Open Live Website
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-outline text-xs py-2.5 px-5 flex items-center gap-2"
                    >
                      <Github size={14} /> GitHub Repository
                    </a>
                  )}
                  {selectedProject.isEnterprise && (
                    <span className="text-xs text-amber-400 italic">
                      Enterprise banking project — proprietary source code protected under confidentiality agreements.
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
