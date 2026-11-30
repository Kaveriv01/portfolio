// src/components/Skills.jsx
import { motion } from 'framer-motion';
import skills from '../data/skills';

export default function Skills() {
  return (
    <section id="skills" className="py-16 bg-black/20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <p className="text-purple-400 uppercase text-sm tracking-widest mb-2">What I work with</p>
          <h2 className="section-heading gradient-text">Technical Skills</h2>
          <p className="section-subheading">Technologies and tools I use professionally.</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map(({ category, icon, items }, ci) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.1, duration: 0.5 }}
                className="glass p-6 rounded-2xl hover:border-purple-500/30 transition-all"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-2xl">{icon}</span>
                  <h3 className="font-semibold text-white text-sm leading-tight">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map(item => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium text-purple-300 bg-purple-500/10 border border-purple-500/20"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
