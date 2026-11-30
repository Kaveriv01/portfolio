// src/components/CommercialWebsites.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiExternalLink,
  FiGlobe,
  FiLayers,
  FiCheckCircle,
  FiX,
  FiCode,
  FiBriefcase,
  FiMonitor,
  FiSmartphone,
  FiShield,
  FiArrowUpRight,
  FiShoppingBag,
  FiHome,
  FiMusic,
  FiTruck,
} from 'react-icons/fi';
import {
  IoSparklesOutline,
  IoDiamondOutline,
  IoNewspaperOutline,
  IoNutritionOutline,
  IoFastFoodOutline,
  IoBusinessOutline,
  IoLockClosedOutline,
  IoAirplaneOutline,
} from 'react-icons/io5';
import { FaGraduationCap } from 'react-icons/fa';
import websites from '../data/websites';

// Helper component to render authentic React Icons per domain
function WebsiteReactIcon({ type, className = 'w-6 h-6' }) {
  switch (type) {
    case 'shopping-bag':
      return <FiShoppingBag className={className} />;
    case 'utensils':
      return <IoFastFoodOutline className={className} />;
    case 'leaf':
      return <IoNutritionOutline className={className} />;
    case 'home':
      return <FiHome className={className} />;
    case 'gem':
      return <IoDiamondOutline className={className} />;
    case 'newspaper':
      return <IoNewspaperOutline className={className} />;
    case 'factory':
      return <IoBusinessOutline className={className} />;
    case 'shield':
      return <IoLockClosedOutline className={className} />;
    case 'music':
      return <FiMusic className={className} />;
    case 'plane':
      return <IoAirplaneOutline className={className} />;
    default:
      return <FiGlobe className={className} />;
  }
}

export default function CommercialWebsites() {
  const [selectedSite, setSelectedSite] = useState(null);

  return (
    <section id="commercial-websites" className="py-24 max-w-7xl mx-auto px-6">
      {/* 1. MAIN SECTION TITLE & HERO BANNER */}
      <div className="relative mb-20">
        {/* Decorative background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-72 bg-gradient-to-r from-[#ea580c]/10 via-[#f97316]/15 to-[#ea580c]/10 blur-3xl pointer-events-none rounded-full" />

        {/* Header Content */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest text-[#ea580c] bg-[#ea580c]/10 border border-[#ea580c]/25 mb-4 shadow-sm">
            <IoSparklesOutline size={14} />
            <span>REAL-WORLD PROJECTS &amp; COMMERCIAL WEBSITES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#1e130c] dark:text-white leading-[1.1] mb-5">
            Building Digital Experiences <br />
            <span className="text-[#ea580c] relative inline-block">
              for Real Businesses.
              <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 100 8" fill="none">
                <path d="M1 5.5C25 1.5 75 1.5 99 5.5" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#6b5c52] dark:text-[#a8988d] leading-relaxed">
            From e-commerce platforms and premium brand websites to enterprise portals, explore live commercial digital experiences built for businesses across different industries.
          </p>

          {/* Quick Metrics Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mt-8">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#1f150f] border border-black/10 dark:border-white/10 shadow-sm text-xs font-bold text-[#1e130c] dark:text-white">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>10 Live Website Deployments</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#1f150f] border border-black/10 dark:border-white/10 shadow-sm text-xs font-bold text-[#1e130c] dark:text-white">
              <FiBriefcase size={14} className="text-[#ea580c]" />
              <span>Multiple Business Domains</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#1f150f] border border-black/10 dark:border-white/10 shadow-sm text-xs font-bold text-[#1e130c] dark:text-white">
              <FiShield size={14} className="text-[#ea580c]" />
              <span>Real-World Development Experience</span>
            </div>
          </div>
        </motion.div>

        {/* Visual Banner Composition with Overlapping Browser & Mobile Mockups */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden p-6 sm:p-10 bg-gradient-to-b from-white/80 via-white to-[#f7f3ec] dark:from-[#1a110a] dark:via-[#1f150f] dark:to-[#140d08] border border-black/10 dark:border-white/10 shadow-2xl"
        >
          {/* Subtle Grid Accent */}
          <div className="absolute inset-0 bg-[radial-gradient(#ea580c12_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

          {/* Overlapping Mockup Cards Collage */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            {/* Primary Browser Mockup 1 (E-commerce / Retail) */}
            <div className="md:col-span-7 rounded-2xl overflow-hidden bg-[#1e130c] text-white shadow-2xl border border-black/20 dark:border-white/15 transform md:-rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="bg-[#140d08] px-4 py-2.5 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div className="text-[11px] font-mono text-[#a8988d] bg-white/5 px-3 py-0.5 rounded-full border border-white/5 truncate max-w-[200px]">
                  https://www.connectsuidhaga.com
                </div>
                <FiMonitor size={14} className="text-[#ea580c]" />
              </div>
              <div className="h-44 sm:h-56 bg-gradient-to-br from-amber-900/40 via-[#1e130c] to-orange-950/40 p-6 flex flex-col justify-between relative">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase font-extrabold tracking-widest text-[#ea580c] px-3 py-1 rounded-full bg-[#ea580c]/15 border border-[#ea580c]/25">
                    Handicrafts Marketplace
                  </span>
                  <span className="text-[11px] text-emerald-400 font-bold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> Live Deployment
                  </span>
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">Connect Sui Dhaga</h3>
                  <p className="text-xs text-[#d1c4b9] mt-1 max-w-md">
                    Global artisan marketplace connecting rural handicraft creators with sustainable shoppers worldwide.
                  </p>
                </div>
              </div>
            </div>

            {/* Overlapping Secondary Browser Mockup (Food / D2C) */}
            <div className="md:col-span-5 space-y-4">
              <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#251710] shadow-xl border border-black/10 dark:border-white/10 p-4 transform md:rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center justify-between mb-2 pb-2 border-b border-black/5 dark:border-white/5">
                  <span className="text-[10px] font-mono text-[#ea580c] font-bold">anveshan.farm</span>
                  <span className="text-[10px] uppercase font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full">D2C Brand</span>
                </div>
                <h4 className="font-bold text-sm text-[#1e130c] dark:text-white">Anveshan Organic Marketplace</h4>
                <p className="text-[11px] text-[#6b5c52] dark:text-[#a8988d] mt-1 line-clamp-2">
                  Farm-fresh, cold-pressed food products marketplace empowering sustainable farmers.
                </p>
              </div>

              {/* Mobile Device Pill Mockup */}
              <div className="rounded-2xl overflow-hidden bg-[#1e130c] text-white p-4 shadow-xl border border-black/10 dark:border-white/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#ea580c]/20 text-[#ea580c] flex items-center justify-center shrink-0">
                    <FiSmartphone size={20} />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-white">Multi-Device Optimized</h5>
                    <p className="text-[11px] text-[#a8988d]">Responsive across Mobile, Tablet &amp; Desktop</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#ea580c] px-3 py-1 rounded-full bg-[#ea580c]/10">
                  100% Mobile Ready
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 2 & 3. COMMERCIAL WEBSITE SHOWCASE: Responsive 3-Column Project Gallery */}
      <div className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 pb-4 border-b border-black/10 dark:border-white/10">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#ea580c]">Commercial Deployments</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1e130c] dark:text-white mt-0.5">
              Explore Live Commercial Websites &amp; Client Projects
            </h3>
          </div>
          <span className="text-xs font-mono font-bold text-[#6b5c52] dark:text-[#a8988d] px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 w-fit">
            Showing All 10 Projects
          </span>
        </div>

        {/* 3-Column Responsive Grid (Desktop: 3, Tablet: 2, Mobile: 1) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {websites.map((site, index) => (
            <motion.div
              key={site.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              onClick={() => setSelectedSite(site)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-white dark:bg-[#1f150f] border border-black/10 dark:border-white/10 hover:border-[#ea580c] hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Card Top: Browser Window Header & React Icon Thumbnail */}
              <div>
                {/* Browser address header */}
                <div className="bg-[#140d08] text-white px-4 py-2 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500/70" />
                    <span className="w-2 h-2 rounded-full bg-amber-500/70" />
                    <span className="w-2 h-2 rounded-full bg-emerald-500/70" />
                  </div>
                  <span className="text-[10px] text-[#a8988d] font-mono truncate max-w-[170px]">
                    {site.domain}
                  </span>
                  <FiGlobe size={11} className="text-[#ea580c]" />
                </div>

                {/* Website Visual Banner with Authentic React Icon */}
                <div
                  className={`h-40 bg-gradient-to-br ${site.gradient} flex flex-col items-center justify-center p-6 relative overflow-hidden border-b border-black/5 dark:border-white/5`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:12px_12px]" />

                  {/* Brand React Icon Emblem */}
                  <div className="w-16 h-16 rounded-2xl bg-[#1e130c]/90 dark:bg-black/75 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#ea580c] shadow-xl group-hover:scale-110 group-hover:border-[#ea580c] transition-all duration-300">
                    <WebsiteReactIcon type={site.iconType} className="w-7 h-7 text-[#ea580c]" />
                  </div>

                  <span className="absolute bottom-2.5 text-[10px] font-mono text-[#6b5c52] dark:text-[#a8988d] bg-black/50 px-2.5 py-0.5 rounded-full backdrop-blur-sm border border-white/5">
                    {site.domain}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#ea580c]/12 text-[#c2410c] dark:text-[#fb923c] border border-[#ea580c]/25">
                      {site.category}
                    </span>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live
                    </span>
                  </div>

                  <h4 className="text-base font-extrabold text-[#1e130c] dark:text-white group-hover:text-[#ea580c] transition-colors mb-2">
                    {site.name}
                  </h4>

                  <p className="text-xs text-[#6b5c52] dark:text-[#a8988d] leading-relaxed line-clamp-2">
                    {site.description}
                  </p>
                </div>
              </div>

              {/* Card Bottom / Action Bar */}
              <div className="px-5 pb-5 pt-3 border-t border-black/5 dark:border-white/5 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSite(site);
                  }}
                  className="text-xs font-bold text-[#6b5c52] dark:text-[#a8988d] hover:text-[#ea580c] transition-colors flex items-center gap-1"
                >
                  <span>View Details</span>
                </button>

                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="btn-accent text-[11px] py-2 px-3.5 rounded-full font-bold flex items-center gap-1.5 shadow-sm group/btn"
                >
                  <span>Visit Live</span>
                  <FiArrowUpRight size={13} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 4. PROJECT DETAILS MODAL */}
      <AnimatePresence>
        {selectedSite && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSite(null)}
          >
            <motion.div
              className="bg-[#f7f3ec] dark:bg-[#1a110a] text-[#1e130c] dark:text-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-black/10 dark:border-white/10 shadow-2xl relative"
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Sticky Modal Top Bar */}
              <div className="sticky top-0 bg-[#f7f3ec]/95 dark:bg-[#1a110a]/95 backdrop-blur-md px-6 py-4 border-b border-black/10 dark:border-white/10 flex items-center justify-between z-10">
                <div>
                  <span className="text-[10px] uppercase font-extrabold text-[#ea580c] tracking-wider">
                    Commercial Project Case Study
                  </span>
                  <h3 className="text-lg md:text-xl font-black truncate max-w-md">{selectedSite.name}</h3>
                </div>
                <button
                  onClick={() => setSelectedSite(null)}
                  className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                  aria-label="Close"
                >
                  <FiX size={20} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 md:p-8 space-y-6">
                {/* Large Preview Banner with React Icon */}
                <div
                  className={`rounded-2xl h-44 bg-gradient-to-br ${selectedSite.gradient} flex flex-col items-center justify-center p-6 border border-black/10 dark:border-white/10 relative overflow-hidden`}
                >
                  <div className="w-16 h-16 rounded-2xl bg-[#1e130c] text-[#ea580c] flex items-center justify-center shadow-xl mb-2">
                    <WebsiteReactIcon type={selectedSite.iconType} className="w-8 h-8 text-[#ea580c]" />
                  </div>
                  <h4 className="font-extrabold text-base text-white">{selectedSite.name}</h4>
                  <span className="text-xs font-mono text-[#a8988d]">{selectedSite.domain}</span>
                </div>

                {/* Project Overview */}
                <div>
                  <h5 className="text-xs font-extrabold uppercase tracking-wider text-[#ea580c] mb-2">
                    Project Overview
                  </h5>
                  <p className="text-xs sm:text-sm text-[#6b5c52] dark:text-[#d1c4b9] leading-relaxed bg-white dark:bg-[#251710] p-4 rounded-2xl border border-black/5 dark:border-white/5">
                    {selectedSite.overview || selectedSite.description}
                  </p>
                </div>

                {/* Key Website Features */}
                <div>
                  <h5 className="text-xs font-extrabold uppercase tracking-wider text-[#1e130c] dark:text-white mb-3 flex items-center gap-2">
                    <FiLayers size={14} className="text-[#ea580c]" /> Key Website Capabilities
                  </h5>
                  <div className="space-y-2">
                    {selectedSite.features.map((feature, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-white dark:bg-[#251710] border border-black/5 dark:border-white/5 flex items-start gap-2.5 text-xs text-[#6b5c52] dark:text-[#d1c4b9]"
                      >
                        <FiCheckCircle size={15} className="text-[#ea580c] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* My Role & Development Work */}
                <div>
                  <h5 className="text-xs font-extrabold uppercase tracking-wider text-[#1e130c] dark:text-white mb-2 flex items-center gap-2">
                    <FiCode size={14} className="text-[#ea580c]" /> My Role &amp; Development Work
                  </h5>
                  <p className="text-xs text-[#6b5c52] dark:text-[#d1c4b9] leading-relaxed bg-white dark:bg-[#251710] p-4 rounded-2xl border border-black/5 dark:border-white/5">
                    {selectedSite.contribution}
                  </p>
                </div>

                {/* Technologies Verified */}
                <div>
                  <h5 className="text-xs font-extrabold uppercase tracking-wider text-[#6b5c52] dark:text-[#a8988d] mb-2">
                    Verified Technologies
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedSite.technologies.map((tech) => (
                      <span key={tech} className="badge-warm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Bar */}
                <div className="pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between">
                  <span className="text-xs text-[#6b5c52] dark:text-[#a8988d] font-mono">
                    Industry: {selectedSite.category}
                  </span>
                  <a
                    href={selectedSite.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent text-xs py-2.5 px-6 font-bold flex items-center gap-2"
                  >
                    <span>Visit Live Website</span>
                    <FiExternalLink size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
