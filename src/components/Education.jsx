// src/components/Education.jsx
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import education from '../data/education';

export default function Education() {
  return (
    <section id="education" className="py-20 max-w-7xl mx-auto px-6">
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 mb-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ea580c]"></span>
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#6b5c52] dark:text-[#a8988d]">
            Academic Foundation
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#1e130c] dark:text-white">
          Education &amp; <span className="text-[#ea580c]">Credentials</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
        {education.map((edu, i) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-6 md:p-8 rounded-3xl bg-white dark:bg-[#1f150f] border border-black/10 dark:border-white/10 hover:border-[#ea580c] transition-all shadow-sm"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#ea580c]/15 text-[#ea580c] flex items-center justify-center mb-4">
              <GraduationCap size={24} />
            </div>
            <h3 className="text-lg md:text-xl font-extrabold text-[#1e130c] dark:text-white mb-1.5">{edu.degree}</h3>
            <p className="text-xs sm:text-sm text-[#6b5c52] dark:text-[#a8988d] mb-4 leading-relaxed">{edu.institution}</p>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#ea580c]/15 text-[#ea580c]">
              {edu.grade}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
