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
    detail: 'MERN Stack • Next.js • .NET & Oracle • AI Workflows',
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

    const t1 = setTimeout(() => setActiveStep(1), 580);
    const t2 = setTimeout(() => setActiveStep(2), 1160);
    const tDone = setTimeout(() => onComplete(), 1850);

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
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] bg-[#21140E] text-[#F5F0E8] flex flex-col justify-between p-6 sm:p-10 select-none"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between max-w-4xl w-full mx-auto">
            <div className="font-display text-lg sm:text-xl font-bold flex items-center gap-1.5">
              <span>Kaveri Valve</span>
              <span className="w-2 h-2 rounded-full bg-[#F05A16]" />
            </div>

            <button
              type="button"
              onClick={onComplete}
              className="text-xs font-mono uppercase tracking-widest text-[#C2B5AC] hover:text-[#F05A16] px-3 py-1.5 rounded-full border border-white/10 hover:border-[#F05A16]/50 transition-colors"
            >
              Skip Intro →
            </button>
          </div>

          {/* Center "Developer Thinking" Terminal Sequence */}
          <div className="max-w-2xl w-full mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#F05A16]">
              <span className="w-2 h-2 rounded-full bg-[#F05A16] animate-ping" />
              <span>Developer Thinking</span>
            </div>

            <div className="space-y-3">
              {thoughtSteps.map((item, idx) => {
                const reached = idx <= activeStep;
                const isCurrent = idx === activeStep;

                return (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0.2, x: -10 }}
                    animate={{
                      opacity: reached ? 1 : 0.25,
                      x: reached ? 0 : -10,
                    }}
                    transition={{ duration: 0.35 }}
                    className={`p-4 rounded-2xl border transition-colors ${
                      isCurrent
                        ? 'bg-white/[0.06] border-[#F05A16]/60'
                        : reached
                        ? 'bg-white/[0.03] border-white/10'
                        : 'bg-transparent border-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-1">
                      <div className="flex items-center gap-2.5 font-mono text-xs sm:text-sm">
                        <span className="text-[#F05A16] font-bold">{item.step}</span>
                        <span className="text-[#F5F0E8] font-semibold">
                          {item.command}
                        </span>
                        {isCurrent && (
                          <span className="inline-block w-2 h-4 bg-[#F05A16] animate-pulse" />
                        )}
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#C2B5AC]">
                        {idx < activeStep ? 'Done' : isCurrent ? 'Thinking...' : 'Queued'}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#C2B5AC] pl-7">
                      {item.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Bottom Progress Bar */}
          <div className="max-w-4xl w-full mx-auto space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#C2B5AC]">
              <span>Initializing interactive workspace</span>
              <span>{Math.min(100, Math.round(((activeStep + 1) / thoughtSteps.length) * 100))}%</span>
            </div>
            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.75, ease: 'easeInOut' }}
                className="h-full bg-[#F05A16]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
