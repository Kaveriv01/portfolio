// src/App.jsx
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import CommercialWebsites from './components/CommercialWebsites';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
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
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className={`min-h-screen transition-colors duration-400 ${theme === 'dark' ? 'bg-[#140d08] text-[#fbf7f2]' : 'bg-[#f7f3ec] text-[#1e130c]'}`}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="space-y-0">
        <Hero />
        <Services />
        <About />
        <Projects />
        <CommercialWebsites />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
