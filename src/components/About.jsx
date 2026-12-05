// src/components/About.jsx
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiFileText, FiCode, FiShield, FiShoppingBag, FiCpu } from 'react-icons/fi';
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

  const imageY = useTransform(scrollYProgress, [0, 1], [14, -14]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-12 sm:py-16 bg-[#EAF3FD] dark:bg-[#102036] border-y border-[#0F2744]/8 dark:border-white/10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Portrait with Yellow Accent Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              style={shouldReduceMotion ? undefined : { y: imageY }}
              className="relative w-full max-w-[250px] sm:max-w-sm"
            >
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 rounded-3xl bg-[#FACC15]/85 -rotate-2"
              />
              <div className="aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden border-4 border-white dark:border-[#13253E] bg-[#0F2744] shadow-cardSoft relative z-10">
                <img
                  src={personalInfo.profilePhoto}
                  alt={personalInfo.fullName}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#0F2744]/95 via-[#0F2744]/60 to-transparent">
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-[#FACC15] font-bold">
                    Full Stack Engineer
                  </span>
                  <p className="font-display text-base sm:text-lg font-bold text-white">
                    {personalInfo.fullName}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Bio */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <span className="text-[11px] sm:text-xs font-mono uppercase font-bold tracking-[0.18em] text-[#2563EB] dark:text-[#FACC15] block mb-1.5">
              ABOUT ME
            </span>

            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0F2744] dark:text-white mb-4">
              Engineering Products With{' '}
              <span className="font-script text-3xl sm:text-5xl text-[#2563EB] dark:text-[#FACC15]">
                Clarity &amp; Care
              </span>
            </h2>

            <div className="space-y-3 text-xs sm:text-base text-[#55657B] dark:text-[#A9B8CC] leading-relaxed mb-5">
              <p>
                I'm <strong className="text-[#0F2744] dark:text-white">{personalInfo.fullName}</strong>, a Full Stack Developer dedicated to building responsive, scalable, and conversion-focused web experiences for modern businesses.
              </p>
              <p>
                My core stack spans <strong className="text-[#0F2744] dark:text-white">MERN Stack (React.js, Next.js, Node.js, Express.js, MongoDB)</strong> and relational databases (<strong className="text-[#0F2744] dark:text-white">Oracle, MySQL, PostgreSQL</strong>), alongside <strong className="text-[#0F2744] dark:text-white">WordPress &amp; Shopify</strong> storefronts and AI-powered integrations.
              </p>
              <p>
                Prior to my current MERN Stack role at <strong className="text-[#0F2744] dark:text-white">Digital Vigyapan</strong>, I engineered <strong className="text-[#0F2744] dark:text-white">CKYC enterprise banking applications</strong> at <strong className="text-[#0F2744] dark:text-white">MISCOT System Pvt. Ltd.</strong> using .NET and Oracle Database.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 mb-5">
              {highlights.map(({ icon: Icon, title, detail }) => (
                <div
                  key={title}
                  className="p-3.5 rounded-2xl bg-white dark:bg-[#13253E] border border-[#0F2744]/8 dark:border-white/10 shadow-sm"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Icon size={15} className="text-[#2563EB] dark:text-[#FACC15] shrink-0" />
                    <h3 className="font-display text-xs sm:text-sm font-bold text-[#0F2744] dark:text-white">
                      {title}
                    </h3>
                  </div>
                  <p className="text-[11px] sm:text-xs text-[#55657B] dark:text-[#A9B8CC] leading-relaxed">
                    {detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton
                type="button"
                onClick={onOpenResume}
                className="btn-blue text-xs sm:text-sm px-5 py-2.5 sm:px-6 sm:py-3"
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
                className="btn-yellow text-xs sm:text-sm px-5 py-2.5 sm:px-6 sm:py-3"
              >
                <span>Contact Me</span>
                <FiArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
