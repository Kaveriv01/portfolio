// src/components/Hero.jsx
import { useRef, lazy, Suspense } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiFileText, FiExternalLink, FiAward } from 'react-icons/fi';
import personalInfo from '../data/personalInfo';
import MagneticButton from './MagneticButton';

const HeroThreeBackground = lazy(() => import('./HeroThreeBackground'));

export default function Hero({ onOpenResume }) {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 18 });

  const stageRotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const stageRotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const mockupOneX = useTransform(smoothX, [-0.5, 0.5], [15, -15]);
  const mockupOneY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const mockupTwoX = useTransform(smoothX, [-0.5, 0.5], [-15, 15]);
  const mockupTwoY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);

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
      className="bg-sky-hero pt-24 md:pt-36 pb-10 sm:pb-16 relative overflow-hidden"
    >
      <Suspense fallback={null}>
        <HeroThreeBackground />
      </Suspense>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.18em] text-[#55657B] dark:text-[#A9B8CC] font-semibold mb-3"
            >
              MERN STACK &amp; FULL STACK DEVELOPER
            </motion.p>

            <h1 className="font-display text-[2rem] sm:text-5xl xl:text-[3.4rem] font-bold tracking-[-0.025em] leading-[1.08] text-[#0F2744] dark:text-white mb-4">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.08 }}
                >
                  Building Digital
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block text-[#2563EB] dark:text-[#60A5FA]"
                  initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.16 }}
                >
                  Experiences That
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="inline-block font-script text-[2.25rem] sm:text-[3.7rem] xl:text-[4.2rem] font-bold text-[#EAB308] leading-tight pt-1 pb-1"
                  initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.24 }}
                >
                  Move Businesses Forward
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.34 }}
              className="text-sm sm:text-base text-[#55657B] dark:text-[#A9B8CC] max-w-lg leading-relaxed mb-6"
            >
              I'm Kaveri, a Full Stack Developer crafting modern, scalable and conversion-focused digital experiences using MERN Stack, modern web technologies and AI-powered development.
            </motion.p>

            {/* Primary Pill CTAs matching reference */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.42 }}
              className="flex flex-wrap items-center gap-3 mb-5"
            >
              <MagneticButton
                type="button"
                onClick={() => scrollTo('projects')}
                className="btn-blue text-xs sm:text-sm px-6 py-3"
              >
                <span>Explore My Work</span>
                <FiArrowRight size={15} />
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={onOpenResume}
                className="btn-outline-studio text-xs sm:text-sm px-5 py-3 shadow-sm"
              >
                <FiFileText size={15} className="text-[#2563EB]" />
                <span>View Resume</span>
              </MagneticButton>
            </motion.div>

            {/* Handwritten Note Flourish */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.5 }}
              className="flex items-center gap-2 text-[#55657B] dark:text-[#A9B8CC]"
            >
              <span className="text-lg font-script text-[#2563EB] dark:text-[#FACC15]">
                ↳ Let's build something amazing together!
              </span>
            </motion.div>
          </div>

          {/* Right Visual Column: Bright Yellow Organic Blob + Portrait + Floating Cards */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            {/* Compact Mobile Card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="sm:hidden w-full flex items-center gap-4 p-3.5 rounded-2xl bg-white dark:bg-[#13253E] border border-[#0F2744]/10 dark:border-white/10 shadow-cardSoft"
            >
              <div className="w-20 h-24 rounded-xl overflow-hidden shrink-0 border-2 border-[#FACC15] bg-[#0F2744]">
                <img
                  src={personalInfo.profilePhoto}
                  alt={personalInfo.name}
                  fetchPriority="high"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-[#0F2744] dark:text-white">
                  {personalInfo.fullName}
                </p>
                <p className="text-xs text-[#55657B] dark:text-[#A9B8CC] mt-0.5 leading-snug">
                  MERN Stack, WordPress, Shopify &amp; Enterprise .NET/Oracle Developer.
                </p>
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="mt-2 text-xs font-bold text-[#2563EB] dark:text-[#FACC15] inline-flex items-center gap-1"
                >
                  <span>Let's Connect</span>
                  <FiArrowRight size={13} />
                </button>
              </div>
            </motion.div>

            {/* Desktop / Tablet 3D Stage with Organic Yellow Shape */}
            <div
              className="hidden sm:flex relative w-full max-w-[540px] min-h-[430px] items-center justify-center"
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
                className="relative w-full h-[430px] flex items-center justify-center"
              >
                {/* Sunshine Yellow Organic Blob Behind Portrait */}
                <div
                  style={{
                    transform: 'translateZ(-15px)',
                    borderRadius: '44% 56% 62% 38% / 44% 40% 60% 56%',
                  }}
                  className="absolute w-[280px] h-[280px] md:w-[340px] md:h-[340px] bg-[#FACC15] shadow-lg"
                />

                {/* Center Portrait */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.65, delay: 0.18 }}
                  style={{ transform: 'translateZ(30px)' }}
                  className="relative z-20 w-[225px] md:w-[265px] aspect-[4/5] rounded-3xl overflow-hidden border-4 border-white dark:border-[#13253E] bg-[#0F2744] shadow-cardSoft"
                >
                  <img
                    src={personalInfo.profilePhoto}
                    alt={personalInfo.name}
                    fetchPriority="high"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#0F2744]/95 via-[#0F2744]/60 to-transparent">
                    <p className="font-display text-sm font-bold text-white">{personalInfo.name}</p>
                    <p className="text-[11px] text-[#FACC15] font-mono">Full Stack Developer</p>
                  </div>
                </motion.div>

                {/* Floating Stat Card (Right) matching reference 6+ Years pill */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: 0.45 }}
                  style={{ transform: 'translateZ(65px)' }}
                  className="absolute right-1 top-12 z-30 bg-white dark:bg-[#13253E] p-3.5 rounded-2xl shadow-cardSoft border border-[#0F2744]/8 dark:border-white/10 max-w-[145px]"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-display text-xl font-extrabold text-[#0F2744] dark:text-white">
                      MERN
                    </span>
                    <span className="w-6 h-6 rounded-full bg-[#2563EB] text-white flex items-center justify-center">
                      <FiAward size={12} />
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-[#55657B] dark:text-[#A9B8CC] leading-snug">
                    &amp; Enterprise .NET / Oracle Exp.
                  </p>
                </motion.div>

                {/* Floating Browser Preview 1 — JODO */}
                <motion.a
                  href="https://jodo-tau.vercel.app/shop"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -24, y: -12 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  style={
                    shouldReduceMotion
                      ? { transform: 'translateZ(75px)' }
                      : { x: mockupOneX, y: mockupOneY, transform: 'translateZ(75px)' }
                  }
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                  className="absolute left-0 sm:-left-1 md:-left-2 top-8 z-30 w-[170px] md:w-[205px] rounded-2xl overflow-hidden bg-white dark:bg-[#13253E] border border-[#0F2744]/10 dark:border-white/15 shadow-cardSoft group"
                >
                  <div className="bg-[#0F2744] px-3 py-1.5 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-white/80 truncate max-w-[130px]">
                      jodo-tau.vercel.app/shop
                    </span>
                    <FiExternalLink size={11} className="text-[#FACC15]" />
                  </div>
                  <div className="aspect-[16/10] bg-[#EAF3FD] overflow-hidden">
                    <img
                      src="/images/jodo-home.png"
                      alt="Jodo E-commerce Platform preview"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="px-3 py-1.5 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#0F2744] dark:text-white">Jodo Shop</span>
                    <span className="text-[10px] font-mono text-[#2563EB] dark:text-[#FACC15] font-semibold">Live</span>
                  </div>
                </motion.a>

                {/* Floating Browser Preview 2 — TARINI */}
                <motion.a
                  href="https://tarini.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 24, y: 12 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.45 }}
                  style={
                    shouldReduceMotion
                      ? { transform: 'translateZ(85px)' }
                      : { x: mockupTwoX, y: mockupTwoY, transform: 'translateZ(85px)' }
                  }
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                  className="absolute right-0 sm:-right-1 md:-right-2 bottom-4 z-30 w-[175px] md:w-[210px] rounded-2xl overflow-hidden bg-white dark:bg-[#13253E] border border-[#0F2744]/10 dark:border-white/15 shadow-cardSoft group"
                >
                  <div className="bg-[#0F2744] px-3 py-1.5 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-white/80 truncate max-w-[130px]">
                      tarini.vercel.app
                    </span>
                    <FiExternalLink size={11} className="text-[#FACC15]" />
                  </div>
                  <div className="aspect-[16/10] bg-[#EAF3FD] overflow-hidden">
                    <img
                      src="/images/tarini-hero.png"
                      alt="Tarini Jewellery E-commerce preview"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="px-3 py-1.5 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#0F2744] dark:text-white">Tarini Jewellery</span>
                    <span className="text-[10px] font-mono text-[#2563EB] dark:text-[#FACC15] font-semibold">Live</span>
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
