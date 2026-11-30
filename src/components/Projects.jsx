// src/components/Projects.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, Globe } from 'lucide-react';
import ProjectCard from './ProjectCard';
import projects from '../data/projects';
import websites from '../data/websites';

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'featured' | 'websites'

  const filteredProjects = activeTab === 'all' || activeTab === 'featured' ? projects : [];
  const showWebsites = activeTab === 'all' || activeTab === 'websites';

  return (
    <section id="projects" className="py-16 max-w-7xl mx-auto px-6">
      <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <p className="text-purple-400 uppercase text-xs tracking-widest mb-1.5 font-semibold">Portfolio Showcase</p>
            <h2 className="text-3xl md:text-4xl font-bold gradient-text">Projects & Work I've Done</h2>
            <p className="text-gray-400 text-sm mt-1">Full-stack applications, enterprise solutions, and live production websites.</p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 p-1 bg-white/5 border border-white/10 rounded-xl w-fit">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'all' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
              }`}
            >
              All Work ({projects.length + websites.length})
            </button>
            <button
              onClick={() => setActiveTab('featured')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'featured' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
              }`}
            >
              Major Projects ({projects.length})
            </button>
            <button
              onClick={() => setActiveTab('websites')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'websites' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
              }`}
            >
              Websites Worked On ({websites.length})
            </button>
          </div>
        </div>

        {/* Featured Full Stack / Enterprise Applications */}
        {filteredProjects.length > 0 && (
          <div className="mb-12">
            {activeTab === 'all' && (
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-500"></span> Major Applications & Systems
              </h3>
            )}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProjects.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} onClick={setSelected} />
              ))}
            </div>
          </div>
        )}

        {/* Websites Worked On Grid */}
        {showWebsites && (
          <div>
            {activeTab === 'all' && (
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span> Live Websites I've Contributed To ({websites.length})
              </h3>
            )}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {websites.map((site, i) => (
                <motion.a
                  key={site.id}
                  href={site.url}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, duration: 0.4 }}
                  className="glass rounded-xl overflow-hidden group hover:border-cyan-500/40 transition-all flex flex-col justify-between"
                >
                  {/* Browser Mockup Banner Header */}
                  <div className="relative">
                    {/* Browser top-bar */}
                    <div className="bg-black/60 px-3 py-1.5 border-b border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-red-500/60 inline-block"></span>
                        <span className="w-2 h-2 rounded-full bg-amber-500/60 inline-block"></span>
                        <span className="w-2 h-2 rounded-full bg-emerald-500/60 inline-block"></span>
                      </div>
                      <div className="text-[10px] text-gray-400 font-mono bg-white/5 px-2 py-0.5 rounded-full max-w-[130px] truncate border border-white/5">
                        {new URL(site.url).hostname}
                      </div>
                      <ExternalLink size={10} className="text-gray-500 group-hover:text-cyan-400 transition-colors" />
                    </div>

                    {/* Banner Image or Premium Graphical Placeholder */}
                    <div className={`h-24 bg-gradient-to-br ${site.gradient || 'from-purple-900/30 to-cyan-900/30'} flex flex-col items-center justify-center relative overflow-hidden border-b border-white/5`}>
                      {site.image ? (
                        <img src={site.image} alt={site.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      ) : (
                        <>
                          <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:10px_10px]" />
                          <div className="text-2xl font-black text-white/20 group-hover:text-white/40 group-hover:scale-110 transition-all select-none">
                            {site.name.charAt(0)}
                          </div>
                          <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-black/40 text-gray-300 border border-white/10 mt-1">
                            {site.tag}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <h4 className="text-white font-semibold text-xs group-hover:text-cyan-400 transition-colors line-clamp-1">
                          {site.name}
                        </h4>
                        <span className="text-[9px] text-cyan-400/80 font-mono">Live ↗</span>
                      </div>
                      <p className="text-gray-400 text-[11px] leading-relaxed line-clamp-2 mb-2">{site.description}</p>
                    </div>

                    <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-gray-500">
                      <span>{site.category}</span>
                      <span className="text-purple-400 group-hover:translate-x-0.5 transition-transform">Visit →</span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="glass rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6 md:p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    {selected.company && <p className="text-cyan-400 text-xs font-semibold mb-1">{selected.company}</p>}
                    <h3 className="text-white font-bold text-xl md:text-2xl">{selected.title}</h3>
                  </div>
                  <button onClick={() => setSelected(null)} className="p-2 rounded-lg text-gray-500 hover:text-white transition-colors">
                    <X size={20} />
                  </button>
                </div>

                {/* Banner image preview inside modal if available */}
                {(selected.image || selected.previewImage) && (
                  <div className="mb-5 rounded-xl overflow-hidden border border-white/10 max-h-56 bg-black/40">
                    <img
                      src={selected.previewImage || selected.image}
                      alt={selected.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                )}

                <p className="text-gray-400 text-sm leading-relaxed mb-5">{selected.description}</p>

                <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-2.5">Key Features</h4>
                <ul className="grid sm:grid-cols-2 gap-2 mb-5">
                  {selected.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-gray-300 text-xs">
                      <span className="text-purple-400 mt-0.5">▸</span> {f}
                    </li>
                  ))}
                </ul>

                <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-2">My Contribution</h4>
                <p className="text-gray-300 text-xs leading-relaxed mb-5 bg-white/5 p-3 rounded-xl border border-white/5">
                  {selected.contribution}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {selected.tech.map(t => (
                    <span key={t} className="px-2.5 py-1 rounded-lg text-xs text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">{t}</span>
                  ))}
                </div>

                <div className="flex gap-3">
                  {selected.liveUrl && (
                    <a href={selected.liveUrl} target="_blank" rel="noreferrer" className="btn-primary flex items-center gap-2 text-xs py-2 px-4">
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}
                  {selected.githubUrl && (
                    <a href={selected.githubUrl} target="_blank" rel="noreferrer" className="btn-outline flex items-center gap-2 text-xs py-2 px-4">
                      <Github size={14} /> GitHub
                    </a>
                  )}
                  {!selected.liveUrl && !selected.githubUrl && (
                    <span className="text-gray-500 text-xs italic">Enterprise project — confidential internal application.</span>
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
