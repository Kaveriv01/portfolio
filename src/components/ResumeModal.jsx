// src/components/ResumeModal.jsx
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiPrinter, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import personalInfo from '../data/personalInfo';
import experience from '../data/experience';
import education from '../data/education';
import skills from '../data/skills';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0C1E35]/80 backdrop-blur-md print:static print:bg-white print:p-0"
        >
          <motion.div
            initial={{ scale: 0.96, y: 18 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: 18 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFFDF8] text-[#0F2744] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#0F2744]/15 shadow-2xl print:max-h-none print:shadow-none print:border-none print:rounded-none"
          >
            <div className="sticky top-0 bg-[#FFFDF8]/95 backdrop-blur-md px-4 sm:px-6 py-3 sm:py-4 border-b border-[#0F2744]/10 flex items-center justify-between gap-2 sm:gap-4 z-10 print:hidden">
              <div className="min-w-0">
                <span className="text-[11px] font-mono uppercase font-bold text-[#2563EB] tracking-wider">
                  Curriculum Vitae
                </span>
                <h3 id="resume-modal-title" className="font-display text-base sm:text-lg font-bold truncate">
                  {personalInfo.fullName}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="btn-blue text-xs py-2 px-3 sm:px-4 whitespace-nowrap"
                >
                  <FiPrinter size={14} />
                  <span className="hidden sm:inline">Print / Save as PDF</span>
                  <span className="sm:hidden">Print PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-black/5 transition-colors"
                  aria-label="Close resume preview"
                >
                  <FiX size={20} />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-8 space-y-6 bg-white m-3 sm:m-6 rounded-2xl border border-[#0F2744]/10 print:m-0 print:border-none">
              <header className="border-b border-[#0F2744]/15 pb-5">
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2744]">
                  {personalInfo.fullName}
                </h1>
                <p className="text-sm font-semibold text-[#2563EB] mt-1">
                  {personalInfo.title}
                </p>
                <div className="flex flex-wrap gap-2.5 sm:gap-4 text-xs text-[#55657B] mt-3">
                  <span className="inline-flex items-center gap-1.5 break-all">
                    <FiMail size={13} className="text-[#2563EB] shrink-0" /> {personalInfo.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FiPhone size={13} className="text-[#2563EB]" /> {personalInfo.phone}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FiMapPin size={13} className="text-[#2563EB]" /> {personalInfo.location}
                  </span>
                </div>
              </header>

              <section>
                <h2 className="font-display text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                  Summary
                </h2>
                <p className="text-xs sm:text-sm text-[#0F2744]/85 leading-relaxed">
                  {personalInfo.intro}
                </p>
              </section>

              <section>
                <h2 className="font-display text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-3">
                  Experience
                </h2>
                <div className="space-y-4">
                  {experience.map((exp) => (
                    <div key={exp.id} className="border-l-2 border-[#2563EB]/40 pl-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-bold text-sm text-[#0F2744]">
                          {exp.role} — <span className="text-[#2563EB]">{exp.company}</span>
                        </h3>
                        <span className="text-xs font-mono text-[#55657B]">{exp.duration}</span>
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-[#55657B] list-disc list-inside">
                        {exp.responsibilities.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-display text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-3">
                  Technical Skills
                </h2>
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  {skills.map((group) => (
                    <div key={group.id} className="p-3 rounded-xl bg-[#EAF3FD]/60">
                      <p className="font-bold text-[#0F2744] mb-1">{group.category}</p>
                      <p className="text-[#55657B]">{group.items.join(', ')}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-display text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-3">
                  Education
                </h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {education.map((edu) => (
                    <div key={edu.id} className="p-3 rounded-xl bg-[#EAF3FD]/60 text-xs">
                      <p className="font-bold text-[#0F2744]">{edu.degree}</p>
                      <p className="text-[#55657B] mt-0.5">{edu.institution}</p>
                      <p className="font-mono font-semibold text-[#2563EB] mt-1">{edu.grade}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
