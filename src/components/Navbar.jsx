// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import MagneticButton from './MagneticButton';

const links = [
  { name: 'Home', id: 'home' },
  { name: 'Projects', id: 'projects' },
  { name: 'Services', id: 'services' },
  { name: 'About', id: 'about' },
  { name: 'Toolkit', id: 'skills' },
  { name: 'Experience', id: 'experience' },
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
            ? 'bg-[#180E0A]/90 backdrop-blur-md py-3 border-b border-[#F5F0E8]/10 shadow-editorial-dark'
            : 'bg-[#F5F0E8]/92 backdrop-blur-md py-3 border-b border-[#21140E]/10 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-6 flex items-center justify-between" aria-label="Main navigation">
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('home');
          }}
          className="font-display text-xl sm:text-2xl font-bold tracking-tight flex items-center gap-1.5 text-[#21140E] dark:text-[#F5F0E8]"
        >
          <span>Kaveri Valve</span>
          <span className="w-2 h-2 rounded-full bg-[#F05A16] inline-block mt-1" aria-hidden="true" />
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1 bg-[#E8DED1]/75 dark:bg-[#21140E]/85 p-1.5 rounded-full border border-[#21140E]/10 dark:border-[#F5F0E8]/10">
          {links.map((l) => {
            const isActive = active === l.name;
            return (
              <li key={l.name} className="relative">
                <button
                  type="button"
                  onClick={() => scrollTo(l.id)}
                  className={`relative z-10 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-[#5E4E45] dark:text-[#C2B5AC] hover:text-[#21140E] dark:hover:text-[#F5F0E8]'
                  }`}
                >
                  {l.name}
                </button>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#21140E] dark:bg-[#F05A16] z-0"
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="p-2.5 rounded-full border border-[#21140E]/15 dark:border-[#F5F0E8]/15 bg-white/60 dark:bg-[#21140E] hover:border-[#F05A16] transition-colors"
          >
            {theme === 'dark' ? (
              <Sun size={16} className="text-[#F05A16]" />
            ) : (
              <Moon size={16} className="text-[#21140E]" />
            )}
          </button>

          <MagneticButton
            type="button"
            onClick={() => scrollTo('contact')}
            className="px-5 py-2.5 rounded-full text-xs font-bold tracking-wide bg-[#F05A16] text-white hover:bg-[#D94B0B] transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <span>Let's Build</span>
            <ArrowUpRight size={14} />
          </MagneticButton>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="p-2.5 rounded-full border border-[#21140E]/15 dark:border-[#F5F0E8]/15 bg-white/70 dark:bg-[#21140E]"
          >
            {theme === 'dark' ? <Sun size={16} className="text-[#F05A16]" /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="p-2.5 rounded-full border border-[#21140E]/15 dark:border-[#F5F0E8]/15 text-[#21140E] dark:text-[#F5F0E8]"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-b border-[#21140E]/10 dark:border-[#F5F0E8]/10 bg-[#F5F0E8] dark:bg-[#180E0A] px-6 py-5"
          >
            <ul className="flex flex-col gap-1.5">
              {links.map((l) => (
                <li key={l.name}>
                  <button
                    type="button"
                    onClick={() => scrollTo(l.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      active === l.name
                        ? 'bg-[#21140E] text-white dark:bg-[#F05A16]'
                        : 'text-[#5E4E45] dark:text-[#C2B5AC] hover:bg-[#E8DED1] dark:hover:bg-[#21140E]'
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
              className="btn-accent w-full mt-4 text-xs uppercase tracking-wider"
            >
              <span>Let's Build Together</span>
              <ArrowUpRight size={15} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
