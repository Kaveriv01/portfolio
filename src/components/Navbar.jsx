// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import personalInfo from '../data/personalInfo';

const links = [
  { name: 'Home', id: 'home' },
  { name: 'Services', id: 'services' },
  { name: 'About Me', id: 'about' },
  { name: 'Featured Work', id: 'projects' },
  { name: 'Websites', id: 'commercial-websites' },
  { name: 'Experience', id: 'experience' },
  { name: 'Contact', id: 'contact' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('Home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      links.forEach(l => {
        const sec = document.getElementById(l.id);
        if (sec) {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) setActive(l.name);
        }
      });
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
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
            ? 'bg-[#140d08]/90 backdrop-blur-md py-3 shadow-md border-b border-[#2a1a11]'
            : 'bg-[#f7f3ec]/90 backdrop-blur-md py-3 shadow-sm border-b border-[#e5ded4]'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand / Logo */}
        <div
          onClick={() => scrollTo('home')}
          className="text-2xl font-black tracking-tight cursor-pointer flex items-center gap-1 select-none"
        >
          <span>Kaveri</span>
          <span className="w-2 h-2 rounded-full bg-[#ea580c] inline-block mb-1"></span>
        </div>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-7 text-xs font-semibold uppercase tracking-wider">
          {links.map(l => (
            <li key={l.name}>
              <button
                onClick={() => scrollTo(l.id)}
                className={`transition-colors relative py-1 ${
                  active === l.name
                    ? 'text-[#ea580c] font-bold'
                    : 'text-[#6b5c52] dark:text-[#a8988d] hover:text-[#1e130c] dark:hover:text-white'
                }`}
              >
                {l.name}
                {active === l.name && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#ea580c] rounded-full" />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Action Button & Theme Toggle */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2.5 rounded-full border border-black/10 dark:border-white/10 hover:border-[#ea580c] transition-colors"
          >
            {theme === 'dark' ? <Sun size={17} className="text-[#fb923c]" /> : <Moon size={17} className="text-[#1e130c]" />}
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="px-5 py-2.5 rounded-full text-xs font-bold tracking-wide uppercase transition-all duration-300 flex items-center gap-2 border border-[#1e130c] dark:border-white hover:bg-[#1e130c] hover:text-white dark:hover:bg-white dark:hover:text-[#1e130c]"
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={14} />
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2 rounded-full border border-black/10 dark:border-white/10"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 text-[#1e130c] dark:text-white"
            aria-label="Open Navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden px-6 py-6 border-b border-black/10 dark:border-white/10 bg-[#f7f3ec] dark:bg-[#140d08]">
          <ul className="flex flex-col gap-3 font-semibold text-sm">
            {links.map(l => (
              <li key={l.name}>
                <button
                  onClick={() => scrollTo(l.id)}
                  className={`w-full text-left py-2 ${
                    active === l.name ? 'text-[#ea580c] font-bold' : 'text-[#6b5c52] dark:text-[#a8988d]'
                  }`}
                >
                  {l.name}
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={() => scrollTo('contact')}
            className="btn-accent w-full mt-4 text-xs tracking-wider uppercase font-bold"
          >
            Let's Talk
          </button>
        </div>
      )}
    </header>
  );
}
