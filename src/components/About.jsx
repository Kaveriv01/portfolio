// src/components/About.jsx
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiFileText, FiCode, FiShield, FiShoppingBag, FiCpu } from 'react-icons/fi';
import personalInfo from '../data/personalInfo';
import MagneticButton from './MagneticButton';

const highlights = [
  {
    icon: FiCode,
    title: 'MERN & Next.js Engineering',
    detail: 'Responsive React frontends paired with Node.js, Express, MongoDB & SQL backends.',
  },
  {
    icon: FiShield,
    title: 'Enterprise Banking (.NET & Oracle)',
    detail: 'Production CKYC workflows, PAN/eKYC validation, Oracle queries & SFTP batch jobs.',
  },
  {
    icon: FiShoppingBag,
    title: 'E-commerce, WordPress & Shopify',
    detail: 'Conversion-ready business websites, catalogs, cart flows & inventory tooling.',
  },
  {
    icon: FiCpu,
    title: 'AI-Assisted Dev & Automation',
    detail: 'Integrating intelligent workflows and modern AI tools to build faster and smarter.',
  },
];

export default function About({ onOpenResume }) {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-14 sm:py-20 bg-[#0D0D16] light:bg-[#ECECF6] border-y border-white/10 light:border-black/10 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-28 w-[360px] h-[360px] rounded-full bg-[#8B5CF6]/12 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Portrait with Scroll Parallax */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              style={shouldReduceMotion ? undefined : { y: imageY }}
              className="relative w-full max-w-[250px] sm:max-w-sm"
            >
              <div className="gradient-border-card aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#11111C] shadow-card relative">
                <img
                  src={personalInfo.profilePhoto}
                  alt={personalInfo.fullName}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#09090F] via-[#09090F]/70 to-transparent">
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-[#C4B5FD] font-bold">
                    Full Stack Engineer
                  </span>
                  <p className="font-display text-base sm:text-lg font-bold text-[#F4F4F8]">
                    {personalInfo.fullName}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Editorial Bio */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#8B5CF6] shadow-[0_0_8px_#8B5CF6]" />
              <span className="text-[11px] sm:text-xs font-mono uppercase font-bold tracking-[0.18em] text-[#C4B5FD] light:text-[#6D28D9]">
                About Me
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F4F4F8] light:text-[#0F0F1A] mb-4">
              Engineering Reliable Products With{' '}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#2563EB] bg-clip-text text-transparent">
                Clarity &amp; Purpose.
              </span>
            </h2>

            <div className="space-y-3 text-xs sm:text-base text-[#A1A1B5] light:text-[#52526B] leading-relaxed mb-6">
              <p>
                I'm <strong className="text-[#F4F4F8] light:text-[#0F0F1A]">{personalInfo.fullName}</strong>, a Full Stack Developer focused on building responsive, scalable, and conversion-focused web experiences for modern businesses.
              </p>
              <p>
                My core stack spans <strong className="text-[#F4F4F8] light:text-[#0F0F1A]">MERN Stack (React.js, Next.js, Node.js, Express.js, MongoDB)</strong> and relational databases (<strong className="text-[#F4F4F8] light:text-[#0F0F1A]">Oracle, MySQL, PostgreSQL</strong>), alongside <strong className="text-[#F4F4F8] light:text-[#0F0F1A]">WordPress &amp; Shopify</strong> storefronts and AI-powered integrations.
              </p>
              <p>
                Prior to my current MERN Stack role at <strong className="text-[#F4F4F8] light:text-[#0F0F1A]">Digital Vigyapan</strong>, I engineered <strong className="text-[#F4F4F8] light:text-[#0F0F1A]">CKYC enterprise banking applications</strong> at <strong className="text-[#F4F4F8] light:text-[#0F0F1A]">MISCOT System Pvt. Ltd.</strong> using .NET and Oracle Database.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 mb-5">
              {highlights.map(({ icon: Icon, title, detail }) => (
                <div
                  key={title}
                  className="gradient-border-card p-3.5 rounded-2xl bg-[#11111C] light:bg-white transition-colors"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Icon size={15} className="text-[#8B5CF6] shrink-0" />
                    <h3 className="font-display text-xs sm:text-sm font-bold text-[#F4F4F8] light:text-[#0F0F1A]">
                      {title}
                    </h3>
                  </div>
                  <p className="text-[11px] sm:text-xs text-[#A1A1B5] light:text-[#52526B] leading-relaxed">
                    {detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="hidden sm:flex flex-wrap gap-1.5 mb-6">
              {personalInfo.expertise.map((item) => (
                <span key={item} className="badge-warm text-[11px]">
                  {item}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton
                type="button"
                onClick={onOpenResume}
                className="btn-accent text-xs sm:text-sm uppercase tracking-wider px-5 py-2.5 sm:px-6 sm:py-3"
              >
                <FiFileText size={15} />
                <span>Download Resume</span>
              </MagneticButton>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-outline-warm text-xs sm:text-sm uppercase tracking-wider px-5 py-2.5 sm:px-6 sm:py-3"
              >
                <span>Contact Me</span>
                <FiArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
