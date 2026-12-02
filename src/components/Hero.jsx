// src/components/Hero.jsx
import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail, ExternalLink } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import personalInfo from '../data/personalInfo';
import MagneticButton from './MagneticButton';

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
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const mockupOneX = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const mockupOneY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const mockupTwoX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const mockupTwoY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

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
      className="pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 xl:col-span-6 z-10">
            {/* Availability Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#21140E] border border-[#21140E]/12 dark:border-[#F5F0E8]/15 shadow-sm mb-6"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-xs font-semibold text-[#21140E] dark:text-[#F5F0E8]">
                {personalInfo.availability}
              </span>
            </motion.div>

            {/* Role Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="text-xs font-mono uppercase tracking-[0.16em] text-[#F05A16] font-bold mb-4"
            >
              {personalInfo.title}
            </motion.p>

            {/* Staggered Expressive Headline */}
            <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.75rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#21140E] dark:text-[#F5F0E8] mb-6">
              {headlineLines.map((line, idx) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.12 + idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {idx === 2 ? (
                      <>
                        Move{' '}
                        <span className="text-[#F05A16]">Businesses</span>{' '}
                        Forward.
                      </>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Supporting Description */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42 }}
              className="text-base sm:text-lg text-[#5E4E45] dark:text-[#C2B5AC] max-w-xl leading-relaxed mb-8"
            >
              I'm Kaveri, a Full Stack Developer crafting modern, scalable and conversion-focused digital experiences using MERN Stack, modern web technologies and AI-powered development.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.52 }}
              className="flex flex-wrap items-center gap-3.5 mb-9"
            >
              <MagneticButton
                type="button"
                onClick={() => scrollTo('projects')}
                className="btn-accent text-sm px-7 py-3.5"
              >
                <span>Explore My Work</span>
                <ArrowUpRight size={17} />
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={() => scrollTo('contact')}
                className="btn-dark text-sm px-7 py-3.5"
              >
                <span>Let's Build Together</span>
              </MagneticButton>
            </motion.div>

            {/* Social Links & Core Focus */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.62 }}
              className="flex flex-wrap items-center gap-5 pt-6 border-t border-[#21140E]/12 dark:border-[#F5F0E8]/12"
            >
              <div className="flex items-center gap-2.5">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="w-10 h-10 rounded-full bg-white dark:bg-[#21140E] border border-[#21140E]/12 dark:border-[#F5F0E8]/15 flex items-center justify-center text-[#21140E] dark:text-[#F5F0E8] hover:border-[#F05A16] hover:text-[#F05A16] transition-colors"
                >
                  <FiGithub size={17} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="w-10 h-10 rounded-full bg-white dark:bg-[#21140E] border border-[#21140E]/12 dark:border-[#F5F0E8]/15 flex items-center justify-center text-[#21140E] dark:text-[#F5F0E8] hover:border-[#F05A16] hover:text-[#F05A16] transition-colors"
                >
                  <FiLinkedin size={17} />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Send email to Kaveri"
                  className="w-10 h-10 rounded-full bg-white dark:bg-[#21140E] border border-[#21140E]/12 dark:border-[#F5F0E8]/15 flex items-center justify-center text-[#21140E] dark:text-[#F5F0E8] hover:border-[#F05A16] hover:text-[#F05A16] transition-colors"
                >
                  <Mail size={17} />
                </a>
              </div>

              <span className="hidden sm:inline-block h-5 w-px bg-[#21140E]/15 dark:bg-[#F5F0E8]/15" />

              <p className="text-xs font-medium text-[#5E4E45] dark:text-[#C2B5AC]">
                MERN Stack <span className="text-[#F05A16] mx-1">•</span> WordPress &amp; Shopify{' '}
                <span className="text-[#F05A16] mx-1">•</span> .NET &amp; Oracle
              </p>
            </motion.div>
          </div>

          {/* Right Visual Column: Portrait + 3D Floating Browser Mockups */}
          <div className="lg:col-span-6 xl:col-span-6 relative flex items-center justify-center">
            <div
              className="relative w-full max-w-[560px] min-h-[420px] sm:min-h-[500px] flex items-center justify-center"
              style={{ perspective: '1200px' }}
            >
              {/* Soft Sand Backdrop Card */}
              <div className="absolute inset-x-6 top-6 bottom-6 rounded-[2rem] bg-[#E8DED1] dark:bg-[#281912] border border-[#21140E]/10 dark:border-[#F5F0E8]/10" />

              {/* Center Portrait Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.18 }}
                style={
                  shouldReduceMotion
                    ? undefined
                    : { x: portraitX, y: portraitY, rotateX, rotateY }
                }
                className="relative z-20 w-[250px] sm:w-[290px] aspect-[4/5] rounded-[1.75rem] overflow-hidden border-[3px] border-[#21140E] dark:border-[#F5F0E8]/25 bg-[#21140E] shadow-editorial"
              >
                <img
                  src={personalInfo.profilePhoto}
                  alt={personalInfo.name}
                  fetchPriority="high"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#21140E]/95 via-[#21140E]/60 to-transparent">
                  <p className="font-display text-sm font-bold text-[#F5F0E8]">Kaveri Valve</p>
                  <p className="text-[11px] text-[#F5F0E8]/80 font-mono">Full Stack Developer</p>
                </div>
              </motion.div>

              {/* Floating 3D Browser Window 1 — JODO Live App (Top Left) */}
              <motion.a
                href="https://jodo-tau.vercel.app/shop"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -24, y: -12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.65, delay: 0.35 }}
                style={
                  shouldReduceMotion
                    ? undefined
                    : { x: mockupOneX, y: mockupOneY, transformStyle: 'preserve-3d' }
                }
                whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.02 }}
                className="hidden sm:block absolute -left-2 lg:-left-4 top-2 z-30 w-[230px] rounded-2xl overflow-hidden bg-white dark:bg-[#21140E] border border-[#21140E]/15 dark:border-[#F5F0E8]/15 shadow-editorial group"
              >
                <div className="bg-[#21140E] px-3 py-2 flex items-center justify-between border-b border-white/10">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#F05A16]" />
                    <span className="w-2 h-2 rounded-full bg-[#E8DED1]/40" />
                    <span className="w-2 h-2 rounded-full bg-[#E8DED1]/40" />
                  </div>
                  <span className="text-[10px] font-mono text-[#F5F0E8]/80 truncate max-w-[130px]">
                    jodo-tau.vercel.app/shop
                  </span>
                  <ExternalLink size={11} className="text-[#F05A16]" />
                </div>
                <div className="aspect-[16/10] bg-[#F5F0E8] overflow-hidden">
                  <img
                    src="/images/jodo-home.png"
                    alt="Jodo E-commerce Platform preview"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="px-3 py-2 flex items-center justify-between bg-white dark:bg-[#281912]">
                  <span className="text-[11px] font-bold text-[#21140E] dark:text-[#F5F0E8]">Jodo Shop</span>
                  <span className="text-[10px] font-mono text-[#F05A16] font-semibold">MERN</span>
                </div>
              </motion.a>

              {/* Floating 3D Browser Window 2 — TARINI Storefront (Bottom Right) */}
              <motion.a
                href="https://tarini.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 24, y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.65, delay: 0.45 }}
                style={
                  shouldReduceMotion
                    ? undefined
                    : { x: mockupTwoX, y: mockupTwoY, transformStyle: 'preserve-3d' }
                }
                whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.02 }}
                className="hidden sm:block absolute -right-2 lg:-right-4 bottom-2 z-30 w-[235px] rounded-2xl overflow-hidden bg-white dark:bg-[#21140E] border border-[#21140E]/15 dark:border-[#F5F0E8]/15 shadow-editorial group"
              >
                <div className="bg-[#21140E] px-3 py-2 flex items-center justify-between border-b border-white/10">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#F05A16]" />
                    <span className="w-2 h-2 rounded-full bg-[#E8DED1]/40" />
                    <span className="w-2 h-2 rounded-full bg-[#E8DED1]/40" />
                  </div>
                  <span className="text-[10px] font-mono text-[#F5F0E8]/80 truncate max-w-[130px]">
                    tarini.vercel.app
                  </span>
                  <ExternalLink size={11} className="text-[#F05A16]" />
                </div>
                <div className="aspect-[16/10] bg-[#E8DED1] overflow-hidden">
                  <img
                    src="/images/tarini-hero.png"
                    alt="Tarini Jewellery E-commerce preview"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="px-3 py-2 flex items-center justify-between bg-white dark:bg-[#281912]">
                  <span className="text-[11px] font-bold text-[#21140E] dark:text-[#F5F0E8]">Tarini Jewellery</span>
                  <span className="text-[10px] font-mono text-[#F05A16] font-semibold">Marketplace</span>
                </div>
              </motion.a>

              {/* Floating 3D Browser Window 3 — Venzo Wood CRM (Top Right subtle depth) */}
              <motion.a
                href="https://venzowoodcrm.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.55 }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                className="hidden md:flex absolute right-0 top-10 z-10 w-[180px] rounded-xl overflow-hidden bg-white dark:bg-[#281912] border border-[#21140E]/12 dark:border-[#F5F0E8]/15 shadow-lg flex-col"
              >
                <div className="bg-[#21140E] px-2.5 py-1.5 flex items-center justify-between">
                  <span className="text-[9px] font-mono text-[#F5F0E8]/75 truncate">venzowoodcrm.vercel.app</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </div>
                <div className="h-20 bg-[#F5F0E8] flex items-center justify-center p-2">
                  <img
                    src="/images/venzo-banner.png"
                    alt="Venzo Wood CRM"
                    className="max-h-full w-auto object-contain"
                  />
                </div>
              </motion.a>
            </div>
          </div>
        </div>

        {/* Mobile Project Browser Strip */}
        <div className="grid grid-cols-2 gap-3 mt-8 sm:hidden">
          <a
            href="https://jodo-tau.vercel.app/shop"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl overflow-hidden bg-white dark:bg-[#21140E] border border-[#21140E]/12 dark:border-[#F5F0E8]/15 shadow-sm"
          >
            <div className="bg-[#21140E] px-2.5 py-1.5 text-[10px] font-mono text-[#F5F0E8]/80 truncate">
              jodo-tau.vercel.app/shop
            </div>
            <img src="/images/jodo-home.png" alt="Jodo Shop" className="w-full aspect-[16/10] object-cover object-top" />
          </a>
          <a
            href="https://tarini.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl overflow-hidden bg-white dark:bg-[#21140E] border border-[#21140E]/12 dark:border-[#F5F0E8]/15 shadow-sm"
          >
            <div className="bg-[#21140E] px-2.5 py-1.5 text-[10px] font-mono text-[#F5F0E8]/80 truncate">
              tarini.vercel.app
            </div>
            <img src="/images/tarini-hero.png" alt="Tarini Jewellery" className="w-full aspect-[16/10] object-cover object-top" />
          </a>
        </div>
      </div>
    </section>
  );
}
