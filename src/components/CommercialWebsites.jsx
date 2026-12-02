// src/components/CommercialWebsites.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiExternalLink,
  FiGlobe,
  FiLayers,
  FiCheckCircle,
  FiX,
  FiCode,
  FiArrowUpRight,
  FiShoppingBag,
  FiHome,
  FiMusic,
  FiChevronLeft,
  FiChevronRight,
  FiShield,
  FiCoffee,
  FiBookOpen,
  FiBriefcase,
  FiCompass,
  FiChevronDown,
  FiChevronUp,
} from 'react-icons/fi';
import { FaGem, FaSeedling } from 'react-icons/fa';
import websites from '../data/websites';

function WebsiteReactIcon({ type, className = 'w-5 h-5' }) {
  switch (type) {
    case 'shopping-bag':
      return <FiShoppingBag className={className} />;
    case 'utensils':
      return <FiCoffee className={className} />;
    case 'leaf':
      return <FaSeedling className={className} />;
    case 'home':
      return <FiHome className={className} />;
    case 'gem':
      return <FaGem className={className} />;
    case 'newspaper':
      return <FiBookOpen className={className} />;
    case 'factory':
      return <FiBriefcase className={className} />;
    case 'shield':
      return <FiShield className={className} />;
    case 'music':
      return <FiMusic className={className} />;
    case 'plane':
      return <FiCompass className={className} />;
    default:
      return <FiGlobe className={className} />;
  }
}

export default function CommercialWebsites() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [showAllMobile, setShowAllMobile] = useState(false);
  const selectedSite = selectedIndex !== null ? websites[selectedIndex] : null;

  useEffect(() => {
    const onKey = (e) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') setSelectedIndex((prev) => (prev + 1) % websites.length);
      if (e.key === 'ArrowLeft') setSelectedIndex((prev) => (prev - 1 + websites.length) % websites.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIndex]);

  return (
    <section
      id="commercial-websites"
      className="py-10 sm:py-16 bg-[#E8DED1]/60 dark:bg-[#21140E]/45 border-y border-[#21140E]/10 dark:border-[#F5F0E8]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-8 gap-3">
          <div>
            <div className="inline-flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#F05A16]" />
              <span className="text-[11px] sm:text-xs font-mono uppercase font-bold tracking-[0.16em] text-[#5E4E45] dark:text-[#C2B5AC]">
                Commercial Websites
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl md:text-[2.75rem] font-bold tracking-tight text-[#21140E] dark:text-[#F5F0E8]">
              Live Client <span className="text-[#F05A16]">Deployments.</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#5E4E45] dark:text-[#C2B5AC] max-w-2xl mt-1.5 leading-relaxed">
              Production websites and storefronts across D2C food, retail, jewellery, manufacturing, education, and travel.
            </p>
          </div>

          <span className="text-[11px] sm:text-xs font-mono font-bold px-3.5 py-1.5 rounded-full bg-white dark:bg-[#21140E] text-[#21140E] dark:text-[#F5F0E8] border border-[#21140E]/12 dark:border-[#F5F0E8]/15 w-fit">
            {websites.length} Live Websites
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {websites.map((site, index) => {
            const hiddenOnMobile = !showAllMobile && index >= 4;
            return (
              <motion.article
                key={site.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: Math.min(index * 0.03, 0.18), duration: 0.35 }}
                onClick={() => setSelectedIndex(index)}
                className={`${
                  hiddenOnMobile ? 'hidden md:flex' : 'flex'
                } group cursor-pointer rounded-2xl overflow-hidden bg-white dark:bg-[#281912] border border-[#21140E]/10 dark:border-[#F5F0E8]/12 hover:border-[#F05A16] hover:shadow-editorial transition-all duration-300 flex-col justify-between`}
              >
                <div>
                  <div className="bg-[#21140E] text-[#F5F0E8] px-4 py-2 border-b border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#F05A16]" />
                      <span className="w-2 h-2 rounded-full bg-white/25" />
                      <span className="w-2 h-2 rounded-full bg-white/25" />
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-mono text-[#C2B5AC] truncate max-w-[175px]">
                      {site.domain}
                    </span>
                    <FiGlobe size={12} className="text-[#F05A16]" />
                  </div>

                  <div className="px-4 py-3 flex items-center gap-3 border-b border-[#21140E]/8 dark:border-white/8 bg-[#F5F0E8]/55 dark:bg-[#21140E]/55">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#21140E] dark:bg-[#180E0A] text-[#F05A16] border border-[#21140E]/15 dark:border-[#F5F0E8]/15 flex items-center justify-center shrink-0">
                      <WebsiteReactIcon type={site.iconType} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#F05A16]">
                        {site.category}
                      </span>
                      <h3 className="font-display text-sm sm:text-base font-bold text-[#21140E] dark:text-[#F5F0E8] group-hover:text-[#F05A16] transition-colors truncate">
                        {site.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-4">
                    <p className="text-xs sm:text-sm text-[#5E4E45] dark:text-[#C2B5AC] leading-relaxed line-clamp-2 mb-2.5">
                      {site.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {site.technologies.slice(0, 3).map((t) => (
                        <span key={t} className="badge-warm text-[10px]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-4 py-2.5 sm:py-3 border-t border-[#21140E]/8 dark:border-white/8 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedIndex(index);
                    }}
                    className="text-xs font-bold text-[#5E4E45] dark:text-[#C2B5AC] hover:text-[#F05A16] transition-colors"
                  >
                    Case Study
                  </button>

                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold bg-[#F05A16] text-white hover:bg-[#D94B0B] transition-colors inline-flex items-center gap-1"
                  >
                    <span>Visit Live</span>
                    <FiArrowUpRight size={12} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Mobile Show All / Show Less Toggle */}
        <div className="mt-5 flex justify-center md:hidden">
          <button
            type="button"
            onClick={() => setShowAllMobile((v) => !v)}
            className="btn-outline-warm text-xs px-5 py-2.5 bg-white dark:bg-[#21140E]"
          >
            {showAllMobile ? (
              <>
                <span>Show Fewer Websites</span>
                <FiChevronUp size={15} />
              </>
            ) : (
              <>
                <span>View All {websites.length} Websites ({websites.length - 4} more)</span>
                <FiChevronDown size={15} />
              </>
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {selectedSite && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="site-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#21140E]/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              className="bg-[#F5F0E8] dark:bg-[#1E120D] text-[#21140E] dark:text-[#F5F0E8] rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#21140E]/15 dark:border-[#F5F0E8]/15 shadow-2xl relative"
              initial={{ scale: 0.96, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-[#F5F0E8]/95 dark:bg-[#1E120D]/95 backdrop-blur-md px-4 sm:px-6 py-3.5 border-b border-[#21140E]/10 dark:border-white/10 flex items-center justify-between gap-3 z-10">
                <div className="min-w-0">
                  <span className="text-[10px] font-mono uppercase font-bold text-[#F05A16] tracking-wider">
                    {selectedSite.category}
                  </span>
                  <h3 id="site-modal-title" className="font-display text-base sm:text-xl font-bold truncate">
                    {selectedSite.name}
                  </h3>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((selectedIndex - 1 + websites.length) % websites.length)}
                    className="p-2 rounded-full border border-[#21140E]/15 dark:border-white/15 hover:border-[#F05A16]"
                    aria-label="Previous website"
                  >
                    <FiChevronLeft size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((selectedIndex + 1) % websites.length)}
                    className="p-2 rounded-full border border-[#21140E]/15 dark:border-white/15 hover:border-[#F05A16]"
                    aria-label="Next website"
                  >
                    <FiChevronRight size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 ml-1"
                    aria-label="Close"
                  >
                    <FiX size={19} />
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-7 space-y-4 sm:space-y-5">
                <div className="rounded-2xl bg-[#21140E] text-[#F5F0E8] p-4 sm:p-5 flex items-center gap-3.5 border border-white/10">
                  <div className="w-11 h-11 rounded-xl bg-[#F05A16]/15 text-[#F05A16] border border-[#F05A16]/30 flex items-center justify-center shrink-0">
                    <WebsiteReactIcon type={selectedSite.iconType} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-display font-bold text-base sm:text-lg truncate">{selectedSite.name}</h4>
                    <span className="text-xs font-mono text-[#C2B5AC]">{selectedSite.domain}</span>
                  </div>
                </div>

                <div>
                  <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-[#F05A16] mb-1.5">
                    Project Overview
                  </h5>
                  <p className="text-xs sm:text-sm text-[#5E4E45] dark:text-[#C2B5AC] leading-relaxed bg-white dark:bg-[#281912] p-4 rounded-2xl border border-[#21140E]/8 dark:border-white/10">
                    {selectedSite.overview || selectedSite.description}
                  </p>
                </div>

                <div>
                  <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-[#21140E] dark:text-[#F5F0E8] mb-2 flex items-center gap-2">
                    <FiLayers size={14} className="text-[#F05A16]" /> Key Website Capabilities
                  </h5>
                  <div className="space-y-2">
                    {selectedSite.features.map((feature, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-white dark:bg-[#281912] border border-[#21140E]/8 dark:border-white/10 flex items-start gap-2.5 text-xs sm:text-sm"
                      >
                        <FiCheckCircle size={15} className="text-[#F05A16] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-[#21140E] dark:text-[#F5F0E8] mb-1.5 flex items-center gap-2">
                    <FiCode size={14} className="text-[#F05A16]" /> Role &amp; Development Work
                  </h5>
                  <p className="text-xs sm:text-sm text-[#5E4E45] dark:text-[#C2B5AC] leading-relaxed bg-white dark:bg-[#281912] p-4 rounded-2xl border border-[#21140E]/8 dark:border-white/10">
                    {selectedSite.contribution}
                  </p>
                </div>

                <div>
                  <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-[#5E4E45] dark:text-[#C2B5AC] mb-2">
                    Technologies Used
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedSite.technologies.map((tech) => (
                      <span key={tech} className="badge-warm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#21140E]/10 dark:border-white/10 flex items-center justify-between gap-3">
                  <span className="text-xs font-mono text-[#5E4E45] dark:text-[#C2B5AC]">
                    {selectedIndex + 1} / {websites.length}
                  </span>
                  <a
                    href={selectedSite.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent text-xs py-2.5 px-5"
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
