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
              duration: 0.55,
              delay: idx * 0.06,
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
      className="py-14 sm:py-20 bg-[#0D0D16] light:bg-[#ECECF6] border-y border-white/10 light:border-black/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#2563EB] shadow-[0_0_8px_#2563EB]" />
            <span className="text-[11px] sm:text-xs font-mono uppercase font-bold tracking-[0.18em] text-[#C4B5FD] light:text-[#6D28D9]">
              Career Timeline
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F4F4F8] light:text-[#0F0F1A]">
            Professional{' '}
            <span className="bg-gradient-to-r from-[#8B5CF6] to-[#2563EB] bg-clip-text text-transparent">
              Experience.
            </span>
          </h2>
        </div>

        <div className="relative pl-0 sm:pl-10">
          {/* Static Background Track */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-[15px] top-3 bottom-3 w-[2px] bg-white/10 light:bg-black/10"
          />
          {/* GSAP Animated Glowing Progress Spine */}
          <div
            ref={spineRef}
            aria-hidden="true"
            style={{ transformOrigin: 'top center' }}
            className="hidden sm:block absolute left-[15px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#8B5CF6] via-[#C4B5FD] to-[#2563EB] shadow-[0_0_12px_rgba(139,92,246,0.65)]"
          />

          <div className="space-y-4 sm:space-y-5">
            {experience.map((exp) => (
              <article key={exp.id} className="timeline-card-item relative">
                <span
                  aria-hidden="true"
                  className={`hidden sm:flex absolute -left-10 top-6 w-8 h-8 rounded-full items-center justify-center border-2 ${
                    exp.current
                      ? 'bg-gradient-to-br from-[#8B5CF6] to-[#2563EB] border-[#09090F] text-white shadow-glow'
                      : 'bg-[#11111C] light:bg-white border-[#8B5CF6] text-[#C4B5FD] light:text-[#6D28D9]'
                  }`}
                >
                  <FiBriefcase size={13} />
                </span>

                <div className="gradient-border-card p-5 sm:p-6 rounded-2xl bg-[#11111C] light:bg-white border-l-4 border-l-[#8B5CF6] sm:border-l-0 shadow-card transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3.5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-0.5">
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#F4F4F8] light:text-[#0F0F1A]">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-mono font-bold bg-[#8B5CF6]/15 text-[#C4B5FD] light:text-[#6D28D9] border border-[#8B5CF6]/35">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Current Role
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-[#C4B5FD] light:text-[#2563EB]">
                        {exp.company}
                      </p>
                    </div>

                    <span className="text-[11px] sm:text-xs font-mono font-semibold px-3 py-1 rounded-full bg-[#09090F] light:bg-[#ECECF6] text-[#A1A1B5] light:text-[#52526B] border border-white/10 light:border-black/10 w-fit">
                      {exp.duration}
                    </span>
                  </div>

                  <ul className="space-y-1.5 mb-4">
                    {exp.responsibilities.map((r, ri) => (
                      <li
                        key={ri}
                        className="text-xs sm:text-sm text-[#A1A1B5] light:text-[#52526B] flex items-start gap-2.5 leading-relaxed"
                      >
                        <span className="text-[#8B5CF6] font-bold mt-0.5" aria-hidden="true">
                          •
                        </span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10 light:border-black/10">
                    {exp.tech.map((t) => (
                      <span key={t} className="badge-warm text-[10px] sm:text-[11px]">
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
