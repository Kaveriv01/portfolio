// src/components/IntroLoader.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const thoughtSteps = [
  {
    step: '01',
    command: 'analyze.problem()',
    detail: 'Mapping business goals to clean user journeys',
  },
  {
    step: '02',
    command: 'architect.system()',
    detail: 'MERN Stack • Next.js • .NET & Oracle • AI',
  },
  {
    step: '03',
    command: 'render.experience()',
    detail: 'Opening Kaveri Valve Portfolio',
  },
];

export default function IntroLoader({ isVisible, onComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    if (shouldReduceMotion) {
      onComplete();
      return;
    }

    const t1 = setTimeout(() => setActiveStep(1), 480);
    const t2 = setTimeout(() => setActiveStep(2), 960);
    const tDone = setTimeout(() => onComplete(), 1550);

    const onKey = (e) => {
      if (e.key === 'Escape') onComplete();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(tDone);
      window.removeEventListener('keydown', onKey);
    };
  }, [isVisible, shouldReduceMotion, onComplete]);

  if (shouldReduceMotion) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="status"
          aria-label="Loading portfolio"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] bg-[#09090F] bg-cyber-grid text-[#F4F4F8] flex flex-col justify-between p-5 sm:p-10 select-none overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[520px] h-[280px] rounded-full bg-[#8B5CF6]/20 blur-[120px]"
          />

          <div className="relative z-10 flex items-center justify-between max-w-4xl w-full mx-auto">
            <div className="font-display text-base sm:text-xl font-bold flex items-center gap-1.5">
              <span>Kaveri Valve</span>
              <span className="w-2 h-2 rounded-full bg-[#8B5CF6] shadow-[0_0_10px_#8B5CF6]" />
            </div>

            <button
              type="button"
              onClick={onComplete}
              className="text-[11px] font-mono uppercase tracking-wider text-[#C4B5FD] hover:text-white px-3 py-1 rounded-full border border-[#8B5CF6]/35 hover:border-[#8B5CF6] transition-colors"
            >
              Skip →
            </button>
          </div>

          <div className="relative z-10 max-w-xl w-full mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#C4B5FD]">
              <span className="w-2 h-2 rounded-full bg-[#8B5CF6] animate-ping" />
              <span>Developer Thinking</span>
            </div>

            <div className="space-y-2.5">
              {thoughtSteps.map((item, idx) => {
                const reached = idx <= activeStep;
                const isCurrent = idx === activeStep;

                return (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0.2, x: -8 }}
                    animate={{
                      opacity: reached ? 1 : 0.25,
                      x: reached ? 0 : -8,
                    }}
                    transition={{ duration: 0.28 }}
                    className={`p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border transition-colors ${
                      isCurrent
                        ? 'bg-[#11111C] border-[#8B5CF6]/70 shadow-[0_0_30px_-10px_rgba(139,92,246,0.5)]'
                        : reached
                        ? 'bg-[#11111C]/60 border-white/10'
                        : 'bg-transparent border-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <div className="flex items-center gap-2 font-mono text-xs sm:text-sm">
                        <span className="text-[#8B5CF6] font-bold">{item.step}</span>
                        <span className="text-[#F4F4F8] font-semibold">{item.command}</span>
                      </div>
                      <span className="text-[10px] font-mono uppercase text-[#C4B5FD]">
                        {idx < activeStep ? 'Done' : isCurrent ? 'Active' : 'Wait'}
                      </span>
                    </div>
                    <p className="text-xs text-[#A1A1B5] pl-6">{item.detail}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 max-w-4xl w-full mx-auto space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#A1A1B5]">
              <span>Initializing 3D environment</span>
              <span className="text-[#C4B5FD]">
                {Math.min(100, Math.round(((activeStep + 1) / thoughtSteps.length) * 100))}%
              </span>
            </div>
            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.45, ease: 'easeInOut' }}
                className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#2563EB]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
