// src/App.jsx
import { useState, useEffect, useCallback } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'framer-motion';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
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
          theme === 'dark' ? 'bg-[#09090F] text-[#F4F4F8]' : 'bg-[#F6F6FB] text-[#0F0F1A]'
        }`}
      >
        <ScrollProgressRail />
        <CustomCursor />
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <main>
          <Hero />
          <SectionReveal>
            <TechMarquee />
          </SectionReveal>
          <SectionReveal showTopRule>
            <Projects />
          </SectionReveal>
          <SectionReveal showTopRule>
            <CommercialWebsites />
          </SectionReveal>
          <SectionReveal showTopRule>
            <Services onSelectProjectType={setSelectedProjectType} />
          </SectionReveal>
          <SectionReveal showTopRule>
            <About onOpenResume={() => setResumeOpen(true)} />
          </SectionReveal>
          <SectionReveal showTopRule>
            <Skills />
          </SectionReveal>
          <SectionReveal showTopRule>
            <Experience />
          </SectionReveal>
          <SectionReveal showTopRule>
            <Education />
          </SectionReveal>
          <SectionReveal showTopRule>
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
      return localStorage.getItem('portfolio_theme') || 'dark';
    } catch {
      return 'dark';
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
      localStorage.setItem('portfolio_theme', theme);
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
