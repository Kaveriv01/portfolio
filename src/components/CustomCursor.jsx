// src/components/CustomCursor.jsx
import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export default function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.5 });
  const ringY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.5 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const wideViewport = window.innerWidth >= 1024;
    if (!finePointer || !wideViewport) return;

    setEnabled(true);

    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      const isInteractive = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]')
      );
      setInteractive(isInteractive);
    };

    const leave = () => setVisible(false);

    window.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseleave', leave);

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
    };
  }, [shouldReduceMotion, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block" aria-hidden="true">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: interactive ? 1.65 : 1,
          borderColor: interactive ? 'rgba(240, 90, 22, 0.85)' : 'rgba(240, 90, 22, 0.45)',
          backgroundColor: interactive ? 'rgba(240, 90, 22, 0.08)' : 'transparent',
        }}
        transition={{ duration: 0.18 }}
        className="fixed top-0 left-0 -ml-4 -mt-4 w-8 h-8 rounded-full border-[1.5px]"
      />
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{ scale: interactive ? 0.6 : 1 }}
        className="fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 rounded-full bg-[#F05A16]"
      />
    </div>
  );
}
