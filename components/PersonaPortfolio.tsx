'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FiArrowUp, FiMoon, FiSun } from 'react-icons/fi';
import { EraId, PERSONA_ERAS, portfolioIdentity } from '@/lib/portfolio-data';
import { playHoverTick, playWalkChime } from '@/lib/ui-sfx';
import Era1Hero from './Era1Hero';
import Era2Projects from './Era2Projects';
import Era3About from './Era3About';
import Era4Experience from './Era4Experience';
import Era5Contact from './Era5Contact';
import PersonaBackdrop from './PersonaBackdrop';
import PersonaGameGuide from './PersonaGameGuide';

const TOP_PILL_LIGHT: Record<EraId, string> = {
  p1: 'border-2 border-[#1e293b] bg-[#f8faff]/92 text-[#0f172a] shadow-[3px_3px_0_rgba(15,23,42,0.28)]',
  p2: 'p2-bevel border border-[#4a1427] bg-[#fffaf0]/95 text-[#1f0b14] shadow-[3px_3px_0_rgba(74,20,39,0.25)]',
  p3: 'p3-clip-slant-both border border-[#2ceeff]/60 bg-[#04158a]/92 text-white shadow-[4px_4px_0_#040712]',
  p4: 'border-[3px] border-[#0a0a0c] bg-[#ffe600]/95 text-[#0a0a0c] shadow-[4px_4px_0_#0a0a0c]',
  p5: 'p5-jagged-btn border-2 border-[#08080a] bg-white/95 text-[#08080a] shadow-[4px_4px_0_#e60012]',
};

const TOP_PILL_DARK: Record<EraId, string> = {
  p1: 'border-2 border-[#9aa8d6] bg-[#0d0a1a]/92 text-[#f4f7ff] shadow-[3px_3px_0_#04030c]',
  p2: 'p2-bevel border border-[#e6b84c]/75 bg-[#1a0710]/94 text-[#fff5e4] shadow-[3px_3px_0_#070208]',
  p3: 'p3-clip-slant-both border border-[#18f2a2]/75 bg-[#03120e]/94 text-[#e6fff5] shadow-[4px_4px_0_#020a07]',
  p4: 'border-[3px] border-[#ffe600] bg-[#0d111b]/95 text-[#ffe600] shadow-[4px_4px_0_#04060a]',
  p5: 'p5-jagged-btn border-2 border-white bg-[#08080a]/95 text-white shadow-[4px_4px_0_#e60012]',
};

const THEME_STORAGE_KEY = 'catapang-theme';

const CURVE_SIDE: Record<EraId, number> = {
  p1: -1,
  p2: 1,
  p3: -1,
  p4: 1,
  p5: -1,
};

export default function PersonaPortfolio() {
  const [activeEra, setActiveEra] = useState<EraId>('p1');
  const [direction, setDirection] = useState<number>(1);
  const [hoveredEra, setHoveredEra] = useState<EraId | null>(null);
  const [isWalking, setIsWalking] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [isDark, setIsDark] = useState(false);
  const [themeFlashKey, setThemeFlashKey] = useState(0);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const stageScrollRef = useRef<HTMLDivElement | null>(null);
  const walkLockUntilRef = useRef<number>(0);
  const walkTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') {
        setIsDark(true);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const toggleDark = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
      } catch {
        // Ignore storage access restrictions
      }
      return next;
    });
    playHoverTick(sfxEnabled);
    if (!prefersReducedMotion) {
      setThemeFlashKey((k) => k + 1);
    }
  }, [prefersReducedMotion, sfxEnabled]);

  const walkToEra = useCallback(
    (eraId: EraId) => {
      if (eraId === activeEra) {
        stageScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const fromIdx = PERSONA_ERAS.findIndex((e) => e.id === activeEra);
      const toIdx = PERSONA_ERAS.findIndex((e) => e.id === eraId);
      if (toIdx === -1) return;

      setDirection(toIdx >= fromIdx ? 1 : -1);
      setActiveEra(eraId);
      setHoveredEra(null);
      playWalkChime(sfxEnabled);

      stageScrollRef.current?.scrollTo({ top: 0 });
      walkLockUntilRef.current = Date.now() + 750;

      if (walkTimerRef.current !== null) {
        window.clearTimeout(walkTimerRef.current);
      }
      setIsWalking(true);
      walkTimerRef.current = window.setTimeout(() => {
        setIsWalking(false);
        walkTimerRef.current = null;
      }, 720);
    },
    [activeEra, sfxEnabled]
  );

  useEffect(() => {
    return () => {
      if (walkTimerRef.current !== null) {
        window.clearTimeout(walkTimerRef.current);
      }
    };
  }, []);

  // Keyboard shortcuts: 1-5 navigate, Arrows / [ ] step, Esc returns to Menu, D toggles Dark Mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (document.querySelector('[role="dialog"]')) return;

      const idx = PERSONA_ERAS.findIndex((item) => item.id === activeEra);

      if (e.key >= '1' && e.key <= '5') {
        const targetEra = PERSONA_ERAS[Number(e.key) - 1];
        if (targetEra) walkToEra(targetEra.id);
      } else if (e.key === ']') {
        const next = PERSONA_ERAS[(idx + 1) % PERSONA_ERAS.length];
        walkToEra(next.id);
      } else if (e.key === '[') {
        const prev = PERSONA_ERAS[(idx - 1 + PERSONA_ERAS.length) % PERSONA_ERAS.length];
        walkToEra(prev.id);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        if (idx < PERSONA_ERAS.length - 1) {
          e.preventDefault();
          walkToEra(PERSONA_ERAS[idx + 1].id);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        if (idx > 0) {
          e.preventDefault();
          walkToEra(PERSONA_ERAS[idx - 1].id);
        }
      } else if (e.key === 'Escape' && activeEra !== 'p1') {
        walkToEra('p1');
      } else if (
        (e.key === 'd' || e.key === 'D') &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey
      ) {
        toggleDark();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeEra, toggleDark, walkToEra]);

  const handleStageWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (document.querySelector('[role="dialog"]')) return;
    if (Date.now() < walkLockUntilRef.current) return;
    if (Math.abs(e.deltaY) < 18) return;

    const el = stageScrollRef.current;
    if (el && el.scrollHeight > el.clientHeight + 6) {
      const atTop = el.scrollTop <= 4;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 4;
      if (e.deltaY > 0 && !atBottom) return;
      if (e.deltaY < 0 && !atTop) return;
    }

    const idx = PERSONA_ERAS.findIndex((item) => item.id === activeEra);
    if (e.deltaY > 0 && idx < PERSONA_ERAS.length - 1) {
      walkToEra(PERSONA_ERAS[idx + 1].id);
    } else if (e.deltaY < 0 && idx > 0) {
      walkToEra(PERSONA_ERAS[idx - 1].id);
    }
  };

  const activeIndex = PERSONA_ERAS.findIndex((e) => e.id === activeEra);
  const currentMeta = PERSONA_ERAS[activeIndex] ?? PERSONA_ERAS[0];
  const scrollPercent = Math.round((activeIndex / (PERSONA_ERAS.length - 1)) * 100);
  const pillStyle = (isDark ? TOP_PILL_DARK : TOP_PILL_LIGHT)[activeEra];
  const currentModeLabel = isDark ? currentMeta.darkModeLabel : currentMeta.dayModeLabel;
  const flashHex = isDark ? currentMeta.darkAccentHex : currentMeta.dayAccentHex;
  const curveSide = CURVE_SIDE[activeEra];

  return (
    <div
      onWheel={handleStageWheel}
      className="relative h-screen w-screen overflow-hidden select-none sm:select-auto"
    >
      <PersonaBackdrop activeEra={activeEra} isDark={isDark} />

      {/* Brief World-Shift Flash when entering/exiting Persona Dark Mode */}
      <AnimatePresence>
        {themeFlashKey > 0 && !prefersReducedMotion && (
          <motion.div
            key={themeFlashKey}
            aria-hidden="true"
            initial={{ opacity: 0.45 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.36, ease: 'easeOut' }}
            className="pointer-events-none fixed inset-0 z-30"
            style={{
              background: `radial-gradient(circle at 50% 45%, ${flashHex}55 0%, ${
                isDark ? '#020608cc' : '#ffffffaa'
              } 100%)`,
            }}
          />
        )}
      </AnimatePresence>

      {/* Top HUD Bar: Section Badge + Dark Mode Toggle + 5-Diamond Corridor Waypoints */}
      <header className="pointer-events-none fixed left-3 right-3 top-3 z-40 flex flex-wrap items-center justify-between gap-2 sm:left-5 sm:right-5 sm:top-4">
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => walkToEra('p1')}
            className={`flex items-center gap-2.5 px-3.5 py-1.5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 ${pillStyle}`}
          >
            <span className="font-display text-base font-black italic tracking-wider">
              {portfolioIdentity.monogram}
            </span>
            <span className="font-mono text-[0.65rem] font-bold uppercase tracking-widest opacity-90">
              {currentMeta.navLabel.toUpperCase()} · {currentModeLabel}
            </span>
          </button>

          {activeEra !== 'p1' && (
            <button
              type="button"
              onClick={() => walkToEra('p1')}
              className={`inline-flex items-center gap-1 px-3 py-1.5 font-mono text-[0.65rem] font-extrabold uppercase tracking-wider backdrop-blur-md transition-all hover:-translate-y-0.5 ${pillStyle}`}
            >
              <FiArrowUp size={12} />
              <span>MENU</span>
            </button>
          )}
        </div>

        <nav
          aria-label="3D Pathway Waypoints and World Theme"
          className="pointer-events-auto flex flex-wrap items-center gap-2"
        >
          {isWalking && (
            <span
              className={`hidden items-center gap-2 px-3 py-1 font-mono text-[0.62rem] font-extrabold uppercase tracking-widest backdrop-blur-md sm:inline-flex ${pillStyle}`}
            >
              <span className="h-2 w-2 animate-ping rounded-full bg-current" />
              <span>WALKING → {currentMeta.navLabel.toUpperCase()}</span>
            </span>
          )}

          <button
            type="button"
            onClick={toggleDark}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to Daylight Mode' : 'Enable Persona Dark Mode'}
            title="Toggle Dark Mode (Shortcut: D)"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[0.65rem] font-extrabold uppercase tracking-wider backdrop-blur-md transition-all hover:-translate-y-0.5 ${pillStyle}`}
          >
            {isDark ? <FiSun size={13} /> : <FiMoon size={13} />}
            <span>{isDark ? currentMeta.darkModeLabel : 'DARK MODE'}</span>
          </button>

          <div
            className={`flex items-center gap-1.5 px-2.5 py-1.5 backdrop-blur-md transition-all duration-300 ${pillStyle}`}
          >
            {PERSONA_ERAS.map((era, idx) => {
              const isActive = era.id === activeEra;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => walkToEra(era.id)}
                  aria-label={`Walk to ${era.navLabel}`}
                  aria-current={isActive ? 'step' : undefined}
                  title={`[${idx + 1}] ${era.navLabel} · ${
                    isDark ? era.darkModeLabel : era.dayModeLabel
                  }`}
                  className={`group flex items-center gap-1.5 px-2 py-0.5 font-mono text-[0.65rem] font-extrabold tracking-wider transition-all ${
                    isActive ? 'scale-105 opacity-100' : 'opacity-55 hover:opacity-95'
                  }`}
                >
                  <span
                    className={`inline-block h-2 w-2 rotate-45 border border-current transition-transform ${
                      isActive ? 'scale-125 bg-current' : 'bg-transparent group-hover:scale-110'
                    }`}
                  />
                  <span>{era.indexLabel}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Locked 3D Perspective Stage */}
      <main
        className="relative z-10 h-full w-full"
        style={{ perspective: '1200px' }}
      >
        <div
          ref={stageScrollRef}
          className="flex h-full w-full flex-col overflow-y-auto overflow-x-hidden px-0 pb-24 pt-16"
        >
          <div className="relative my-auto w-full">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={activeEra}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: direction >= 0 ? 0.86 : 1.12,
                        x: direction >= 0 ? curveSide * 44 : -curveSide * 44,
                        y: direction >= 0 ? 22 : -22,
                      }
                }
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: 0,
                  y: 0,
                  transition: {
                    duration: prefersReducedMotion ? 0.15 : 0.36,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0, pointerEvents: 'none', transition: { duration: 0.12 } }
                    : {
                        opacity: 0,
                        scale: direction >= 0 ? 1.12 : 0.86,
                        x: direction >= 0 ? -curveSide * 44 : curveSide * 44,
                        y: direction >= 0 ? -18 : 18,
                        pointerEvents: 'none',
                        transition: {
                          duration: 0.22,
                          ease: [0.4, 0, 1, 1],
                        },
                      }
                }
                className="w-full"
              >
                {activeEra === 'p1' && (
                  <Era1Hero
                    activeEra={activeEra}
                    hoveredEra={hoveredEra}
                    onHoverEra={setHoveredEra}
                    onWalkToEra={walkToEra}
                    sfxEnabled={sfxEnabled}
                    isDark={isDark}
                  />
                )}
                {activeEra === 'p2' && (
                  <Era2Projects onWalkToEra={walkToEra} isDark={isDark} />
                )}
                {activeEra === 'p3' && <Era3About isDark={isDark} />}
                {activeEra === 'p4' && <Era4Experience isDark={isDark} />}
                {activeEra === 'p5' && (
                  <Era5Contact onWalkToEra={walkToEra} isDark={isDark} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>

      <PersonaGameGuide
        activeEra={activeEra}
        hoveredEra={hoveredEra}
        scrollPercent={scrollPercent}
        sfxEnabled={sfxEnabled}
        onToggleSfx={() => setSfxEnabled((prev) => !prev)}
        onWalkToEra={walkToEra}
        isDark={isDark}
        onToggleDark={toggleDark}
      />
    </div>
  );
}
