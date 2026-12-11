// src/components/Experience.jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiBriefcase } from 'react-icons/fi';
import experience from '../data/experience';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const containerRef = useRef(null);
  const spineRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        if (spineRef.current) {
          gsap.fromTo(
            spineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 75%',
                end: 'bottom 80%',
                scrub: true,
              },
            }
          );
        }

        const items = gsap.utils.toArray('.timeline-card-item');
        items.forEach((item, idx) => {
          gsap.fromTo(
            item,
            { opacity: 0, x: -16 },
            {
              opacity: 1,
              x: 0,
              duration: 0.5,
              delay: idx * 0.05,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });
      }, containerRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="py-12 sm:py-16 bg-[#EAF3FD] dark:bg-[#102036] border-y border-[#0F2744]/8 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <span className="text-[11px] sm:text-xs font-mono uppercase font-bold tracking-[0.18em] text-[#2563EB] dark:text-[#FACC15] block mb-1.5">
            CAREER JOURNEY
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0F2744] dark:text-white">
            Professional{' '}
            <span className="font-script text-3xl sm:text-5xl text-[#2563EB] dark:text-[#FACC15]">
              Experience
            </span>
          </h2>
        </div>

        <div className="relative pl-0 sm:pl-10">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-[15px] top-3 bottom-3 w-[2px] bg-[#0F2744]/12 dark:bg-white/15"
          />
          <div
            ref={spineRef}
            aria-hidden="true"
            style={{ transformOrigin: 'top center' }}
            className="hidden sm:block absolute left-[15px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#2563EB] to-[#FACC15]"
          />

          <div className="space-y-4 sm:space-y-5">
            {experience.map((exp) => (
              <article key={exp.id} className="timeline-card-item relative">
                <span
                  aria-hidden="true"
                  className={`hidden sm:flex absolute -left-10 top-6 w-8 h-8 rounded-full items-center justify-center border-2 ${
                    exp.current
                      ? 'bg-[#FACC15] border-white text-[#0F2744] shadow-md'
                      : 'bg-white dark:bg-[#13253E] border-[#2563EB] text-[#2563EB]'
                  }`}
                >
                  <FiBriefcase size={13} />
                </span>

                <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#13253E] border border-[#0F2744]/8 dark:border-white/10 border-l-4 border-l-[#2563EB] sm:border-l sm:border-l-[#0F2744]/8 sm:dark:border-l-white/10 hover:border-[#2563EB] transition-all shadow-cardSoft">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-0.5">
                        <h3 className="font-display text-base sm:text-xl font-bold text-[#0F2744] dark:text-white">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold bg-[#FEF9C3] text-[#854D0E] border border-[#FACC15]">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Current Role
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#FACC15]">
                        {exp.company}
                      </p>
                    </div>

                    <span className="text-[11px] sm:text-xs font-mono font-semibold px-3 py-1 rounded-full bg-[#EAF3FD] dark:bg-[#0B1626] text-[#0F2744] dark:text-[#A9B8CC] w-fit">
                      {exp.duration}
                    </span>
                  </div>

                  <ul className="space-y-1.5 mb-3.5">
                    {exp.responsibilities.map((r, ri) => (
                      <li
                        key={ri}
                        className="text-xs sm:text-sm text-[#55657B] dark:text-[#A9B8CC] flex items-start gap-2 leading-relaxed"
                      >
                        <span className="text-[#2563EB] dark:text-[#FACC15] font-bold mt-0.5" aria-hidden="true">
                          •
                        </span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#0F2744]/8 dark:border-white/10">
                    {exp.tech.map((t) => (
                      <span key={t} className="badge-studio text-[10px] sm:text-[11px]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
