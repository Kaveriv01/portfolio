// src/App.jsx
import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import WebsitePortfolio from './components/WebsitePortfolio';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  return (
    <div className={theme === 'light' ? 'bg-slate-50 text-slate-900' : 'bg-[#0a0a0f] text-white'}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <WebsitePortfolio />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
