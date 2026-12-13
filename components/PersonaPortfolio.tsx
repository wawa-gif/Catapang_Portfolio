'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { EraId, PERSONA_ERAS } from '@/lib/portfolio-data';
import { playWalkChime } from '@/lib/ui-sfx';
import Era1Hero from './Era1Hero';
import Era2Projects from './Era2Projects';
import Era3About from './Era3About';
import Era4Experience from './Era4Experience';
import Era5Contact from './Era5Contact';
import PersonaBackdrop from './PersonaBackdrop';
import PersonaCommandMenu from './PersonaCommandMenu';
import PersonaGameGuide from './PersonaGameGuide';
import { PathProgressSpine, PathWaypointGate } from './PersonaPathRail';

export default function PersonaPortfolio() {
  const [activeEra, setActiveEra] = useState<EraId>('p1');
  const [hoveredEra, setHoveredEra] = useState<EraId | null>(null);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [walkPulseKey, setWalkPulseKey] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const walkToEra = useCallback(
    (eraId: EraId) => {
      const meta = PERSONA_ERAS.find((e) => e.id === eraId);
      if (!meta) return;
      playWalkChime(sfxEnabled);
      if (!prefersReducedMotion) {
        setWalkPulseKey((prev) => prev + 1);
      }
      const target = document.getElementById(meta.sectionId);
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [prefersReducedMotion, sfxEnabled]
  );

  useEffect(() => {
    const updateScrollState = () => {
      const viewportMid = window.innerHeight * 0.45;
      let matched: EraId = 'p1';

      for (const era of PERSONA_ERAS) {
        const el = document.getElementById(era.sectionId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMid && rect.bottom >= viewportMid * 0.4) {
          matched = era.id;
        }
      }
      setActiveEra(matched);

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
      setScrollPercent(pct);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  // Keyboard shortcuts: 1-5 jump along path, [ and ] step prev/next era
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (document.querySelector('[role="dialog"]')) return;

      if (e.key >= '1' && e.key <= '5') {
        const idx = Number(e.key) - 1;
        const targetEra = PERSONA_ERAS[idx];
        if (targetEra) walkToEra(targetEra.id);
      } else if (e.key === ']') {
        const idx = PERSONA_ERAS.findIndex((item) => item.id === activeEra);
        const next = PERSONA_ERAS[(idx + 1) % PERSONA_ERAS.length];
        walkToEra(next.id);
      } else if (e.key === '[') {
        const idx = PERSONA_ERAS.findIndex((item) => item.id === activeEra);
        const prev = PERSONA_ERAS[(idx - 1 + PERSONA_ERAS.length) % PERSONA_ERAS.length];
        walkToEra(prev.id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeEra, walkToEra]);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <PersonaBackdrop activeEra={activeEra} />

      <PersonaCommandMenu
        activeEra={activeEra}
        hoveredEra={hoveredEra}
        onHoverEra={setHoveredEra}
        onWalkToEra={walkToEra}
        scrollPercent={scrollPercent}
        sfxEnabled={sfxEnabled}
      />

      <PathProgressSpine activeEra={activeEra} onWalkToEra={walkToEra} />

      {/* Subtle Walking-Path Shimmer Pulse when traversing via menu/waypoints */}
      <AnimatePresence>
        {walkPulseKey > 0 && !prefersReducedMotion && (
          <motion.div
            key={walkPulseKey}
            aria-hidden="true"
            initial={{ y: '-100%', opacity: 0.45 }}
            animate={{ y: '120%', opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-x-0 top-0 z-30 h-32 bg-gradient-to-b from-transparent via-white/30 to-transparent"
          />
        )}
      </AnimatePresence>

      <main className="relative z-10 pb-28 lg:pl-60 xl:pl-72">
        <Era1Hero />
        <PathWaypointGate
          fromNumeral="I"
          targetEraId="p2"
          activeEra={activeEra}
          onWalkToEra={walkToEra}
        />
        <Era2Projects />
        <PathWaypointGate
          fromNumeral="II"
          targetEraId="p3"
          activeEra={activeEra}
          onWalkToEra={walkToEra}
        />
        <Era3About />
        <PathWaypointGate
          fromNumeral="III"
          targetEraId="p4"
          activeEra={activeEra}
          onWalkToEra={walkToEra}
        />
        <Era4Experience />
        <PathWaypointGate
          fromNumeral="IV"
          targetEraId="p5"
          activeEra={activeEra}
          onWalkToEra={walkToEra}
        />
        <Era5Contact />
      </main>

      <PersonaGameGuide
        activeEra={activeEra}
        hoveredEra={hoveredEra}
        scrollPercent={scrollPercent}
        sfxEnabled={sfxEnabled}
        onToggleSfx={() => setSfxEnabled((prev) => !prev)}
        onWalkToEra={walkToEra}
      />
    </div>
  );
}
