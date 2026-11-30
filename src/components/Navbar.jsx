// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { Menu, X, Download, Sun, Moon } from 'lucide-react';
import personalInfo from '../data/personalInfo';

const links = ['Home','About','Skills','Projects','Experience','Education','Contact'];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('Home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = links.map(l => document.getElementById(l.toLowerCase()));
      sections.forEach(sec => {
        if (sec) {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) setActive(sec.id.charAt(0).toUpperCase() + sec.id.slice(1));
        }
      });
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? theme === 'light'
          ? 'backdrop-blur-xl bg-white/80 border-b border-black/5 shadow-sm'
          : 'backdrop-blur-xl bg-black/70 border-b border-white/5'
        : 'bg-transparent'
    }`}>
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <span className="font-bold text-lg gradient-text cursor-pointer" onClick={() => scrollTo('home')}>
          Kaveri<span className="text-purple-400">.</span>dev
        </span>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <li key={l}>
              <button
                onClick={() => scrollTo(l)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  active === l
                    ? 'text-purple-600 bg-purple-500/10 font-semibold'
                    : theme === 'light'
                    ? 'text-gray-600 hover:text-gray-950'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {l}
              </button>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`p-2.5 rounded-xl transition-all duration-300 ${
              theme === 'light'
                ? 'bg-black/5 text-amber-500 hover:bg-black/10 shadow-sm border border-black/5'
                : 'bg-white/5 text-yellow-400 hover:bg-white/10 border border-white/10'
            }`}
          >
            {theme === 'dark' ? <Sun size={18} className="animate-pulse" /> : <Moon size={18} className="text-indigo-600" />}
          </button>
          <a href={personalInfo.resumeUrl} download className="btn-primary text-sm py-2 px-4 flex items-center gap-2">
            <Download size={16} /> Resume
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`md:hidden p-2 rounded-lg ${theme === 'light' ? 'text-gray-800' : 'text-gray-400'}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className={`md:hidden backdrop-blur-xl px-6 pb-6 border-t ${
          theme === 'light' ? 'bg-white/95 border-black/5 shadow-lg' : 'bg-black/95 border-white/5'
        }`}>
          <ul className="flex flex-col gap-1 mt-4">
            {links.map(l => (
              <li key={l}>
                <button
                  onClick={() => scrollTo(l)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    active === l
                      ? 'text-purple-600 bg-purple-500/10 font-semibold'
                      : theme === 'light'
                      ? 'text-gray-700'
                      : 'text-gray-400'
                  }`}
                >
                  {l}
                </button>
              </li>
            ))}
          </ul>
          <div className="flex gap-3 mt-4">
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-xl border flex items-center justify-center ${
                theme === 'light' ? 'bg-black/5 text-indigo-600 border-black/10' : 'bg-white/5 text-yellow-400 border-white/10'
              }`}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a href={personalInfo.resumeUrl} download className="btn-primary text-sm py-2 px-4 flex items-center gap-2 flex-1 justify-center">
              <Download size={16} /> Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
