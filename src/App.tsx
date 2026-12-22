import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ScrollProgressRail } from './components/ScrollProgressRail';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { PlatformsSection } from './components/PlatformsSection';
import { WorkSection } from './components/WorkSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { ClientWorkSection } from './components/ClientWorkSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ServicesSection } from './components/ServicesSection';
import { WritingSection } from './components/WritingSection';
import { ContactSection } from './components/ContactSection';
import { SiteFooter } from './components/SiteFooter';
import {
  getNextTheme,
  resolveInitialTheme,
  type ThemeMode,
} from './utils/portfolioLogic';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') {
      return 'light';
    }
    try {
      const stored = window.localStorage.getItem('at-theme');
      const prefersDark =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches;
      return resolveInitialTheme(stored, stored === null ? false : prefersDark);
    } catch {
      return 'light';
    }
  });

  const [prefilledScope, setPrefilledScope] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('at-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((current) => getNextTheme(current));
  };

  const handleSelectScope = (scopeName: string) => {
    setPrefilledScope(scopeName);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-[var(--coral)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <ScrollProgressRail />
        <Navbar />

        <main id="main-content">
          <HeroSection theme={theme} onToggleTheme={handleToggleTheme} />
          <MarqueeRibbon />
          <PlatformsSection />
          <WorkSection />
          <ExperienceSection />
          <SkillsSection />
          <ClientWorkSection />
          <CredentialsSection />
          <ServicesSection onSelectScope={handleSelectScope} />
          <WritingSection />
          <ContactSection prefilledScope={prefilledScope} />
        </main>

        <SiteFooter />
      </div>
    </MotionConfig>
  );
}
