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

  const imageY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-14 sm:py-18 bg-[#21140E] text-[#F5F0E8] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              style={shouldReduceMotion ? undefined : { y: imageY }}
              className="relative w-full max-w-sm"
            >
              <motion.div
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { clipPath: 'inset(10% 0% 10% 0% round 24px)', opacity: 0.4 }
                }
                whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 24px)', opacity: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="aspect-[4/5] rounded-3xl overflow-hidden border-2 border-[#F5F0E8]/15 bg-[#180E0A] shadow-editorial-dark relative"
              >
                <img
                  src={personalInfo.profilePhoto}
                  alt={personalInfo.fullName}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#120A07] via-[#120A07]/65 to-transparent">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#F05A16] font-bold">
                    Full Stack Engineer
                  </span>
                  <p className="font-display text-lg font-bold text-[#F5F0E8]">
                    {personalInfo.fullName}
                  </p>
                </div>
              </motion.div>

              <div
                aria-hidden="true"
                className="hidden sm:block -z-0 absolute -bottom-3 -right-3 w-full h-full rounded-3xl border border-[#F05A16]/35 pointer-events-none"
              />
            </motion.div>
          </div>

          {/* Right Column: Story, Highlights & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F05A16]" />
              <span className="text-xs font-mono uppercase font-bold tracking-[0.16em] text-[#F05A16]">
                About Me
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-bold tracking-tight mb-4">
              Engineering Reliable Products With{' '}
              <span className="text-[#F05A16]">Clarity &amp; Purpose.</span>
            </h2>

            <div className="space-y-3 text-sm sm:text-base text-[#E8DED1]/85 leading-relaxed mb-6">
              <p>
                I'm <strong className="text-white">{personalInfo.fullName}</strong>, a Full Stack Developer focused on building responsive, scalable, and conversion-focused web experiences for modern businesses.
              </p>
              <p>
                My core stack spans <strong className="text-white">MERN Stack (React.js, Next.js, Node.js, Express.js, MongoDB)</strong> and relational databases (<strong className="text-white">Oracle, MySQL, PostgreSQL</strong>), alongside commercial platforms using <strong className="text-white">WordPress &amp; Shopify</strong> and AI-powered integrations.
              </p>
              <p>
                Prior to my current MERN Stack role at <strong className="text-white">Digital Vigyapan</strong>, I engineered mission-critical <strong className="text-white">CKYC enterprise banking applications</strong> at <strong className="text-white">MISCOT System Pvt. Ltd.</strong> using .NET and Oracle Database.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 mb-5">
              {highlights.map(({ icon: Icon, title, detail }) => (
                <div
                  key={title}
                  className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#F05A16]/50 transition-colors"
                >
                  <div className="flex items-center gap-2.5 mb-1">
                    <Icon size={16} className="text-[#F05A16] shrink-0" />
                    <h3 className="font-display text-sm font-bold text-white">{title}</h3>
                  </div>
                  <p className="text-xs text-[#C2B5AC] leading-relaxed">{detail}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {personalInfo.expertise.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.06] text-[#F5F0E8] border border-white/10"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <MagneticButton
                type="button"
                onClick={onOpenResume}
                className="btn-accent text-xs sm:text-sm uppercase tracking-wider px-6 py-3"
              >
                <FiFileText size={16} />
                <span>Download Resume</span>
              </MagneticButton>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-full text-xs sm:text-sm uppercase tracking-wider font-semibold border border-[#F5F0E8]/30 text-[#F5F0E8] hover:border-[#F05A16] hover:text-[#F05A16] transition-colors inline-flex items-center gap-2"
              >
                <span>Contact Me</span>
                <FiArrowUpRight size={15} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
