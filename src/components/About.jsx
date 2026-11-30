// src/components/About.jsx
import { motion } from 'framer-motion';
import { ArrowUpRight, Download, Award, Code2, Database } from 'lucide-react';
import personalInfo from '../data/personalInfo';

export default function About() {
  return (
    <section id="about" className="py-20 bg-[#1e130c] text-white relative overflow-hidden">
      {/* Decorative doodle graphics */}
      <div className="absolute top-10 right-10 text-[#ea580c]/20 select-none hidden md:block">
        <svg width="120" height="120" viewBox="0 0 100 100" fill="none" stroke="currentColor">
          <path d="M10 50 Q 50 10 90 50 T 10 50" strokeWidth="2" strokeDasharray="4 4" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: Portrait with warm backdrop and stats badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-sm">
              {/* Warm orange arch box backdrop */}
              <div className="w-full aspect-[4/5] bg-[#ea580c] rounded-3xl overflow-hidden shadow-2xl relative border-4 border-[#2e1d13]">
                <img
                  src={personalInfo.profilePhoto}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                />

                {/* Floating tags */}
                <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-[#1e130c]/90 text-white backdrop-blur-md border border-white/10">
                    Web Development
                  </span>
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-[#1e130c]/90 text-white backdrop-blur-md border border-white/10">
                    MERN Stack
                  </span>
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-[#1e130c]/90 text-white backdrop-blur-md border border-white/10">
                    Enterprise .NET
                  </span>
                </div>
              </div>

              {/* Experience Stat Pill */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-5 -left-4 bg-white text-[#1e130c] p-4 rounded-2xl shadow-2xl border border-black/10 flex items-center gap-3 z-20"
              >
                <div className="w-12 h-12 rounded-xl bg-[#ea580c] text-white flex items-center justify-center font-bold">
                  <Award size={24} />
                </div>
                <div>
                  <div className="text-xl font-black leading-none">2+</div>
                  <p className="text-[11px] font-bold text-[#6b5c52] mt-0.5">Years of Professional Dev Experience</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Bio & Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ea580c]"></span>
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#ea580c]">
                About Me
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
              Who is <span className="text-[#ea580c]">Kaveri?</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#d1c4b9] leading-relaxed mb-8">
              <p>
                Hey there, I'm <strong className="text-white">Kaveri Balasaheb Valve</strong>, a passionate MERN Stack Developer and Full Stack Engineer dedicated to developing scalable, responsive, and user-friendly web applications that solve real-world technical problems.
              </p>
              <p>
                My professional background includes modern web app engineering with <strong className="text-white">React.js, Node.js, Express, MongoDB, and Next.js</strong>, alongside enterprise software experience in the banking and financial technology domain at <strong className="text-white">MISCOT System Pvt. Ltd.</strong>, where I worked on high-security CKYC workflows, customer onboarding, database operations, and SFTP integrations.
              </p>
              <p>
                I thrive on learning cutting-edge technologies, writing clean and maintainable code, and turning complex product logic into seamless digital experiences that people enjoy using.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={personalInfo.resumeUrl}
                download
                className="btn-accent text-xs uppercase tracking-wider font-bold py-3.5 px-7"
              >
                <span>Download CV</span>
                <Download size={15} />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="btn-outline-warm text-xs uppercase tracking-wider font-bold py-3 px-6 !border-white/30 text-white hover:!bg-white/10"
              >
                <span>Email Me</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
