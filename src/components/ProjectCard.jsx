// src/components/ProjectCard.jsx
import { ExternalLink, Github, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProjectCard({ project, index, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
      className="glass rounded-2xl overflow-hidden hover:border-purple-500/40 transition-all group cursor-pointer"
      onClick={() => onClick(project)}
    >
      {/* Preview */}
      <div className="relative h-48 bg-gradient-to-br from-purple-900/30 to-cyan-900/30 overflow-hidden">
        {project.image ? (
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2">
            {project.isEnterprise ? (
              <>
                <Building2 size={40} className="text-purple-400/40" />
                <span className="text-gray-600 text-sm">Enterprise Project</span>
              </>
            ) : (
              <>
                <span className="text-5xl font-black text-purple-400/20">{project.title.charAt(0)}</span>
                <span className="text-gray-500 text-xs">Live preview available →</span>
              </>
            )}
          </div>
        )}
        {project.isEnterprise && (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-xs font-semibold bg-orange-500/20 text-orange-400 border border-orange-500/20">
            Enterprise
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {project.company && (
          <p className="text-xs text-cyan-400 mb-1 font-medium">{project.company}</p>
        )}
        <h3 className="text-white font-bold text-lg mb-2 group-hover:text-purple-300 transition-colors">{project.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">{project.description}</p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map(t => (
            <span key={t} className="px-2 py-0.5 rounded text-xs text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">{t}</span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={e => e.stopPropagation()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-purple-600 hover:bg-purple-500 transition-colors"
            >
              <ExternalLink size={12} /> Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={e => e.stopPropagation()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-300 border border-white/10 hover:border-white/30 transition-colors"
            >
              <Github size={12} /> GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
