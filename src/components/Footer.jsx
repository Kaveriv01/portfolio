// src/components/Footer.jsx
import { FiMail, FiArrowUp, FiGithub, FiLinkedin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import personalInfo from '../data/personalInfo';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#09090F] light:bg-[#F6F6FB] text-[#A1A1B5] light:text-[#52526B] py-8 px-4 sm:px-6 border-t border-white/10 light:border-black/10 print:hidden">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <div className="font-display text-lg font-bold text-[#F4F4F8] light:text-[#0F0F1A] inline-flex items-center gap-1.5">
            <span>{personalInfo.name}</span>
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#2563EB] inline-block mt-1" />
          </div>
          <p className="text-xs mt-0.5 font-mono">
            {personalInfo.title} • &copy; {new Date().getFullYear()} {personalInfo.fullName}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-full bg-white/5 light:bg-black/5 text-[#C4B5FD] light:text-[#0F0F1A] hover:text-white hover:bg-[#8B5CF6]/20 transition-colors"
          >
            <FiGithub size={16} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-full bg-white/5 light:bg-black/5 text-[#C4B5FD] light:text-[#0F0F1A] hover:text-white hover:bg-[#8B5CF6]/20 transition-colors"
          >
            <FiLinkedin size={16} />
          </a>
          <a
            href={personalInfo.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="p-2.5 rounded-full bg-white/5 light:bg-black/5 text-[#C4B5FD] light:text-[#0F0F1A] hover:text-white hover:bg-[#8B5CF6]/20 transition-colors"
          >
            <FaWhatsapp size={16} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email"
            className="p-2.5 rounded-full bg-white/5 light:bg-black/5 text-[#C4B5FD] light:text-[#0F0F1A] hover:text-white hover:bg-[#8B5CF6]/20 transition-colors"
          >
            <FiMail size={16} />
          </a>
          <button
            type="button"
            onClick={scrollTop}
            aria-label="Back to top"
            className="p-2.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#2563EB] text-white hover:brightness-110 transition-all ml-2 shadow-glow"
          >
            <FiArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
