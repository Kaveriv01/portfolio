// src/components/Hero.jsx
import { motion } from 'framer-motion';
import { Play, ArrowUpRight, Star } from 'lucide-react';
import personalInfo from '../data/personalInfo';

const skillsPills = [
  'Frontend',
  'Backend',
  'MERN Stack',
  'Website Development',
  'Custom Solutions',
];

const marqueeItems = [
  'Website Design',
  'MERN Stack',
  'Web Development',
  'API Integrations',
  'Database Architecture',
  'Performance Optimization',
];

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="pt-28 md:pt-36 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left Hero Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 z-10"
          >
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#ea580c]">
                MERN STACK DEVELOPER &amp; FULL STACK ENGINEER
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.08] text-[#1e130c] dark:text-white mb-6">
              I Build <br />
              <span className="text-[#ea580c] relative inline-block">
                Websites
                {/* Hand-drawn style decorative underline */}
                <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 100 8" fill="none">
                  <path d="M1 5.5C25 1.5 75 1.5 99 5.5" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>{' '}
              <br />
              That Perform.
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-[#6b5c52] dark:text-[#a8988d] max-w-lg leading-relaxed mb-8">
              Clean code, modern design, and scalable full-stack solutions that help businesses grow, stand out, and make an impact.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                onClick={() => scrollTo('projects')}
                className="btn-dark text-xs sm:text-sm uppercase tracking-wider font-bold py-3.5 px-7"
              >
                <span>Portfolio</span>
                <ArrowUpRight size={16} />
              </button>

              <a
                href={personalInfo.resumeUrl}
                download
                className="inline-flex items-center gap-3 px-5 py-3 rounded-full text-xs sm:text-sm font-bold text-[#1e130c] dark:text-white hover:text-[#ea580c] transition-colors group"
              >
                <div className="w-10 h-10 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center group-hover:border-[#ea580c] group-hover:bg-[#ea580c]/10 transition-colors">
                  <Play size={14} className="ml-0.5 fill-current" />
                </div>
                <span>Download Resume</span>
              </a>
            </div>

            {/* Trust Reviews Pill */}
            <div className="flex items-center gap-4 pt-4 border-t border-black/10 dark:border-white/10 w-fit">
              <div className="flex -space-x-2">
                <span className="w-9 h-9 rounded-full bg-[#ea580c] text-white flex items-center justify-center text-xs font-bold ring-2 ring-white dark:ring-black">KV</span>
                <span className="w-9 h-9 rounded-full bg-[#1e130c] text-white flex items-center justify-center text-xs font-bold ring-2 ring-white dark:ring-black">JS</span>
                <span className="w-9 h-9 rounded-full bg-[#fb923c] text-white flex items-center justify-center text-xs font-bold ring-2 ring-white dark:ring-black">⚛</span>
              </div>
              <div>
                <div className="flex items-center gap-1 text-[#ea580c]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className="fill-current" />
                  ))}
                  <span className="text-xs font-bold text-[#1e130c] dark:text-white ml-1">4.9 of 5</span>
                </div>
                <p className="text-[11px] text-[#6b5c52] dark:text-[#a8988d]">Verified Production Deliverables &amp; Code Quality</p>
              </div>
            </div>
          </motion.div>

          {/* Right Hero Column: Portrait & Creative Badge Elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative flex flex-col items-center justify-center"
          >
            {/* Hand-drawn annotation badge */}
            <div className="absolute -top-4 left-6 hidden sm:block z-20 text-xs font-serif italic text-[#1e130c] dark:text-white">
              <div className="font-sans font-bold not-italic text-sm leading-tight text-[#ea580c]">
                Design.<br />Develop.<br />Deliver.
              </div>
              <svg className="w-8 h-8 text-[#ea580c] mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M4 4c8 10 12 12 16 16m-6 0h6v-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            {/* Circular Stamp / Starburst Badge */}
            <div className="absolute -top-6 right-2 sm:right-6 w-20 h-20 rounded-full bg-[#1e130c] text-white dark:bg-white dark:text-[#1e130c] p-2 flex items-center justify-center text-center z-20 shadow-xl border-2 border-dashed border-[#ea580c]">
              <div className="text-[9px] font-black uppercase tracking-widest leading-tight">
                ★ CREATIVE <br /> DEVELOPER ★
              </div>
            </div>

            {/* Main Image in Warm Organic Arch */}
            <div className="relative w-full max-w-md">
              {/* Warm organic backdrop shape */}
              <div className="absolute inset-0 bg-[#ea580c]/15 dark:bg-[#ea580c]/20 rounded-t-[140px] rounded-b-[40px] transform -rotate-1 scale-105" />
              <div className="relative rounded-t-[140px] rounded-b-[40px] overflow-hidden border-4 border-[#1e130c] dark:border-white/20 bg-[#fceee0] dark:bg-[#20140c] shadow-2xl aspect-[4/5]">
                <img
                  src={personalInfo.profilePhoto}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Floating Testimonial Quote Bubble */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute -right-4 top-1/2 transform -translate-y-1/2 hidden md:block bg-white dark:bg-[#1e130c] p-4 rounded-2xl shadow-xl border border-black/10 dark:border-white/10 max-w-[170px] z-20"
              >
                <span className="text-3xl text-[#ea580c] font-serif leading-none">“</span>
                <p className="text-[11px] font-bold text-[#1e130c] dark:text-white leading-snug">
                  Highly Professional Web Developer with Great Problem Solving!
                </p>
              </motion.div>

              {/* Floating Skill Badges Cluster */}
              <div className="absolute -bottom-4 right-2 sm:right-4 flex flex-wrap gap-1.5 max-w-[280px] z-20 justify-end">
                {skillsPills.map((pill, i) => (
                  <span
                    key={pill}
                    className={`px-3 py-1 rounded-full text-xs font-bold shadow-md ${
                      i === 1 || i === 4
                        ? 'bg-[#ea580c] text-white'
                        : 'bg-white dark:bg-[#1e130c] text-[#1e130c] dark:text-white border border-black/10 dark:border-white/10'
                    }`}
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Marquee Ticker Bar (Website Design ✦ Dashboard ✦ Web Development) */}
      <div className="mt-16 bg-[#1e130c] text-white py-4 overflow-hidden border-y border-[#2a1a11]">
        <div className="flex items-center gap-8 whitespace-nowrap animate-marquee">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <div key={i} className="flex items-center gap-8 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#fbf7f2]/90">
              <span>{item}</span>
              <span className="text-[#ea580c] text-base">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
