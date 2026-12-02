// src/components/Experience.jsx
import { motion } from 'framer-motion';
import { FiBriefcase } from 'react-icons/fi';
import experience from '../data/experience';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-10 sm:py-16 bg-[#E8DED1]/55 dark:bg-[#21140E]/45 border-y border-[#21140E]/10 dark:border-[#F5F0E8]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-[#F05A16]" />
            <span className="text-[11px] sm:text-xs font-mono uppercase font-bold tracking-[0.16em] text-[#5E4E45] dark:text-[#C2B5AC]">
              Career Journey
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl md:text-[2.75rem] font-bold tracking-tight text-[#21140E] dark:text-[#F5F0E8]">
            Professional <span className="text-[#F05A16]">Experience.</span>
          </h2>
        </div>

        <div className="relative pl-0 sm:pl-10">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-[15px] top-3 bottom-3 w-[2px] bg-[#21140E]/15 dark:bg-[#F5F0E8]/15"
          />

          <div className="space-y-4 sm:space-y-5">
            {experience.map((exp, i) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className={`hidden sm:flex absolute -left-10 top-6 w-8 h-8 rounded-full items-center justify-center border-2 ${
                    exp.current
                      ? 'bg-[#F05A16] border-[#F5F0E8] dark:border-[#180E0A] text-white shadow-md'
                      : 'bg-white dark:bg-[#281912] border-[#F05A16] text-[#F05A16]'
                  }`}
                >
                  <FiBriefcase size={13} />
                </span>

                <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#281912] border border-[#21140E]/10 dark:border-[#F5F0E8]/12 border-l-4 border-l-[#F05A16] sm:border-l sm:border-l-[#21140E]/10 sm:dark:border-l-[#F5F0E8]/12 hover:border-[#F05A16] transition-all shadow-sm hover:shadow-editorial">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-0.5">
                        <h3 className="font-display text-base sm:text-xl font-bold text-[#21140E] dark:text-[#F5F0E8]">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold bg-[#F05A16]/12 text-[#F05A16] border border-[#F05A16]/25">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#F05A16] animate-pulse" />
                            Current Role
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-[#F05A16]">
                        {exp.company}
                      </p>
                    </div>

                    <span className="text-[11px] sm:text-xs font-mono font-semibold px-3 py-1 rounded-full bg-[#F5F0E8] dark:bg-[#21140E] text-[#5E4E45] dark:text-[#C2B5AC] border border-[#21140E]/10 dark:border-[#F5F0E8]/10 w-fit">
                      {exp.duration}
                    </span>
                  </div>

                  <ul className="space-y-1.5 mb-3.5">
                    {exp.responsibilities.map((r, ri) => (
                      <li
                        key={ri}
                        className="text-xs sm:text-sm text-[#5E4E45] dark:text-[#C2B5AC] flex items-start gap-2 leading-relaxed"
                      >
                        <span className="text-[#F05A16] font-bold mt-0.5" aria-hidden="true">
                          •
                        </span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#21140E]/10 dark:border-white/10">
                    {exp.tech.map((t) => (
                      <span key={t} className="badge-warm text-[10px] sm:text-[11px]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
