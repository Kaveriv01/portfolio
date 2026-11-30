// src/components/Projects.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiExternalLink,
  FiGithub,
  FiArrowUpRight,
  FiX,
  FiCheckCircle,
  FiAlertTriangle,
  FiLayers,
} from 'react-icons/fi';
import { IoSparklesOutline, IoBulbOutline, IoBusinessOutline } from 'react-icons/io5';
import projects from '../data/projects';
import websites from '../data/websites';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 max-w-7xl mx-auto px-6">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ea580c]"></span>
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#6b5c52] dark:text-[#a8988d]">
              Featured Projects
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#1e130c] dark:text-white">
            Some of My <span className="text-[#ea580c]">Latest Work.</span>
          </h2>
        </div>

        <a
          href="#commercial-websites"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('commercial-websites')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="btn-outline-warm text-xs uppercase tracking-wider font-bold self-start md:self-auto"
        >
          <span>View Commercial Sites</span>
          <FiArrowUpRight size={15} />
        </a>
      </div>

      {/* Primary Project Showcase Cards Grid (Matching Section 4 in Image) */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            onClick={() => setSelectedProject(project)}
            className="group cursor-pointer rounded-3xl overflow-hidden bg-white dark:bg-[#1f150f] border border-black/10 dark:border-white/10 hover:border-[#ea580c] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between"
          >
            {/* Image Preview Box */}
            <div className="relative aspect-[16/10] bg-[#f2eae0] dark:bg-[#170e08] overflow-hidden border-b border-black/5 dark:border-white/5">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#ea580c]">
                  <IoBusinessOutline className="w-12 h-12 mb-2" />
                  <p className="font-bold text-xs text-[#1e130c] dark:text-white">{project.company || 'Enterprise'}</p>
                </div>
              )}
            </div>

            {/* Content & Action Bar */}
            <div className="p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="font-bold text-sm md:text-base text-[#1e130c] dark:text-white group-hover:text-[#ea580c] transition-colors truncate">
                  {project.title.split('–')[0].trim()}
                </h3>
                <p className="text-[11px] text-[#6b5c52] dark:text-[#a8988d] truncate mt-0.5">
                  {project.shortDescription || project.description}
                </p>
              </div>

              <div className="w-9 h-9 rounded-full bg-[#1e130c] text-white dark:bg-white dark:text-[#1e130c] group-hover:bg-[#ea580c] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                <FiArrowUpRight size={15} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Client Websites Showcase (Bento Style) */}
      <div id="bento-grid" className="pt-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#ea580c]">Live Web Platforms</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1e130c] dark:text-white">Commercial Websites &amp; Client Projects</h3>
          </div>
          <span className="text-xs font-bold text-[#6b5c52] dark:text-[#a8988d]">10 Live Deployments</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {websites.map((site, i) => (
            <motion.a
              key={site.id}
              href={site.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="p-5 rounded-2xl bg-white dark:bg-[#1f150f] border border-black/10 dark:border-white/10 hover:border-[#ea580c] transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#ea580c]/10 text-[#ea580c]">
                    {site.tag || 'Live'}
                  </span>
                  <FiArrowUpRight size={14} className="text-[#6b5c52] group-hover:text-[#ea580c] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <h4 className="font-bold text-xs text-[#1e130c] dark:text-white group-hover:text-[#ea580c] transition-colors mb-1">
                  {site.name}
                </h4>
                <p className="text-[11px] text-[#6b5c52] dark:text-[#a8988d] line-clamp-2 leading-relaxed">
                  {site.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-[10px] font-mono text-[#6b5c52] dark:text-[#a8988d]">
                <span className="truncate max-w-[140px]">{new URL(site.url).hostname}</span>
                <span className="text-[#ea580c] font-sans font-bold">Visit ↗</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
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
              className="bg-[#f7f3ec] dark:bg-[#1a110a] text-[#1e130c] dark:text-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-black/10 dark:border-white/10 shadow-2xl relative"
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-[#f7f3ec]/90 dark:bg-[#1a110a]/90 backdrop-blur-md px-6 py-4 border-b border-black/10 dark:border-white/10 flex items-center justify-between z-10">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#ea580c] tracking-wider">Project Case Study</span>
                  <h3 className="text-lg md:text-xl font-bold truncate max-w-md">{selectedProject.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                  aria-label="Close"
                >
                  <FiX size={20} />
                </button>
              </div>

              <div className="p-6 md:p-8 space-y-6">
                {(selectedProject.image || selectedProject.previewImage) && (
                  <div className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 aspect-video max-h-72 w-full bg-black">
                    <img
                      src={selectedProject.previewImage || selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-[#ea580c]/10 border border-[#ea580c]/20">
                    <div className="flex items-center gap-2 text-[#ea580c] font-bold text-xs uppercase mb-1">
                      <FiAlertTriangle size={15} /> Problem Statement
                    </div>
                    <p className="text-xs text-[#6b5c52] dark:text-[#d1c4b9] leading-relaxed">
                      {selectedProject.problemSolved}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                    <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase mb-1">
                      <IoBulbOutline size={15} /> Solution Implemented
                    </div>
                    <p className="text-xs text-[#6b5c52] dark:text-[#d1c4b9] leading-relaxed">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#ea580c] mb-3 flex items-center gap-2">
                    <FiLayers size={14} /> Key Features
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {selectedProject.features.map(f => (
                      <div key={f} className="p-2.5 rounded-xl bg-white dark:bg-[#251710] border border-black/5 dark:border-white/5 flex items-start gap-2 text-xs">
                        <FiCheckCircle size={14} className="text-[#ea580c] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#1e130c] dark:text-white mb-2">My Responsibilities</h4>
                  <p className="text-xs text-[#6b5c52] dark:text-[#d1c4b9] leading-relaxed bg-white dark:bg-[#251710] p-4 rounded-2xl border border-black/5 dark:border-white/5">
                    {selectedProject.contribution}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#6b5c52] dark:text-[#a8988d] mb-2">Technologies Used</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tech.map(t => (
                      <span key={t} className="badge-warm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-accent text-xs py-2.5 px-5"
                    >
                      <FiExternalLink size={14} /> Open Live Site
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-dark text-xs py-2.5 px-5"
                    >
                      <FiGithub size={14} /> GitHub Repository
                    </a>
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
