// src/components/SectionReveal.jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SectionReveal({ children, showTopRule = false }) {
  const rootRef = useRef(null);
  const contentRef = useRef(null);
  const ruleRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        if (contentRef.current) {
          gsap.fromTo(
            contentRef.current,
            { opacity: 0, y: 26 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: rootRef.current,
                start: 'top 90%',
                once: true,
              },
            }
          );
        }

        if (ruleRef.current) {
          gsap.fromTo(
            ruleRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.85,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: rootRef.current,
                start: 'top 92%',
                once: true,
              },
            }
          );
        }
      }, rootRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative">
      {showTopRule && (
        <div
          ref={ruleRef}
          style={{ transformOrigin: 'left center' }}
          className="h-[1px] w-full bg-gradient-to-r from-[#8B5CF6]/70 via-[#2563EB]/45 to-transparent"
          aria-hidden="true"
        />
      )}
      <div ref={contentRef}>{children}</div>
    </div>
  );
}
