// src/App.jsx
import { useState, useEffect } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import Projects from './components/Projects';
import CommercialWebsites from './components/CommercialWebsites';
import Services from './components/Services';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ResumeModal from './components/ResumeModal';

function PortfolioHome({ theme, toggleTheme }) {
  const [selectedProjectType, setSelectedProjectType] = useState('MERN Web App');
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className={`min-h-screen transition-colors duration-300 ${
        theme === 'dark' ? 'bg-[#180E0A] text-[#F5F0E8]' : 'bg-[#F5F0E8] text-[#21140E]'
      }`}
    >
      <CustomCursor />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <TechMarquee />
        <Projects />
        <CommercialWebsites />
        <Services onSelectProjectType={setSelectedProjectType} />
        <About onOpenResume={() => setResumeOpen(true)} />
        <Skills />
        <Experience />
        <Education />
        <Contact selectedProjectType={selectedProjectType} />
      </main>
      <Footer />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </motion.div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PortfolioHome theme={theme} toggleTheme={toggleTheme} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
