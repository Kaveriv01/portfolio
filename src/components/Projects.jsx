// src/components/Projects.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github } from 'lucide-react';
import ProjectCard from './ProjectCard';
import projects from '../data/projects';

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="py-24 max-w-7xl mx-auto px-6">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <p className="text-purple-400 uppercase text-sm tracking-widest mb-2">What I've built</p>
        <h2 className="section-heading gradient-text">Featured Projects</h2>
        <p className="section-subheading">Real projects, real contributions.</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onClick={setSelected} />
          ))}
        </div>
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
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    {selected.company && <p className="text-cyan-400 text-sm mb-1">{selected.company}</p>}
                    <h3 className="text-white font-bold text-2xl">{selected.title}</h3>
                  </div>
                  <button onClick={() => setSelected(null)} className="p-2 rounded-lg text-gray-500 hover:text-white transition-colors">
                    <X size={20} />
                  </button>
                </div>
                <p className="text-gray-400 leading-relaxed mb-6">{selected.description}</p>

                <h4 className="text-white font-semibold mb-3">Key Features</h4>
                <ul className="space-y-1.5 mb-6">
                  {selected.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-gray-400 text-sm">
                      <span className="text-purple-400 mt-0.5">▸</span> {f}
                    </li>
                  ))}
                </ul>

                <h4 className="text-white font-semibold mb-3">My Contribution</h4>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{selected.contribution}</p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {selected.tech.map(t => (
                    <span key={t} className="px-2.5 py-1 rounded-lg text-xs text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">{t}</span>
                  ))}
                </div>

                <div className="flex gap-3">
                  {selected.liveUrl && (
                    <a href={selected.liveUrl} target="_blank" rel="noreferrer" className="btn-primary flex items-center gap-2 text-sm">
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}
                  {selected.githubUrl && (
                    <a href={selected.githubUrl} target="_blank" rel="noreferrer" className="btn-outline flex items-center gap-2 text-sm">
                      <Github size={14} /> GitHub
                    </a>
                  )}
                  {!selected.liveUrl && !selected.githubUrl && (
                    <span className="text-gray-600 text-sm italic">Enterprise project — no public demo available.</span>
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
