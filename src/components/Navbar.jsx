// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiArrowUpRight, FiSun, FiMoon } from 'react-icons/fi';
import MagneticButton from './MagneticButton';

const links = [
  { name: 'Home', id: 'home' },
  { name: 'Projects', id: 'projects' },
  { name: 'Services', id: 'services' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Timeline', id: 'experience' },
  { name: 'Contact', id: 'contact' },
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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? theme === 'dark'
            ? 'bg-[#09090F]/85 backdrop-blur-xl py-3 border-b border-[#8B5CF6]/20 shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
            : 'bg-[#F6F6FB]/90 backdrop-blur-xl py-3 border-b border-black/10 shadow-sm'
          : 'bg-transparent py-4'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between" aria-label="Main navigation">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('home');
          }}
          className="font-display text-xl sm:text-2xl font-bold tracking-tight flex items-center gap-1.5 text-[#F4F4F8] light:text-[#0F0F1A]"
        >
          <span>Kaveri Valve</span>
          <span
            className="w-2 h-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#2563EB] inline-block mt-1 shadow-[0_0_10px_#8B5CF6]"
            aria-hidden="true"
          />
        </a>

        <ul className="hidden lg:flex items-center gap-1 bg-[#11111C]/85 light:bg-white/90 p-1.5 rounded-full border border-white/10 light:border-black/10 backdrop-blur-md">
          {links.map((l) => {
            const isActive = active === l.name;
            return (
              <li key={l.name} className="relative">
                <button
                  type="button"
                  onClick={() => scrollTo(l.id)}
                  className={`relative z-10 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-[#A1A1B5] light:text-[#52526B] hover:text-white light:hover:text-[#0F0F1A]'
                  }`}
                >
                  {l.name}
                </button>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#2563EB] shadow-[0_0_16px_rgba(139,92,246,0.5)] z-0"
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="p-2.5 rounded-full border border-white/15 light:border-black/15 bg-[#11111C] light:bg-white hover:border-[#8B5CF6] transition-colors"
          >
            {theme === 'dark' ? (
              <FiSun size={16} className="text-[#C4B5FD]" />
            ) : (
              <FiMoon size={16} className="text-[#0F0F1A]" />
            )}
          </button>

          <MagneticButton
            type="button"
            onClick={() => scrollTo('contact')}
            className="btn-accent px-5 py-2.5 text-xs"
          >
            <span>Let's Build</span>
            <FiArrowUpRight size={14} />
          </MagneticButton>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="p-2.5 rounded-full border border-white/15 light:border-black/15 bg-[#11111C] light:bg-white"
          >
            {theme === 'dark' ? <FiSun size={16} className="text-[#C4B5FD]" /> : <FiMoon size={16} className="text-[#0F0F1A]" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="p-2.5 rounded-full border border-white/15 light:border-black/15 text-[#F4F4F8] light:text-[#0F0F1A]"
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
            className="lg:hidden overflow-hidden border-b border-white/10 light:border-black/10 bg-[#09090F]/95 light:bg-[#F6F6FB]/95 backdrop-blur-xl px-5 py-4"
          >
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.name}>
                  <button
                    type="button"
                    onClick={() => scrollTo(l.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                      active === l.name
                        ? 'bg-gradient-to-r from-[#8B5CF6] to-[#2563EB] text-white font-semibold'
                        : 'text-[#A1A1B5] light:text-[#52526B] hover:bg-white/5 light:hover:bg-black/5'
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
              className="btn-accent w-full mt-3 text-xs uppercase tracking-wider"
            >
              <span>Let's Build Together</span>
              <FiArrowUpRight size={15} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
