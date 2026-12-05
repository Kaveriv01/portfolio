// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiMenu,
  FiX,
  FiArrowRight,
  FiSun,
  FiMoon,
  FiMail,
  FiPhone,
  FiClock,
  FiGithub,
  FiLinkedin,
  FiMapPin,
} from 'react-icons/fi';
import personalInfo from '../data/personalInfo';
import MagneticButton from './MagneticButton';

const links = [
  { name: 'Home', id: 'home' },
  { name: 'Work', id: 'projects' },
  { name: 'Services', id: 'services' },
  { name: 'About', id: 'about' },
  { name: 'Toolkit', id: 'skills' },
  { name: 'Experience', id: 'experience' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('Home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 140;
      for (let i = links.length - 1; i >= 0; i--) {
        const el = document.getElementById(links[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActive(links[i].name);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Studio Utility Strip (Desktop) */}
      <div
        className={`hidden md:block transition-all duration-300 border-b ${
          scrolled ? 'h-0 overflow-hidden opacity-0 border-transparent' : 'py-2 opacity-100'
        } ${
          theme === 'dark'
            ? 'bg-[#07101C] text-[#A9B8CC] border-white/10'
            : 'bg-[#F8FAFE] text-[#55657B] border-[#0F2744]/8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <FiMapPin size={12} className="text-[#2563EB]" />
            Let's build something amazing together!
          </span>

          <div className="flex items-center gap-5">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#2563EB] transition-colors"
            >
              <FiMail size={12} className="text-[#2563EB]" />
              {personalInfo.email}
            </a>
            <a
              href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-[#2563EB] transition-colors"
            >
              <FiPhone size={12} className="text-[#2563EB]" />
              {personalInfo.phone}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <FiClock size={12} className="text-[#2563EB]" />
              {personalInfo.availability}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-[#2563EB] transition-colors"
            >
              <FiGithub size={13} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-[#2563EB] transition-colors"
            >
              <FiLinkedin size={13} />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? theme === 'dark'
              ? 'bg-[#0B1626]/92 backdrop-blur-md py-3 border-b border-white/10 shadow-lg'
              : 'bg-white/95 backdrop-blur-md py-3 border-b border-[#0F2744]/8 shadow-sm'
            : theme === 'dark'
            ? 'bg-[#0E1D33]/85 backdrop-blur-sm py-3.5 border-b border-white/5'
            : 'bg-white/90 backdrop-blur-sm py-3.5 border-b border-[#0F2744]/6'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between" aria-label="Main navigation">
          {/* Script + Studio Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('home');
            }}
            className="flex items-center gap-2 group"
          >
            <span className="font-script text-3xl sm:text-4xl font-bold text-[#0F2744] dark:text-white leading-none">
              Kaveri
            </span>
            <span className="flex items-center gap-1 mt-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FACC15] shadow-sm" />
              <span className="hidden sm:inline-block text-[9px] font-mono uppercase tracking-[0.2em] text-[#55657B] dark:text-[#A9B8CC] ml-0.5">
                Dev Studio
              </span>
            </span>
          </a>

          {/* Centered Links with Blue Underline */}
          <ul className="hidden lg:flex items-center gap-7">
            {links.map((l) => {
              const isActive = active === l.name;
              return (
                <li key={l.name} className="relative">
                  <button
                    type="button"
                    onClick={() => scrollTo(l.id)}
                    className={`relative py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#0F2744] dark:text-white font-semibold'
                        : 'text-[#55657B] dark:text-[#A9B8CC] hover:text-[#2563EB]'
                    }`}
                  >
                    {l.name}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#2563EB]"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right Action Pill + Theme Toggle */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="p-2.5 rounded-full border border-[#0F2744]/12 dark:border-white/15 bg-white dark:bg-[#13253E] hover:border-[#2563EB] transition-colors"
            >
              {theme === 'dark' ? (
                <FiSun size={16} className="text-[#FACC15]" />
              ) : (
                <FiMoon size={16} className="text-[#0F2744]" />
              )}
            </button>

            <MagneticButton
              type="button"
              onClick={() => scrollTo('contact')}
              className="btn-yellow px-5 py-2.5 text-xs sm:text-sm"
            >
              <span>Let's Connect</span>
              <FiArrowRight size={15} />
            </MagneticButton>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="p-2.5 rounded-full border border-[#0F2744]/12 dark:border-white/15 bg-white dark:bg-[#13253E]"
            >
              {theme === 'dark' ? <FiSun size={16} className="text-[#FACC15]" /> : <FiMoon size={16} />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="p-2.5 rounded-full border border-[#0F2744]/12 dark:border-white/15 text-[#0F2744] dark:text-white"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden border-t border-[#0F2744]/10 dark:border-white/10 bg-white dark:bg-[#0B1626] px-5 py-4"
            >
              <ul className="flex flex-col gap-1">
                {links.map((l) => (
                  <li key={l.name}>
                    <button
                      type="button"
                      onClick={() => scrollTo(l.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                        active === l.name
                          ? 'bg-[#EAF3FD] text-[#2563EB] dark:bg-[#13253E] dark:text-[#FACC15]'
                          : 'text-[#55657B] dark:text-[#A9B8CC] hover:bg-[#EAF3FD]/50'
                      }`}
                    >
                      {l.name}
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="btn-yellow w-full mt-3 text-xs"
              >
                <span>Let's Connect</span>
                <FiArrowRight size={15} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
