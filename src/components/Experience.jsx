// src/components/Experience.jsx
import { motion } from 'framer-motion';
import experience from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="py-20 max-w-7xl mx-auto px-6">
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 mb-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ea580c]"></span>
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#6b5c52] dark:text-[#a8988d]">
            Career Journey
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#1e130c] dark:text-white">
          Professional <span className="text-[#ea580c]">Experience</span>
        </h2>
      </div>

      <div className="space-y-6">
        {experience.map((exp, i) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-6 md:p-8 rounded-3xl bg-white dark:bg-[#1f150f] border border-black/10 dark:border-white/10 hover:border-[#ea580c] transition-all shadow-sm hover:shadow-md"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg md:text-xl font-extrabold text-[#1e130c] dark:text-white">{exp.role}</h3>
                  {exp.current && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#ea580c]/15 text-[#ea580c]">
                      Current Role
                    </span>
                  )}
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#ea580c]">{exp.company}</p>
              </div>
              <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-[#f7f3ec] dark:bg-[#140d08] text-[#6b5c52] dark:text-[#a8988d] border border-black/5 dark:border-white/5 w-fit">
                {exp.duration}
              </span>
            </div>

            <ul className="space-y-2 mb-5">
              {exp.responsibilities.map((r, ri) => (
                <li key={ri} className="text-xs sm:text-sm text-[#6b5c52] dark:text-[#d1c4b9] flex items-start gap-2.5">
                  <span className="text-[#ea580c] font-bold mt-0.5">✦</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-black/5 dark:border-white/5">
              {exp.tech.map(t => (
                <span key={t} className="badge-warm">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
