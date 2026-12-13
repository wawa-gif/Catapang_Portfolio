'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { EraId, PERSONA_ERAS, portfolioIdentity } from '@/lib/portfolio-data';
import { playWalkChime } from '@/lib/ui-sfx';
import Era1Hero from './Era1Hero';
import Era2Projects from './Era2Projects';
import Era3About from './Era3About';
import Era4Experience from './Era4Experience';
import Era5Contact from './Era5Contact';
import PersonaBackdrop from './PersonaBackdrop';
import PersonaGameGuide from './PersonaGameGuide';
import { PathWaypointGate } from './PersonaPathRail';

const TOP_PILL_STYLES: Record<EraId, string> = {
  p1: 'border-2 border-[#9aa8d6] bg-[#0d0a1a]/90 text-[#f4f7ff] shadow-[3px_3px_0_#04030c]',
  p2: 'p2-bevel border border-[#e6b84c]/75 bg-[#1a0710]/90 text-[#fff5e4] shadow-[3px_3px_0_#070208]',
  p3: 'p3-clip-slant-both border border-[#2ceeff]/60 bg-[#04158a]/90 text-white shadow-[4px_4px_0_#040712]',
  p4: 'border-[3px] border-[#0a0a0c] bg-[#ffe600]/95 text-[#0a0a0c] shadow-[4px_4px_0_#0a0a0c]',
  p5: 'p5-jagged-btn border-2 border-white bg-[#08080a]/95 text-white shadow-[4px_4px_0_#e60012]',
};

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

  // Keyboard shortcuts: 1-5 walk along path, [ and ] step prev/next era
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

  const currentMeta = PERSONA_ERAS.find((e) => e.id === activeEra) ?? PERSONA_ERAS[0];

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <PersonaBackdrop activeEra={activeEra} />

      {/* Minimal Top-Left Era Pill + Return to On-Page Menu */}
      <div className="fixed left-3 top-3 z-40 flex items-center gap-2 sm:left-5 sm:top-4">
        <button
          type="button"
          onClick={() => walkToEra('p1')}
          className={`flex items-center gap-2.5 px-3.5 py-1.5 backdrop-blur-md transition-all duration-500 hover:-translate-y-0.5 ${TOP_PILL_STYLES[activeEra]}`}
        >
          <span className="font-display text-base font-black italic tracking-wider">
            {portfolioIdentity.monogram}
          </span>
          <span className="font-mono text-[0.65rem] font-bold uppercase tracking-widest opacity-90">
            {currentMeta.gameLabel} · {currentMeta.locationName}
          </span>
        </button>

        {activeEra !== 'p1' && (
          <button
            type="button"
            onClick={() => walkToEra('p1')}
            className={`inline-flex items-center gap-1 px-3 py-1.5 font-mono text-[0.65rem] font-extrabold uppercase tracking-wider backdrop-blur-md transition-all hover:-translate-y-0.5 ${TOP_PILL_STYLES[activeEra]}`}
          >
            <FiArrowUp size={12} />
            <span>MENU</span>
          </button>
        )}
      </div>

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

      {/* Full-Width Centered Layout Over the 3D Walkway */}
      <main className="relative z-10 pb-28">
        <Era1Hero
          activeEra={activeEra}
          hoveredEra={hoveredEra}
          onHoverEra={setHoveredEra}
          onWalkToEra={walkToEra}
          sfxEnabled={sfxEnabled}
        />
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
