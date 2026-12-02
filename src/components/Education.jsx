// src/components/Education.jsx
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import education from '../data/education';

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 max-w-7xl mx-auto px-5 sm:px-6">
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F05A16]" />
          <span className="text-xs font-mono uppercase font-bold tracking-[0.16em] text-[#5E4E45] dark:text-[#C2B5AC]">
            Academic Foundation
          </span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#21140E] dark:text-[#F5F0E8]">
          Education &amp; <span className="text-[#F05A16]">Credentials.</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl">
        {education.map((edu, i) => (
          <motion.article
            key={edu.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className="group p-6 md:p-8 rounded-3xl bg-white dark:bg-[#281912] border border-[#21140E]/10 dark:border-[#F5F0E8]/12 hover:border-[#F05A16] transition-all shadow-sm hover:shadow-editorial relative overflow-hidden"
          >
            <span className="absolute top-0 left-0 h-[3px] w-0 bg-[#F05A16] group-hover:w-full transition-all duration-500" />
            <div className="w-12 h-12 rounded-2xl bg-[#F05A16]/12 text-[#F05A16] flex items-center justify-center mb-5 group-hover:bg-[#F05A16] group-hover:text-white transition-colors">
              <GraduationCap size={24} />
            </div>
            <h3 className="font-display text-xl font-bold text-[#21140E] dark:text-[#F5F0E8] mb-2">
              {edu.degree}
            </h3>
            <p className="text-xs sm:text-sm text-[#5E4E45] dark:text-[#C2B5AC] mb-5 leading-relaxed">
              {edu.institution}
            </p>
            <span className="inline-block px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-[#E8DED1] dark:bg-[#21140E] text-[#21140E] dark:text-[#F05A16] border border-[#21140E]/10 dark:border-[#F05A16]/25">
              {edu.grade}
            </span>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
