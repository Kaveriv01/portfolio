// src/components/Hero.jsx
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Download, ChevronDown } from 'lucide-react';
import personalInfo from '../data/personalInfo';
import { useState, useEffect } from 'react';

const roles = ['MERN Stack Developer', 'Full Stack Developer', 'React.js Developer', 'JavaScript Engineer'];

const techBubbles = ['React', 'Node.js', 'MongoDB', 'JavaScript', 'API', '{ }', 'Express', '</>'];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setRoleIdx(i => (i + 1) % roles.length), 2800);
    return () => clearInterval(t);
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated background bubbles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {techBubbles.map((t, i) => (
          <motion.div
            key={i}
            className="absolute text-purple-500/10 font-mono font-bold select-none"
            style={{
              fontSize: `${Math.random() * 30 + 20}px`,
              left: `${(i * 12) % 90}%`,
              top: `${(i * 15) % 80}%`,
            }}
            animate={{ y: [-20, 20, -20], opacity: [0.05, 0.15, 0.05] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
          >
            {t}
          </motion.div>
        ))}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-purple-400 font-medium mb-3 tracking-wider text-sm uppercase">Hello, I'm</p>
            <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight">
              Kaveri <br />
              <span className="gradient-text">Balasaheb Valve</span>
            </h1>
            <div className="h-10 mb-6">
              <motion.p
                key={roleIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-xl md:text-2xl text-cyan-400 font-semibold"
              >
                {roles[roleIdx]}
              </motion.p>
            </div>
            <p className="text-gray-400 leading-relaxed mb-8 max-w-lg">
              I build <strong className="text-white">responsive, scalable, and user-friendly</strong> web applications using modern JavaScript technologies.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 mb-8">
              <button onClick={scrollToProjects} className="btn-primary">View My Projects</button>
              <a href={personalInfo.resumeUrl} download className="btn-outline flex items-center gap-2">
                <Download size={16} /> Download Resume
              </a>
              <button onClick={scrollToContact} className="btn-outline">Contact Me</button>
            </div>

            {/* Social */}
            <div className="flex items-center gap-4">
              <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub"
                className="p-2 rounded-lg glass hover:border-purple-500/40 transition-all text-gray-400 hover:text-purple-400">
                <Github size={20} />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
                className="p-2 rounded-lg glass hover:border-cyan-500/40 transition-all text-gray-400 hover:text-cyan-400">
                <Linkedin size={20} />
              </a>
              <a href={`mailto:${personalInfo.email}`} aria-label="Email"
                className="p-2 rounded-lg glass hover:border-blue-500/40 transition-all text-gray-400 hover:text-blue-400">
                <Mail size={20} />
              </a>
            </div>
          </motion.div>

          {/* Right: Profile photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative w-72 h-72 md:w-80 md:h-80">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 p-1 shadow-[0_0_50px_rgba(139,92,246,0.3)]">
                <div className="w-full h-full rounded-full bg-gray-950 overflow-hidden relative group">
                  <img
                    src={personalInfo.profilePhoto}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
              {/* Orbiting badge */}
              <motion.div
                className="absolute -top-2 -right-2 glass px-3.5 py-1.5 rounded-full text-xs font-semibold text-purple-400 border border-purple-500/30 shadow-lg"
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                MERN Stack
              </motion.div>
              <motion.div
                className="absolute -bottom-2 -left-2 glass px-3.5 py-1.5 rounded-full text-xs font-semibold text-cyan-400 border border-cyan-500/30 shadow-lg"
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                Full Stack
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600 cursor-pointer"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown size={18} />
        </motion.div>
      </div>
    </section>
  );
}
