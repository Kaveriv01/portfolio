// src/components/Footer.jsx
import { FiMail, FiArrowUp, FiGithub, FiLinkedin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import personalInfo from '../data/personalInfo';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#140B07] text-[#C2B5AC] py-8 px-5 sm:px-6 border-t border-white/10 print:hidden">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <div className="font-display text-lg font-bold text-[#F5F0E8] inline-flex items-center gap-1.5">
            <span>{personalInfo.name}</span>
            <span className="w-2 h-2 rounded-full bg-[#F05A16] inline-block mt-1" />
          </div>
          <p className="text-xs text-[#C2B5AC] mt-0.5">
            {personalInfo.title} • &copy; {new Date().getFullYear()} {personalInfo.fullName}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-full bg-white/5 text-[#F5F0E8] hover:text-[#F05A16] hover:bg-white/10 transition-colors"
          >
            <FiGithub size={16} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-full bg-white/5 text-[#F5F0E8] hover:text-[#F05A16] hover:bg-white/10 transition-colors"
          >
            <FiLinkedin size={16} />
          </a>
          <a
            href={personalInfo.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="p-2.5 rounded-full bg-white/5 text-[#F5F0E8] hover:text-[#F05A16] hover:bg-white/10 transition-colors"
          >
            <FaWhatsapp size={16} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email"
            className="p-2.5 rounded-full bg-white/5 text-[#F5F0E8] hover:text-[#F05A16] hover:bg-white/10 transition-colors"
          >
            <FiMail size={16} />
          </a>
          <button
            type="button"
            onClick={scrollTop}
            aria-label="Back to top"
            className="p-2.5 rounded-full bg-[#F05A16] text-white hover:bg-[#D94B0B] transition-colors ml-2"
          >
            <FiArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
