// src/components/Experience.jsx
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import experience from '../data/experience';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 bg-[#E8DED1]/55 dark:bg-[#21140E]/45 border-y border-[#21140E]/10 dark:border-[#F5F0E8]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F05A16]" />
            <span className="text-xs font-mono uppercase font-bold tracking-[0.16em] text-[#5E4E45] dark:text-[#C2B5AC]">
              Career Journey
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#21140E] dark:text-[#F5F0E8]">
            Professional <span className="text-[#F05A16]">Experience.</span>
          </h2>
        </div>

        {/* Clean Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute left-[9px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-[#21140E]/15 dark:bg-[#F5F0E8]/15"
          />

          <div className="space-y-8">
            {experience.map((exp, i) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="relative"
              >
                {/* Timeline Node Marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 sm:-left-10 top-7 w-5 h-5 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border-2 ${
                    exp.current
                      ? 'bg-[#F05A16] border-[#F5F0E8] dark:border-[#180E0A] text-white shadow-md'
                      : 'bg-white dark:bg-[#281912] border-[#F05A16] text-[#F05A16]'
                  }`}
                >
                  <Briefcase size={13} className="hidden sm:block" />
                </span>

                <div className="p-6 md:p-8 rounded-3xl bg-white dark:bg-[#281912] border border-[#21140E]/10 dark:border-[#F5F0E8]/12 hover:border-[#F05A16] transition-all shadow-sm hover:shadow-editorial">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-1">
                        <h3 className="font-display text-xl md:text-2xl font-bold text-[#21140E] dark:text-[#F5F0E8]">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold bg-[#F05A16]/12 text-[#F05A16] border border-[#F05A16]/25">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#F05A16] animate-pulse" />
                            Current Role
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[#F05A16]">
                        {exp.company}
                      </p>
                    </div>

                    <span className="text-xs font-mono font-semibold px-3.5 py-1.5 rounded-full bg-[#F5F0E8] dark:bg-[#21140E] text-[#5E4E45] dark:text-[#C2B5AC] border border-[#21140E]/10 dark:border-[#F5F0E8]/10 w-fit">
                      {exp.duration}
                    </span>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {exp.responsibilities.map((r, ri) => (
                      <li
                        key={ri}
                        className="text-xs sm:text-sm text-[#5E4E45] dark:text-[#C2B5AC] flex items-start gap-2.5 leading-relaxed"
                      >
                        <span className="text-[#F05A16] font-bold mt-0.5" aria-hidden="true">
                          ✦
                        </span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-[#21140E]/10 dark:border-white/10">
                    {exp.tech.map((t) => (
                      <span key={t} className="badge-warm">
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
