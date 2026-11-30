// src/components/Footer.jsx
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import personalInfo from '../data/personalInfo';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#120a05] text-[#a8988d] py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <div className="text-xl font-black text-white flex items-center gap-1">
            <span>Kaveri</span>
            <span className="w-2 h-2 rounded-full bg-[#ea580c] inline-block mb-1"></span>
          </div>
          <p className="text-xs text-[#a8988d] mt-1">
            MERN Stack &amp; Full Stack Developer • &copy; {new Date().getFullYear()} Kaveri Balasaheb Valve.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-full bg-white/5 text-[#d1c4b9] hover:text-[#ea580c] hover:bg-white/10 transition-colors"
          >
            <Github size={17} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-full bg-white/5 text-[#d1c4b9] hover:text-[#ea580c] hover:bg-white/10 transition-colors"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email"
            className="p-2.5 rounded-full bg-white/5 text-[#d1c4b9] hover:text-[#ea580c] hover:bg-white/10 transition-colors"
          >
            <Mail size={17} />
          </a>
          <button
            onClick={scrollTop}
            aria-label="Back to top"
            className="p-2.5 rounded-full bg-[#ea580c] text-white hover:bg-[#c2410c] transition-colors ml-2"
          >
            <ArrowUp size={17} />
          </button>
        </div>
      </div>
    </footer>
  );
}
