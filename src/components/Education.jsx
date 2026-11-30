// src/components/Education.jsx
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import education from '../data/education';

export default function Education() {
  return (
    <section id="education" className="py-24 bg-black/20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p className="text-purple-400 uppercase text-sm tracking-widest mb-2">Academic background</p>
          <h2 className="section-heading gradient-text">Education</h2>
          <p className="section-subheading">My academic foundation in computer science.</p>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {education.map((edu, i) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="glass p-6 rounded-2xl hover:border-purple-500/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4">
                  <GraduationCap size={24} className="text-purple-400" />
                </div>
                <h3 className="text-white font-bold mb-1">{edu.degree}</h3>
                <p className="text-gray-400 text-sm mb-2">{edu.institution}</p>
                <span className="inline-block px-3 py-1 rounded-lg text-xs font-semibold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
                  {edu.grade}
                </span>
                {edu.year && (
                  <p className="text-gray-600 text-xs mt-2">{edu.year}</p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
