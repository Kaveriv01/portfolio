// src/components/ProjectCard.jsx
import { FiExternalLink, FiGithub, FiBriefcase } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function ProjectCard({ project, index, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.45 }}
      className="rounded-2xl overflow-hidden bg-white dark:bg-[#281912] border border-[#21140E]/10 dark:border-[#F5F0E8]/12 hover:border-[#F05A16] transition-all group cursor-pointer"
      onClick={() => onClick(project)}
    >
      <div className="relative h-48 bg-[#E8DED1] dark:bg-[#21140E] overflow-hidden">
        {project.image ? (
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2">
            {project.isEnterprise ? (
              <>
                <FiBriefcase size={34} className="text-[#F05A16]/70" />
                <span className="text-[#5E4E45] dark:text-[#C2B5AC] text-xs font-mono">Enterprise Project</span>
              </>
            ) : (
              <>
                <span className="text-4xl font-black text-[#F05A16]/30">{project.title.charAt(0)}</span>
                <span className="text-[#5E4E45] dark:text-[#C2B5AC] text-xs">View case study</span>
              </>
            )}
          </div>
        )}
      </div>

      <div className="p-5">
        {project.company && (
          <p className="text-xs text-[#F05A16] mb-1 font-mono font-semibold">{project.company}</p>
        )}
        <h3 className="font-display font-bold text-lg mb-2 text-[#21140E] dark:text-[#F5F0E8] group-hover:text-[#F05A16] transition-colors">
          {project.title}
        </h3>
        <p className="text-[#5E4E45] dark:text-[#C2B5AC] text-sm leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.map((t) => (
            <span key={t} className="badge-warm text-[11px]">
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white bg-[#F05A16] hover:bg-[#D94B0B] transition-colors"
            >
              <FiExternalLink size={12} /> Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-[#21140E]/20 dark:border-white/20 hover:border-[#F05A16] transition-colors"
            >
              <FiGithub size={12} /> GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
