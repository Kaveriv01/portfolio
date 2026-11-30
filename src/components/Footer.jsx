// src/components/Footer.jsx
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import personalInfo from '../data/personalInfo';

const links = ['Home','About','Skills','Projects','Websites','Experience','Education','Contact'];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-white/5 py-12 px-6 bg-black/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <p className="text-xl font-bold gradient-text mb-2">Kaveri<span className="text-purple-400">.</span>dev</p>
            <p className="text-gray-500 text-sm">MERN Stack Developer</p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Quick Links</h4>
            <div className="grid grid-cols-2 gap-1">
              {links.map(l => (
                <button
                  key={l}
                  onClick={() => document.getElementById(l.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-500 text-sm hover:text-purple-400 transition-colors text-left"
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Connect</h4>
            <div className="flex gap-3">
              <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub"
                className="p-2.5 rounded-xl glass text-gray-400 hover:text-purple-400 transition-colors">
                <Github size={18} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
                className="p-2.5 rounded-xl glass text-gray-400 hover:text-cyan-400 transition-colors">
                <Linkedin size={18} />
              </a>
              <a href={`mailto:${personalInfo.email}`} aria-label="Email"
                className="p-2.5 rounded-xl glass text-gray-400 hover:text-blue-400 transition-colors">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-white/5">
          <p className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} Kaveri Balasaheb Valve. All rights reserved.
          </p>
          <button
            onClick={scrollTop}
            className="p-2 rounded-xl glass text-gray-400 hover:text-purple-400 transition-all hover:-translate-y-1"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
