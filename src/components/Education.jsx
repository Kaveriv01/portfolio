// src/components/Education.jsx
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';
import education from '../data/education';

export default function Education() {
  return (
    <section id="education" className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="mb-6 sm:mb-8">
        <div className="inline-flex items-center gap-2 mb-1.5">
          <span className="w-2 h-2 rounded-full bg-[#F05A16]" />
          <span className="text-[11px] sm:text-xs font-mono uppercase font-bold tracking-[0.16em] text-[#5E4E45] dark:text-[#C2B5AC]">
            Academic Foundation
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-4xl md:text-[2.75rem] font-bold tracking-tight text-[#21140E] dark:text-[#F5F0E8]">
          Education &amp; <span className="text-[#F05A16]">Credentials.</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-4 sm:gap-5 max-w-5xl">
        {education.map((edu, i) => (
          <motion.article
            key={edu.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            whileHover={{ y: -3 }}
            className="group p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#281912] border border-[#21140E]/10 dark:border-[#F5F0E8]/12 hover:border-[#F05A16] transition-all shadow-sm hover:shadow-editorial relative overflow-hidden"
          >
            <span className="absolute top-0 left-0 h-[3px] w-0 bg-[#F05A16] group-hover:w-full transition-all duration-500" />
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#F05A16]/12 text-[#F05A16] flex items-center justify-center mb-3.5 group-hover:bg-[#F05A16] group-hover:text-white transition-colors">
              <FaGraduationCap size={20} />
            </div>
            <h3 className="font-display text-base sm:text-xl font-bold text-[#21140E] dark:text-[#F5F0E8] mb-1">
              {edu.degree}
            </h3>
            <p className="text-xs sm:text-sm text-[#5E4E45] dark:text-[#C2B5AC] mb-3.5 leading-relaxed">
              {edu.institution}
            </p>
            <span className="inline-block px-3 py-1 rounded-full text-[11px] sm:text-xs font-mono font-bold bg-[#E8DED1] dark:bg-[#21140E] text-[#21140E] dark:text-[#F05A16] border border-[#21140E]/10 dark:border-[#F05A16]/25">
              {edu.grade}
            </span>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
