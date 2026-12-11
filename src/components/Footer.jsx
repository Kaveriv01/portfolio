// src/components/Footer.jsx
import { FiMail, FiArrowUp, FiGithub, FiLinkedin, FiPhone, FiMapPin, FiHeart } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import personalInfo from '../data/personalInfo';

const exploreLinks = [
  { label: 'Selected Work', id: 'projects' },
  { label: 'Services', id: 'services' },
  { label: 'Commercial Sites', id: 'commercial-websites' },
  { label: 'About Me', id: 'about' },
  { label: 'Toolkit', id: 'skills' },
  { label: 'Experience', id: 'experience' },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="bg-[#0C1E35] text-[#A9B8CC] pt-12 pb-8 px-4 sm:px-6 print:hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-script text-3xl font-bold text-white">{personalInfo.name}</span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#FACC15]" />
            </div>
            <p className="text-xs sm:text-sm text-[#A9B8CC] leading-relaxed max-w-xs">
              {personalInfo.positioning}
            </p>
            <div className="flex items-center gap-2 pt-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-[#FACC15] hover:text-[#0F2744] transition-colors flex items-center justify-center"
              >
                <FiGithub size={14} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-[#FACC15] hover:text-[#0F2744] transition-colors flex items-center justify-center"
              >
                <FiLinkedin size={14} />
              </a>
              <a
                href={personalInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-[#FACC15] hover:text-[#0F2744] transition-colors flex items-center justify-center"
              >
                <FaWhatsapp size={14} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email"
                className="w-8 h-8 rounded-full bg-white/10 text-white hover:bg-[#FACC15] hover:text-[#0F2744] transition-colors flex items-center justify-center"
              >
                <FiMail size={14} />
              </a>
            </div>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-white font-bold mb-3">
              Explore
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {exploreLinks.map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(l.id)}
                    className="hover:text-[#FACC15] transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Let's Connect Column */}
          <div className="lg:col-span-3 space-y-2.5 text-xs sm:text-sm">
            <h3 className="text-xs font-mono uppercase tracking-widest text-white font-bold mb-3">
              Let's Connect
            </h3>
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-2 hover:text-[#FACC15] transition-colors break-all"
            >
              <FiMail size={14} className="text-[#FACC15] shrink-0" />
              <span>{personalInfo.email}</span>
            </a>
            <a
              href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-2 hover:text-[#FACC15] transition-colors"
            >
              <FiPhone size={14} className="text-[#FACC15] shrink-0" />
              <span>{personalInfo.phone}</span>
            </a>
            <p className="flex items-center gap-2">
              <FiMapPin size={14} className="text-[#FACC15] shrink-0" />
              <span>{personalInfo.location}</span>
            </p>
          </div>

          {/* Circular Emblem Badge matching reference */}
          <div className="lg:col-span-2 flex flex-col items-start lg:items-end justify-between gap-4">
            <div className="w-28 h-28 rounded-full border border-white/25 flex flex-col items-center justify-center text-center p-3">
              <span className="font-script text-sm leading-tight text-white">
                Built with care, engineered to scale.
              </span>
              <FiHeart size={13} className="text-[#FACC15] mt-1.5" />
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-center sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {personalInfo.fullName}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FACC15] text-[#0F2744] font-bold hover:bg-[#EAB308] transition-colors"
          >
            <span>Back to Top</span>
            <FiArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
