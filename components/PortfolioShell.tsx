'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { P3_MOTION } from '@/lib/design-tokens';
import { SECTIONS, SectionId } from '@/lib/portfolio-data';
import { playNavBack, playNavMove, playNavSelect } from '@/lib/sound';
import AboutSection from './AboutSection';
import ContactSection from './ContactSection';
import ControlBar from './ControlBar';
import ExperienceSection from './ExperienceSection';
import HomeSection from './HomeSection';
import PauseMenu from './PauseMenu';
import ProjectsSection from './ProjectsSection';
import SectionTransition from './SectionTransition';
import UnderwaterBackground from './UnderwaterBackground';

function parseHashToSection(hash: string): SectionId {
  const cleaned = hash.replace(/^#/, '').toLowerCase();
  const match = SECTIONS.find((s) => s.id === cleaned);
  return match ? match.id : 'home';
}

export default function PortfolioShell() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [focusedSection, setFocusedSection] = useState<SectionId>('home');
  const [soundEnabled, setSoundEnabled] = useState(false); // Muted by default
  const [entranceSweepVisible, setEntranceSweepVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  // Sync initial hash (#projects, #about, etc.) and browser back/forward history
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const initial = parseHashToSection(window.location.hash);
    setActiveSection(initial);
    setFocusedSection(initial);

    const onHashOrPop = () => {
      const next = parseHashToSection(window.location.hash);
      setActiveSection(next);
      setFocusedSection(next);
    };

    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);

    const sweepTimer = window.setTimeout(() => setEntranceSweepVisible(false), 520);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
      window.clearTimeout(sweepTimer);
    };
  }, []);

  const navigateToSection = useCallback(
    (next: SectionId, cue: 'select' | 'back' = 'select') => {
      if (cue === 'back') playNavBack(soundEnabled);
      else playNavSelect(soundEnabled);

      setActiveSection(next);
      setFocusedSection(next);

      if (typeof window !== 'undefined') {
        const targetHash = `#${next}`;
        if (window.location.hash !== targetHash) {
          window.history.pushState(null, '', targetHash);
        }
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    },
    [prefersReducedMotion, soundEnabled]
  );

  const handleFocusSection = useCallback(
    (next: SectionId) => {
      if (focusedSection !== next) {
        playNavMove(soundEnabled);
        setFocusedSection(next);
      }
    },
    [focusedSection, soundEnabled]
  );

  // Global keyboard navigation: ArrowUp / ArrowDown / Enter / Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const idx = SECTIONS.findIndex((s) => s.id === focusedSection);
        const next = SECTIONS[(idx + 1) % SECTIONS.length];
        handleFocusSection(next.id);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const idx = SECTIONS.findIndex((s) => s.id === focusedSection);
        const prev = SECTIONS[(idx - 1 + SECTIONS.length) % SECTIONS.length];
        handleFocusSection(prev.id);
      } else if (e.key === 'Enter' && focusedSection !== activeSection) {
        // Confirm focused menu option when user moved via arrows
        if (!target || target.tagName === 'BODY') {
          e.preventDefault();
          navigateToSection(focusedSection, 'select');
        }
      } else if (e.key === 'Escape' && activeSection !== 'home') {
        navigateToSection('home', 'back');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSection, focusedSection, handleFocusSection, navigateToSection]);

  return (
    <div className="relative flex min-h-screen flex-col text-white lg:h-screen lg:overflow-hidden">
      <UnderwaterBackground activeSection={activeSection} />

      {/* Brief (<0.6s) Persona Geometric Initial Entrance Sweep */}
      <AnimatePresence>
        {entranceSweepVisible && !prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
          >
            <motion.div
              initial={{ x: '-10%' }}
              animate={{ x: '115%' }}
              transition={{ duration: 0.5, ease: P3_MOTION.easing }}
              className="absolute inset-y-0 left-0 w-full -skew-x-12 bg-gradient-to-r from-[#050505] via-[#0055FF] to-[#00D9FF]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Split Game-Menu Shell: Persistent Left PauseMenu + Scrollable Right Stage */}
      <div className="relative z-10 flex flex-1 flex-col lg:min-h-0 lg:flex-row">
        <PauseMenu
          activeSection={activeSection}
          focusedSection={focusedSection}
          onFocusSection={handleFocusSection}
          onSelectSection={(id) => navigateToSection(id, 'select')}
        />

        <main
          id="portfolio-stage"
          className="p3-scroll flex-1 px-4 pb-24 pt-6 sm:px-8 lg:overflow-y-auto lg:px-10 lg:pb-24 lg:pt-10"
        >
          <SectionTransition sectionKey={activeSection}>
            {activeSection === 'home' && (
              <HomeSection onNavigate={(id) => navigateToSection(id, 'select')} />
            )}
            {activeSection === 'projects' && (
              <ProjectsSection
                onNavigate={(id) => navigateToSection(id, 'select')}
                onSelectCue={() => playNavSelect(soundEnabled)}
              />
            )}
            {activeSection === 'about' && <AboutSection />}
            {activeSection === 'experience' && (
              <ExperienceSection onSelectCue={() => playNavSelect(soundEnabled)} />
            )}
            {activeSection === 'contact' && <ContactSection />}
          </SectionTransition>
        </main>
      </div>

      <ControlBar
        activeSection={activeSection}
        focusedSection={focusedSection}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onConfirmFocus={() => navigateToSection(focusedSection, 'select')}
        onBackHome={() => navigateToSection('home', 'back')}
      />
    </div>
  );
}
