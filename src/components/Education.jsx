// src/components/Education.jsx
import { FaGraduationCap } from 'react-icons/fa';
import education from '../data/education';
import Tilt3DCard from './Tilt3DCard';

export default function Education() {
  return (
    <section id="education" className="py-12 sm:py-16 bg-[#FFFDF8] dark:bg-[#0B1626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <span className="text-[11px] sm:text-xs font-mono uppercase font-bold tracking-[0.18em] text-[#EAB308] block mb-1.5">
            ACADEMIC FOUNDATION
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0F2744] dark:text-white">
            Education &amp;{' '}
            <span className="font-script text-3xl sm:text-5xl text-[#2563EB] dark:text-[#60A5FA]">
              Credentials
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5 max-w-5xl">
          {education.map((edu, i) => (
            <Tilt3DCard
              key={edu.id}
              maxTilt={5}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#13253E] border border-[#0F2744]/8 dark:border-white/10 hover:border-[#2563EB] transition-colors shadow-cardSoft relative overflow-hidden"
            >
              <div className="w-11 h-11 rounded-xl bg-[#EAF3FD] dark:bg-[#2563EB]/20 text-[#2563EB] dark:text-[#FACC15] flex items-center justify-center mb-4 group-hover:bg-[#FACC15] group-hover:text-[#0F2744] transition-colors">
                <FaGraduationCap size={20} />
              </div>
              <h3 className="font-display text-base sm:text-xl font-bold text-[#0F2744] dark:text-white mb-1">
                {edu.degree}
              </h3>
              <p className="text-xs sm:text-sm text-[#55657B] dark:text-[#A9B8CC] mb-4 leading-relaxed">
                {edu.institution}
              </p>
              <span className="badge-studio text-[11px] sm:text-xs font-bold">{edu.grade}</span>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}
