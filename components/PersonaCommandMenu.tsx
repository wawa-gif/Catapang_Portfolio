'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FiChevronDown, FiMenu, FiX } from 'react-icons/fi';
import { EraId, PERSONA_ERAS, portfolioIdentity } from '@/lib/portfolio-data';
import { playHoverTick } from '@/lib/ui-sfx';

const ERA_MENU_THEME: Record<
  EraId,
  {
    statusCard: string;
    eraBadge: string;
    cursorClass: string;
    activeText: string;
    idleText: string;
    progressTrack: string;
    progressFill: string;
    mobileBar: string;
    mobileDrawer: string;
  }
> = {
  p1: {
    statusCard: 'border-2 border-[#9aa8d6] bg-[#0d0a1a]/92 text-[#f4f7ff] shadow-[4px_4px_0_#04030c]',
    eraBadge: 'border border-[#38f2c8] bg-[#15102b] text-[#38f2c8]',
    cursorClass: 'border-2 border-[#f4f7ff] bg-[#38f2c8] shadow-[4px_4px_0_#04030c]',
    activeText: 'text-[#0d0a1a]',
    idleText: 'text-[#c2cbe8] hover:text-[#38f2c8]',
    progressTrack: 'bg-[#15102b]',
    progressFill: 'bg-[#38f2c8]',
    mobileBar: 'border-2 border-[#9aa8d6] bg-[#0d0a1a]/92 text-[#f4f7ff]',
    mobileDrawer: 'border-2 border-[#9aa8d6] bg-[#0d0a1a]/95 text-[#f4f7ff]',
  },
  p2: {
    statusCard: 'p2-bevel border border-[#e6b84c]/75 bg-[#1a0710]/94 text-[#fff5e4] shadow-[4px_4px_0_#070208]',
    eraBadge: 'bg-[#c41e3a] text-[#fff5e4]',
    cursorClass: 'p2-bevel border border-[#fff5e4] bg-[#e6b84c] shadow-[4px_4px_0_#070208]',
    activeText: 'text-[#1a0710]',
    idleText: 'text-[#f0d8b0] hover:text-[#e6b84c]',
    progressTrack: 'bg-[#0c0410]',
    progressFill: 'bg-[#e6b84c]',
    mobileBar: 'border border-[#e6b84c]/75 bg-[#1a0710]/92 text-[#fff5e4]',
    mobileDrawer: 'border border-[#e6b84c]/75 bg-[#1a0710]/95 text-[#fff5e4]',
  },
  p3: {
    statusCard: 'p3-clip-card border border-[#2ceeff]/60 bg-[#04158a]/92 text-white shadow-[5px_5px_0_#040712]',
    eraBadge: 'bg-[#e60012] text-white',
    cursorClass: 'p3-wedge bg-white shadow-[4px_4px_0_#ff3b8d]',
    activeText: 'text-[#e60012]',
    idleText: 'text-[#8af8ff] hover:text-white',
    progressTrack: 'bg-black/55',
    progressFill: 'bg-[#2ceeff]',
    mobileBar: 'border border-[#2ceeff]/60 bg-[#04158a]/92 text-white',
    mobileDrawer: 'border border-[#2ceeff]/60 bg-[#04158a]/95 text-white',
  },
  p4: {
    statusCard: 'border-[3px] border-[#0a0a0c] bg-white text-[#0a0a0c] shadow-[5px_5px_0_#0a0a0c]',
    eraBadge: 'bg-[#0a0a0c] text-[#ffe600]',
    cursorClass: 'border-2 border-white bg-[#0a0a0c] shadow-[4px_4px_0_#0a0a0c]',
    activeText: 'text-[#ffe600]',
    idleText: 'text-[#0a0a0c]/85 hover:text-[#0a0a0c]',
    progressTrack: 'bg-[#0a0a0c]/20',
    progressFill: 'bg-[#0a0a0c]',
    mobileBar: 'border-[3px] border-[#0a0a0c] bg-[#ffe600]/95 text-[#0a0a0c]',
    mobileDrawer: 'border-[3px] border-[#0a0a0c] bg-[#ffe600] text-[#0a0a0c]',
  },
  p5: {
    statusCard: 'p5-jagged border-2 border-white bg-[#08080a]/95 text-white shadow-[5px_5px_0_#e60012]',
    eraBadge: 'bg-[#e60012] text-white',
    cursorClass: 'p5-jagged-btn border-r-4 border-[#e60012] bg-white shadow-[4px_4px_0_#08080a]',
    activeText: 'text-[#08080a]',
    idleText: 'text-white/85 hover:text-white',
    progressTrack: 'bg-white/20',
    progressFill: 'bg-[#e60012]',
    mobileBar: 'border-2 border-white bg-[#08080a]/95 text-white',
    mobileDrawer: 'border-2 border-white bg-[#08080a]/95 text-white',
  },
};

const STAGGER = ['ml-0', 'ml-2', 'ml-4', 'ml-2', 'ml-0'];

export default function PersonaCommandMenu({
  activeEra,
  hoveredEra,
  onHoverEra,
  onWalkToEra,
  scrollPercent,
  sfxEnabled,
}: {
  activeEra: EraId;
  hoveredEra: EraId | null;
  onHoverEra: (era: EraId | null) => void;
  onWalkToEra: (era: EraId) => void;
  scrollPercent: number;
  sfxEnabled: boolean;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const activeIndex = PERSONA_ERAS.findIndex((e) => e.id === activeEra);
  const currentMeta = PERSONA_ERAS[activeIndex] ?? PERSONA_ERAS[0];
  const nextMeta = PERSONA_ERAS[(activeIndex + 1) % PERSONA_ERAS.length];
  const theme = ERA_MENU_THEME[activeEra];
  const highlightedId = hoveredEra ?? activeEra;

  return (
    <>
      {/* Desktop Left-Side Interactive Persona Command Menu */}
      <aside
        aria-label="Persona Path Command Menu"
        className="fixed left-4 top-6 z-40 hidden w-52 flex-col items-start lg:flex xl:left-6"
      >
        {/* Era & Path Status Plaque */}
        <button
          type="button"
          onClick={() => onWalkToEra('p1')}
          className={`mb-7 w-full p-3.5 text-left transition-all duration-500 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${theme.statusCard}`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-lg font-black italic tracking-wider">
              {portfolioIdentity.monogram} // PH
            </span>
            <span className={`px-2 py-0.5 font-mono text-[0.6rem] font-extrabold uppercase ${theme.eraBadge}`}>
              {currentMeta.gameLabel}
            </span>
          </div>
          <p className="mt-1.5 font-mono text-[0.65rem] font-bold uppercase tracking-widest opacity-85">
            {currentMeta.locationName}
          </p>
          <div className={`mt-2.5 h-1.5 w-full overflow-hidden ${theme.progressTrack}`}>
            <div
              className={`h-full transition-all duration-300 ${theme.progressFill}`}
              style={{ width: `${Math.max(8, scrollPercent)}%` }}
            />
          </div>
        </button>

        {/* Tilted Interactive Command Stack */}
        <nav
          className="flex -rotate-6 flex-col items-start gap-1"
          onMouseLeave={() => onHoverEra(null)}
        >
          {PERSONA_ERAS.map((era, idx) => {
            const isHighlighted = highlightedId === era.id;
            return (
              <button
                key={era.id}
                type="button"
                onMouseEnter={() => {
                  if (hoveredEra !== era.id) playHoverTick(sfxEnabled);
                  onHoverEra(era.id);
                }}
                onFocus={() => onHoverEra(era.id)}
                onBlur={() => onHoverEra(null)}
                onClick={() => onWalkToEra(era.id)}
                className={`group relative inline-flex items-center px-5 py-1 text-left font-display text-[1.95rem] font-black italic uppercase leading-none tracking-tight transition-transform duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                  STAGGER[idx] ?? ''
                } ${isHighlighted ? 'z-10 scale-110' : 'hover:scale-105'}`}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="persona-menu-cursor"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 480, damping: 32 }
                    }
                    className={`pointer-events-none absolute -inset-x-2 -inset-y-0.5 transition-colors duration-300 ${theme.cursorClass}`}
                  />
                )}
                <span
                  className={`relative z-10 mr-1.5 font-mono text-xs not-italic opacity-75 ${
                    isHighlighted ? theme.activeText : theme.idleText
                  }`}
                >
                  {era.numeral}.
                </span>
                <span
                  className={`relative z-10 transition-colors ${
                    isHighlighted ? theme.activeText : theme.idleText
                  }`}
                >
                  {era.navLabel}
                </span>
              </button>
            );
          })}
        </nav>

        <p
          className={`mt-7 font-mono text-[0.62rem] font-bold uppercase tracking-[0.2em] opacity-75 ${
            activeEra === 'p4' ? 'text-[#0a0a0c]' : 'text-white'
          }`}
        >
          KEYS 1–5 · WALK PATH
        </p>
      </aside>

      {/* Mobile / Tablet Adaptive Top Command Bar */}
      <header className="fixed inset-x-0 top-0 z-50 px-3 py-2.5 lg:hidden">
        <div
          className={`mx-auto flex max-w-5xl items-center justify-between px-3.5 py-2 backdrop-blur-md transition-all duration-500 ${theme.mobileBar}`}
        >
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onWalkToEra('p1')}
              className="font-display text-lg font-black italic tracking-wider"
            >
              {portfolioIdentity.monogram}
            </button>
            <span className={`px-2 py-0.5 font-mono text-[0.62rem] font-extrabold uppercase ${theme.eraBadge}`}>
              {currentMeta.gameLabel}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onWalkToEra(nextMeta.id)}
              className="inline-flex items-center gap-1 border border-current/35 px-2.5 py-1 font-mono text-[0.65rem] font-bold uppercase tracking-wider"
            >
              <span>NEXT</span>
              <FiChevronDown size={13} />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close path menu' : 'Open path menu'}
              className="inline-flex items-center gap-1 px-2 py-1 font-mono text-xs font-bold uppercase"
            >
              {mobileOpen ? <FiX size={16} /> : <FiMenu size={16} />}
              <span>MENU</span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className={`mx-auto mt-2 max-w-5xl p-4 shadow-xl ${theme.mobileDrawer}`}
            >
              <nav className="flex flex-col gap-1.5" aria-label="Mobile Path Navigation">
                {PERSONA_ERAS.map((era) => {
                  const isActive = era.id === activeEra;
                  return (
                    <button
                      key={era.id}
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onWalkToEra(era.id);
                      }}
                      className={`flex items-center justify-between px-3 py-2 text-left font-display text-xl font-black italic uppercase tracking-wider ${
                        isActive ? `${theme.cursorClass} ${theme.activeText}` : theme.idleText
                      }`}
                    >
                      <span>
                        {era.numeral}. {era.navLabel}
                      </span>
                      <span className="font-mono text-[0.65rem] not-italic opacity-80">
                        {era.locationName}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
