// src/components/ScrollProgressRail.jsx
import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';

const sections = [
  { id: 'home', label: 'Hero' },
  { id: 'projects', label: 'Projects' },
  { id: 'commercial-websites', label: 'Websites' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Constellation' },
  { id: 'experience', label: 'Timeline' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function ScrollProgressRail() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(sections[i].id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.div
        style={{
          scaleX: shouldReduceMotion ? scrollYProgress : scaleX,
          transformOrigin: '0% 50%',
        }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#8B5CF6] via-[#C4B5FD] to-[#2563EB] z-[60] pointer-events-none"
        aria-hidden="true"
      />

      <nav
        aria-label="Section scroll progress"
        className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-2.5"
      >
        {sections.map((sec) => {
          const active = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollTo(sec.id)}
              aria-label={`Jump to ${sec.label}`}
              className="group flex items-center gap-2 py-0.5"
            >
              <span
                className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full transition-all border ${
                  active
                    ? 'opacity-100 bg-[#8B5CF6]/20 text-[#C4B5FD] border-[#8B5CF6]/50'
                    : 'opacity-0 group-hover:opacity-100 bg-[#11111C]/90 text-[#A1A1B5] border-white/10 light:bg-white light:text-[#0F0F1A]'
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? 'w-2.5 h-6 bg-gradient-to-b from-[#8B5CF6] to-[#2563EB] shadow-[0_0_12px_rgba(139,92,246,0.75)]'
                    : 'w-2 h-2 bg-white/25 light:bg-black/25 group-hover:bg-[#8B5CF6]'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
