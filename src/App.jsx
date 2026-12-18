import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { useTheme } from './hooks/useTheme';
import { SiteDataProvider } from './context/SiteData';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { TechMarquee } from './components/sections/TechMarquee';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Experience } from './components/sections/Experience';
import { Projects } from './components/sections/Projects';
import { Writing } from './components/sections/Writing';
import { Education } from './components/sections/Education';
import { Contact } from './components/sections/Contact';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    // reducedMotion="user" turns animations off for visitors who ask their OS for less motion.
    <SiteDataProvider>
    <MotionConfig reducedMotion="user">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main" className="grain">
        <Hero />
        <TechMarquee />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Writing />
        <Education />
        <Contact />
      </main>
      <Footer />
      {/* Page-view analytics (public site only; /admin is not tracked). */}
      <Analytics />
    </MotionConfig>
    </SiteDataProvider>
  );
}
