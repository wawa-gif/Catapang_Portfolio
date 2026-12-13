'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { EraId, PERSONA_ERAS, portfolioIdentity } from '@/lib/portfolio-data';

const ERA_HEADER_STYLES: Record<
  EraId,
  {
    shell: string;
    badge: string;
    linkIdle: string;
    linkActive: string;
    mobilePanel: string;
  }
> = {
  p1: {
    shell: 'border-2 border-[#9aa8d6] bg-[#0d0a1a]/92 text-[#f4f7ff] shadow-[4px_4px_0_#04030c]',
    badge: 'border border-[#38f2c8]/70 bg-[#15102b] text-[#38f2c8]',
    linkIdle: 'text-[#c2cbe8] hover:text-[#38f2c8]',
    linkActive: 'bg-[#38f2c8] text-[#0d0a1a]',
    mobilePanel: 'border-2 border-[#9aa8d6] bg-[#0d0a1a]/95 text-[#f4f7ff]',
  },
  p2: {
    shell: 'border border-[#e6b84c]/70 bg-[#1a0710]/92 text-[#fff5e4] shadow-[4px_4px_0_#0a0308]',
    badge: 'border border-[#e6b84c] bg-[#c41e3a] text-[#fff5e4]',
    linkIdle: 'text-[#f0d8b0] hover:text-[#e6b84c]',
    linkActive: 'bg-[#e6b84c] text-[#1a0710]',
    mobilePanel: 'border border-[#e6b84c]/70 bg-[#1a0710]/95 text-[#fff5e4]',
  },
  p3: {
    shell: 'border border-[#2ceeff]/60 bg-[#04158a]/90 text-white shadow-[5px_5px_0_#040712]',
    badge: 'bg-[#e60012] text-white',
    linkIdle: 'text-[#8af8ff] hover:text-white',
    linkActive: 'bg-white text-[#e60012]',
    mobilePanel: 'border border-[#2ceeff]/60 bg-[#04158a]/95 text-white',
  },
  p4: {
    shell: 'border-[3px] border-[#0a0a0c] bg-[#ffe600]/95 text-[#0a0a0c] shadow-[5px_5px_0_#0a0a0c]',
    badge: 'bg-[#0a0a0c] text-[#ffe600]',
    linkIdle: 'text-[#0a0a0c]/80 hover:text-[#0a0a0c]',
    linkActive: 'bg-[#0a0a0c] text-[#ffe600]',
    mobilePanel: 'border-[3px] border-[#0a0a0c] bg-[#ffe600] text-[#0a0a0c]',
  },
  p5: {
    shell: 'border-2 border-white bg-[#08080a]/95 text-white shadow-[5px_5px_0_#e60012]',
    badge: 'bg-[#e60012] text-white',
    linkIdle: 'text-white/80 hover:text-[#ff3b4e]',
    linkActive: 'bg-white text-[#08080a]',
    mobilePanel: 'border-2 border-white bg-[#08080a]/95 text-white',
  },
};

export default function PersonaHeader({ activeEra }: { activeEra: EraId }) {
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

  const currentEraMeta = PERSONA_ERAS.find((e) => e.id === activeEra) ?? PERSONA_ERAS[0];
  const style = ERA_HEADER_STYLES[activeEra];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 py-3 sm:px-6">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 backdrop-blur-md transition-all duration-500 ${style.shell}`}
      >
        <div className="flex items-center gap-3">
          <a
            href="#p1-home"
            className="font-display text-xl font-black italic tracking-widest transition-transform hover:scale-105"
          >
            {portfolioIdentity.monogram}
          </a>
          <span
            className={`px-2.5 py-0.5 font-mono text-[0.65rem] font-bold uppercase tracking-widest transition-colors duration-500 ${style.badge}`}
          >
            {currentEraMeta.gameLabel} · {currentEraMeta.year}
          </span>
        </div>

        {/* Desktop Era Links */}
        <nav aria-label="Persona Era Navigation" className="hidden items-center gap-1 md:flex">
          {PERSONA_ERAS.map((era) => {
            const isActive = era.id === activeEra;
            return (
              <a
                key={era.id}
                href={`#${era.sectionId}`}
                className={`relative px-3 py-1 font-display text-sm font-extrabold italic uppercase tracking-wider transition-colors ${
                  isActive ? style.linkActive : style.linkIdle
                }`}
              >
                <span className="mr-1 font-mono text-[0.65rem] opacity-75">{era.numeral}.</span>
                <span>{era.navLabel}</span>
              </a>
            );
          })}
        </nav>

        {/* Mobile Drawer Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider md:hidden"
        >
          {mobileOpen ? <FiX size={16} /> : <FiMenu size={16} />}
          <span>MENU</span>
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className={`mx-auto mt-2 max-w-6xl p-4 shadow-xl md:hidden ${style.mobilePanel}`}
          >
            <nav className="flex flex-col gap-1.5" aria-label="Mobile Persona Era Navigation">
              {PERSONA_ERAS.map((era) => {
                const isActive = era.id === activeEra;
                return (
                  <a
                    key={era.id}
                    href={`#${era.sectionId}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-3 py-2 font-display text-lg font-black italic uppercase tracking-wider ${
                      isActive ? style.linkActive : style.linkIdle
                    }`}
                  >
                    <span>
                      {era.numeral}. {era.navLabel}
                    </span>
                    <span className="font-mono text-[0.65rem] opacity-75">
                      {era.gameLabel}
                    </span>
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
