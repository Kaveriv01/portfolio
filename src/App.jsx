// src/App.jsx
import { useState, useEffect, useCallback } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'framer-motion';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Services from './components/Services';
import TechMarquee from './components/TechMarquee';
import CommercialWebsites from './components/CommercialWebsites';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ResumeModal from './components/ResumeModal';
import IntroLoader from './components/IntroLoader';
import ScrollProgressRail from './components/ScrollProgressRail';
import SectionReveal from './components/SectionReveal';

function PortfolioHome({ theme, toggleTheme }) {
  const [selectedProjectType, setSelectedProjectType] = useState('MERN Web App');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [introVisible, setIntroVisible] = useState(true);

  const handleIntroComplete = useCallback(() => {
    setIntroVisible(false);
  }, []);

  useEffect(() => {
    if (introVisible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introVisible]);

  return (
    <>
      <IntroLoader isVisible={introVisible} onComplete={handleIntroComplete} />

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.4 }}
        className={`min-h-screen transition-colors duration-300 ${
          theme === 'dark' ? 'bg-[#0B1626] text-[#F8FAFC]' : 'bg-[#FFFDF8] text-[#0F2744]'
        }`}
      >
        <ScrollProgressRail />
        <CustomCursor />
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <SectionReveal>
            <Projects />
          </SectionReveal>
          <SectionReveal>
            <Services onSelectProjectType={setSelectedProjectType} />
          </SectionReveal>
          <SectionReveal>
            <TechMarquee />
          </SectionReveal>
          <SectionReveal>
            <CommercialWebsites />
          </SectionReveal>
          <SectionReveal>
            <About onOpenResume={() => setResumeOpen(true)} />
          </SectionReveal>
          <SectionReveal>
            <Skills />
          </SectionReveal>
          <SectionReveal>
            <Experience />
          </SectionReveal>
          <SectionReveal>
            <Education />
          </SectionReveal>
          <SectionReveal>
            <Contact selectedProjectType={selectedProjectType} />
          </SectionReveal>
        </main>
        <Footer />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </motion.div>
    </>
  );
}

function AnimatedRoutes({ theme, toggleTheme }) {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PortfolioHome theme={theme} toggleTheme={toggleTheme} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('studio_theme') || 'light';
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
      localStorage.setItem('studio_theme', theme);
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
        <AnimatedRoutes theme={theme} toggleTheme={toggleTheme} />
      </BrowserRouter>
    </MotionConfig>
  );
}
