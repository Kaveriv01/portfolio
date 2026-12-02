// src/components/Education.jsx
import { FaGraduationCap } from 'react-icons/fa';
import education from '../data/education';
import Tilt3DCard from './Tilt3DCard';

export default function Education() {
  return (
    <section id="education" className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-[#8B5CF6] shadow-[0_0_8px_#8B5CF6]" />
          <span className="text-[11px] sm:text-xs font-mono uppercase font-bold tracking-[0.18em] text-[#C4B5FD] light:text-[#6D28D9]">
            Academic Foundation
          </span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F4F4F8] light:text-[#0F0F1A]">
          Education &amp;{' '}
          <span className="bg-gradient-to-r from-[#8B5CF6] to-[#2563EB] bg-clip-text text-transparent">
            Credentials.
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
            className="group p-5 sm:p-6 rounded-2xl bg-[#11111C] light:bg-white shadow-card transition-colors relative overflow-hidden"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#8B5CF6]/20 to-[#2563EB]/20 border border-[#8B5CF6]/35 text-[#C4B5FD] light:text-[#6D28D9] flex items-center justify-center mb-4">
              <FaGraduationCap size={20} />
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#F4F4F8] light:text-[#0F0F1A] mb-1.5">
              {edu.degree}
            </h3>
            <p className="text-xs sm:text-sm text-[#A1A1B5] light:text-[#52526B] mb-4 leading-relaxed">
              {edu.institution}
            </p>
            <span className="badge-warm text-[11px] sm:text-xs">{edu.grade}</span>
          </Tilt3DCard>
        ))}
      </div>
    </section>
  );
}
