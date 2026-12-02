// src/components/Hero.jsx
import { useRef, lazy, Suspense } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiMail, FiExternalLink, FiGithub, FiLinkedin } from 'react-icons/fi';
import personalInfo from '../data/personalInfo';
import MagneticButton from './MagneticButton';

const HeroThreeBackground = lazy(() => import('./HeroThreeBackground'));

const headlineLines = [
  'Building Digital',
  'Experiences That',
  'Move Businesses Forward.',
];

export default function Hero() {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 18 });

  const stageRotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const stageRotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const mockupOneX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const mockupOneY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
  const mockupTwoX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const mockupTwoY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const mockupThreeX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const mockupThreeY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="pt-24 sm:pt-32 pb-12 sm:pb-20 relative overflow-hidden bg-cyber-grid"
    >
      {/* Interactive Three.js 3D Geometry + Particle Field */}
      <Suspense fallback={null}>
        <HeroThreeBackground />
      </Suspense>

      {/* Subtle Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#8B5CF6]/18 blur-[120px] z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 w-[460px] h-[460px] rounded-full bg-[#2563EB]/16 blur-[130px] z-0"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#11111C]/90 light:bg-white border border-[#8B5CF6]/35 shadow-sm mb-4 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-[11px] sm:text-xs font-mono font-medium text-[#C4B5FD] light:text-[#5B21B6]">
                {personalInfo.availability}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06 }}
              className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.15em] text-[#C4B5FD] light:text-[#6D28D9] font-semibold mb-3 leading-snug"
            >
              {personalInfo.title}
            </motion.p>

            <h1 className="font-display text-[2.15rem] sm:text-5xl xl:text-[3.75rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#F4F4F8] light:text-[#0F0F1A] mb-5">
              {headlineLines.map((line, idx) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.1 + idx * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {idx === 2 ? (
                      <>
                        Move{' '}
                        <span className="bg-gradient-to-r from-[#8B5CF6] via-[#C4B5FD] to-[#2563EB] bg-clip-text text-transparent">
                          Businesses
                        </span>{' '}
                        Forward.
                      </>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.34 }}
              className="text-sm sm:text-base text-[#A1A1B5] light:text-[#52526B] max-w-xl leading-relaxed mb-6"
            >
              I'm Kaveri, a Full Stack Developer crafting modern, scalable and conversion-focused digital experiences using MERN Stack, modern web technologies and AI-powered development.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.42 }}
              className="flex flex-wrap items-center gap-3 mb-7"
            >
              <MagneticButton
                type="button"
                onClick={() => scrollTo('projects')}
                className="btn-accent text-xs sm:text-sm px-6 py-3"
              >
                <span>Explore My Work</span>
                <FiArrowUpRight size={16} />
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={() => scrollTo('contact')}
                className="btn-dark text-xs sm:text-sm px-6 py-3"
              >
                <span>Let's Build Together</span>
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.5 }}
              className="flex flex-wrap items-center gap-3.5 pt-4 border-t border-white/10 light:border-black/10"
            >
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="w-9 h-9 rounded-full bg-[#11111C] light:bg-white border border-white/15 light:border-black/15 flex items-center justify-center text-[#C4B5FD] light:text-[#0F0F1A] hover:border-[#8B5CF6] hover:text-white transition-colors"
                >
                  <FiGithub size={15} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="w-9 h-9 rounded-full bg-[#11111C] light:bg-white border border-white/15 light:border-black/15 flex items-center justify-center text-[#C4B5FD] light:text-[#0F0F1A] hover:border-[#8B5CF6] hover:text-white transition-colors"
                >
                  <FiLinkedin size={15} />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Send email to Kaveri"
                  className="w-9 h-9 rounded-full bg-[#11111C] light:bg-white border border-white/15 light:border-black/15 flex items-center justify-center text-[#C4B5FD] light:text-[#0F0F1A] hover:border-[#8B5CF6] hover:text-white transition-colors"
                >
                  <FiMail size={15} />
                </a>
              </div>

              <span className="hidden sm:inline-block h-4 w-px bg-white/15 light:bg-black/15" />

              <p className="text-[11px] sm:text-xs font-mono text-[#A1A1B5] light:text-[#52526B]">
                MERN Stack <span className="text-[#8B5CF6] mx-1">•</span> WordPress &amp; Shopify{' '}
                <span className="text-[#2563EB] mx-1">•</span> .NET &amp; Oracle
              </p>
            </motion.div>
          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            {/* Compact Mobile Portrait Card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="sm:hidden w-full flex items-center gap-4 p-3.5 rounded-2xl bg-[#11111C]/90 light:bg-white border border-[#8B5CF6]/30 backdrop-blur-md shadow-glow"
            >
              <div className="w-20 h-24 rounded-xl overflow-hidden shrink-0 border border-[#8B5CF6]/50 bg-[#09090F]">
                <img
                  src={personalInfo.profilePhoto}
                  alt={personalInfo.name}
                  fetchPriority="high"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-[#F4F4F8] light:text-[#0F0F1A]">
                  {personalInfo.fullName}
                </p>
                <p className="text-xs text-[#A1A1B5] light:text-[#52526B] mt-0.5 leading-snug">
                  Full Stack &amp; MERN Developer building scalable apps, storefronts, and AI workflows.
                </p>
                <button
                  type="button"
                  onClick={() => scrollTo('about')}
                  className="mt-2 text-xs font-mono font-bold text-[#C4B5FD] light:text-[#7C3AED] inline-flex items-center gap-1"
                >
                  <span>About Me</span>
                  <FiArrowUpRight size={13} />
                </button>
              </div>
            </motion.div>

            {/* Desktop / Tablet 3D Depth Stage */}
            <div
              className="hidden sm:flex relative w-full max-w-[540px] min-h-[440px] items-center justify-center"
              style={{ perspective: '1200px' }}
            >
              <motion.div
                style={
                  shouldReduceMotion
                    ? { transformStyle: 'preserve-3d' }
                    : {
                        rotateX: stageRotateX,
                        rotateY: stageRotateY,
                        transformStyle: 'preserve-3d',
                      }
                }
                className="relative w-full h-[440px] flex items-center justify-center"
              >
                <div
                  style={{ transform: 'translateZ(-20px)' }}
                  className="absolute inset-x-6 top-4 bottom-4 rounded-[2rem] bg-[#11111C]/70 light:bg-white/75 border border-[#8B5CF6]/25 backdrop-blur-md shadow-glow"
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.65, delay: 0.18 }}
                  style={{ transform: 'translateZ(35px)' }}
                  className="relative z-20 w-[265px] aspect-[4/5] rounded-[1.5rem] overflow-hidden border border-[#8B5CF6]/45 bg-[#09090F] shadow-card"
                >
                  <img
                    src={personalInfo.profilePhoto}
                    alt={personalInfo.name}
                    fetchPriority="high"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#09090F] via-[#09090F]/70 to-transparent">
                    <p className="font-display text-sm font-bold text-[#F4F4F8]">Kaveri Valve</p>
                    <p className="text-[11px] text-[#C4B5FD] font-mono">Full Stack Developer</p>
                  </div>
                </motion.div>

                {/* Floating 3D Browser Window 1 — JODO */}
                <motion.a
                  href="https://jodo-tau.vercel.app/shop"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -24, y: -12 }}
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1, x: 0, y: 0 }
                      : { opacity: 1, x: 0, y: [0, -7, 0] }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.5 }
                      : {
                          opacity: { duration: 0.6, delay: 0.35 },
                          y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
                        }
                  }
                  style={
                    shouldReduceMotion
                      ? { transform: 'translateZ(75px)' }
                      : {
                          x: mockupOneX,
                          y: mockupOneY,
                          transform: 'translateZ(75px)',
                        }
                  }
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                  className="absolute -left-2 lg:-left-3 top-3 z-30 w-[220px] rounded-2xl overflow-hidden bg-[#11111C] light:bg-white border border-[#8B5CF6]/35 shadow-card group"
                >
                  <div className="bg-[#09090F] px-3 py-2 flex items-center justify-between border-b border-white/10">
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
                      <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                      <span className="w-2 h-2 rounded-full bg-[#C4B5FD]/50" />
                    </div>
                    <span className="text-[10px] font-mono text-[#A1A1B5] truncate max-w-[120px]">
                      jodo-tau.vercel.app/shop
                    </span>
                    <FiExternalLink size={11} className="text-[#C4B5FD]" />
                  </div>
                  <div className="aspect-[16/10] bg-[#09090F] overflow-hidden">
                    <img
                      src="/images/jodo-home.png"
                      alt="Jodo E-commerce Platform preview"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="px-3 py-1.5 flex items-center justify-between bg-[#11111C] light:bg-white">
                    <span className="text-[11px] font-bold text-[#F4F4F8] light:text-[#0F0F1A]">Jodo Shop</span>
                    <span className="text-[10px] font-mono text-[#C4B5FD] light:text-[#7C3AED]">MERN</span>
                  </div>
                </motion.a>

                {/* Floating 3D Browser Window 2 — TARINI */}
                <motion.a
                  href="https://tarini.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 24, y: 12 }}
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1, x: 0, y: 0 }
                      : { opacity: 1, x: 0, y: [0, 7, 0] }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.5 }
                      : {
                          opacity: { duration: 0.6, delay: 0.45 },
                          y: { duration: 6.2, repeat: Infinity, ease: 'easeInOut' },
                        }
                  }
                  style={
                    shouldReduceMotion
                      ? { transform: 'translateZ(90px)' }
                      : {
                          x: mockupTwoX,
                          y: mockupTwoY,
                          transform: 'translateZ(90px)',
                        }
                  }
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                  className="absolute -right-2 lg:-right-3 bottom-3 z-30 w-[225px] rounded-2xl overflow-hidden bg-[#11111C] light:bg-white border border-[#2563EB]/40 shadow-card group"
                >
                  <div className="bg-[#09090F] px-3 py-2 flex items-center justify-between border-b border-white/10">
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
                      <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                      <span className="w-2 h-2 rounded-full bg-[#C4B5FD]/50" />
                    </div>
                    <span className="text-[10px] font-mono text-[#A1A1B5] truncate max-w-[120px]">
                      tarini.vercel.app
                    </span>
                    <FiExternalLink size={11} className="text-[#C4B5FD]" />
                  </div>
                  <div className="aspect-[16/10] bg-[#09090F] overflow-hidden">
                    <img
                      src="/images/tarini-hero.png"
                      alt="Tarini Jewellery E-commerce preview"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="px-3 py-1.5 flex items-center justify-between bg-[#11111C] light:bg-white">
                    <span className="text-[11px] font-bold text-[#F4F4F8] light:text-[#0F0F1A]">Tarini Jewellery</span>
                    <span className="text-[10px] font-mono text-[#C4B5FD] light:text-[#2563EB]">Marketplace</span>
                  </div>
                </motion.a>

                {/* Floating 3D Browser Window 3 — Venzo Wood CRM */}
                <motion.a
                  href="https://venzowoodcrm.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: -14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.55 }}
                  style={
                    shouldReduceMotion
                      ? { transform: 'translateZ(55px)' }
                      : {
                          x: mockupThreeX,
                          y: mockupThreeY,
                          transform: 'translateZ(55px)',
                        }
                  }
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                  className="hidden md:flex absolute right-0 top-6 z-10 w-[175px] rounded-xl overflow-hidden bg-[#11111C] light:bg-white border border-[#8B5CF6]/30 shadow-lg flex-col"
                >
                  <div className="bg-[#09090F] px-2.5 py-1.5 flex items-center justify-between">
                    <span className="text-[9px] font-mono text-[#A1A1B5] truncate">venzowoodcrm.vercel.app</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="h-16 bg-white flex items-center justify-center p-2">
                    <img
                      src="/images/venzo-banner.png"
                      alt="Venzo Wood CRM"
                      className="max-h-full w-auto object-contain"
                    />
                  </div>
                </motion.a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
