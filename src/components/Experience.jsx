// src/components/Experience.jsx
import { motion } from 'framer-motion';
import experience from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="py-24 max-w-7xl mx-auto px-6">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <p className="text-purple-400 uppercase text-sm tracking-widest mb-2">Career journey</p>
        <h2 className="section-heading gradient-text">Professional Experience</h2>
        <p className="section-subheading">My professional timeline in software development.</p>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500 via-cyan-500 to-transparent" />

          <div className="space-y-12">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className={`relative flex ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-start gap-8 pl-14 md:pl-0`}
              >
                {/* Dot */}
                <div className="absolute left-2 md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 border-4 border-gray-950 mt-1" />

                {/* Content card */}
                <div className={`w-full md:w-5/12 ${i % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                  <div className="glass p-6 rounded-2xl hover:border-purple-500/30 transition-all">
                    <div className="flex items-center gap-2 mb-1 md:justify-end" style={i % 2 !== 0 ? { justifyContent: 'flex-start' } : {}}>
                      {exp.current && (
                        <span className="px-2 py-0.5 rounded text-xs font-semibold text-green-400 bg-green-500/10 border border-green-500/20">Current</span>
                      )}
                    </div>
                    <h3 className="text-white font-bold text-lg">{exp.role}</h3>
                    <p className="text-purple-400 font-medium text-sm mb-1">{exp.company}</p>
                    <p className="text-gray-500 text-xs mb-4">{exp.duration}</p>
                    <ul className={`space-y-1.5 mb-4 text-left ${i % 2 === 0 ? 'md:text-right' : ''}`}>
                      {exp.responsibilities.map((r, ri) => (
                        <li key={ri} className="text-gray-400 text-sm flex items-start gap-2 md:justify-start">
                          <span className="text-cyan-500 mt-0.5 shrink-0">▸</span> {r}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tech.map(t => (
                        <span key={t} className="px-2 py-0.5 rounded text-xs text-purple-300 bg-purple-500/10 border border-purple-500/20">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Spacer on the other side */}
                <div className="hidden md:block md:w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
