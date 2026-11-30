// src/components/About.jsx
import { motion } from 'framer-motion';
import { Code2, Server, Database, Zap } from 'lucide-react';

const cards = [
  { icon: Code2, label: 'Frontend', text: 'Responsive, modern UIs with React.js and Tailwind CSS.' },
  { icon: Server, label: 'Backend', text: 'REST APIs and server-side logic with Node.js and Express.js.' },
  { icon: Database, label: 'Database', text: 'MongoDB, Oracle, MySQL, PostgreSQL — schema to query optimisation.' },
  { icon: Zap, label: 'Problem Solver', text: 'Clean, maintainable code and continuous learning mindset.' },
];

export default function About() {
  return (
    <section id="about" className="py-24 max-w-7xl mx-auto px-6">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <p className="text-purple-400 uppercase text-sm tracking-widest mb-2">Get to know me</p>
        <h2 className="section-heading gradient-text">About Me</h2>
        <p className="section-subheading">Passionate developer, continuous learner.</p>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <div className="space-y-5 text-gray-400 leading-relaxed">
            <p>
              I am a <span className="text-white font-semibold">MERN Stack Developer</span> with practical experience building modern web applications and responsive user interfaces.
            </p>
            <p>
              My professional background also includes <span className="text-white font-semibold">.NET development</span> in the banking and financial technology domain, where I worked on CKYC workflows, customer onboarding, eKYC processing, database operations, and production support.
            </p>
            <p>
              I have experience working with frontend technologies, backend integrations, databases, REST APIs, and modern development tools.
            </p>
            <p>
              I enjoy learning new technologies, writing <span className="text-white font-semibold">clean and maintainable code</span>, and developing solutions that improve user experience.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-2 gap-4">
            {cards.map(({ icon: Icon, label, text }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass p-5 rounded-2xl hover:border-purple-500/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center mb-3 group-hover:bg-purple-500/20 transition-colors">
                  <Icon size={20} className="text-purple-400" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{label}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
