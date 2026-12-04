import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar, navItems } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { EducationExperience } from './components/EducationExperience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { NotFound } from './components/NotFound';
import { CursorBackground } from './components/CursorBackground';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';

const sectionIds = navItems.map((item) => item.id);

function isRootPath(pathname: string): boolean {
  return pathname === '/' || pathname === '/index.html' || pathname === '';
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(sectionIds, 'home');
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleGoHome = () => {
    window.history.pushState({}, '', '/');
    setPathname('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showNotFound = !isRootPath(pathname);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <CursorBackground theme={theme} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-xl focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-foreground)]"
        >
          Skip to main content
        </a>

        {showNotFound ? (
          <div className="relative z-10">
            <NotFound onGoHome={handleGoHome} />
          </div>
        ) : (
          <div className="relative z-10">
            <Navbar
              activeSection={activeSection}
              theme={theme}
              onToggleTheme={toggleTheme}
            />
            <main id="main-content" className="overflow-x-clip">
              <Hero />
              <About />
              <Skills />
              <Projects />
              <EducationExperience />
              <Contact />
            </main>
            <Footer />
          </div>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
