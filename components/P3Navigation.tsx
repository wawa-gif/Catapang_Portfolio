'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { navItems, portfolioIdentity } from '@/lib/portfolio-data';

const STAGGER_OFFSETS = ['ml-0', 'ml-2', 'ml-4', 'ml-6', 'ml-8'];

export default function P3Navigation({ activeSection }: { activeSection: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isDarkHour = mounted && resolvedTheme === 'dark-hour';
  const highlightedId = hoveredId ?? activeSection;

  return (
    <>
      {/* Desktop Left-Side Pause Menu Stack (Screen 38/96: -13° cascading tilt + white/magenta shard) */}
      <aside
        aria-label="Primary Persona 3 Reload navigation"
        className="fixed left-4 top-5 z-40 hidden flex-col items-start lg:flex xl:left-20"
      >
        {/* Crisp White Status Plate */}
        <a
          href="#home"
          className="p3-white-box mb-7 block px-4 py-2 transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p3-accent)]"
        >
          <p className="font-mono text-sm font-extrabold leading-none tracking-wider">
            {portfolioIdentity.monogram} // PH
          </p>
          <p className="mt-1 font-mono text-[0.62rem] font-semibold tracking-wide opacity-80">
            creative developer
          </p>
        </a>

        {/* -13° Cascading Command Column */}
        <nav
          className="flex -rotate-[13deg] flex-col items-start gap-0.5"
          onMouseLeave={() => setHoveredId(null)}
        >
          {navItems.map((item, idx) => {
            const isHighlighted = highlightedId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onMouseEnter={() => setHoveredId(item.id)}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
                className={`group relative inline-flex items-center px-5 py-0.5 font-display text-[1.95rem] font-black italic uppercase leading-[1.02] tracking-tight transition-transform duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p3-accent)] ${
                  STAGGER_OFFSETS[idx] ?? ''
                } ${isHighlighted ? 'z-10 scale-110' : 'hover:scale-105'}`}
              >
                {isHighlighted && (
                  <>
                    {/* Layer 1: Jagged Pink-Magenta / Crimson Accent Shard */}
                    <motion.span
                      layoutId="p3-active-shard"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 460, damping: 30 }
                      }
                      className="p3-shard-magenta absolute -inset-x-3 -inset-y-1 translate-x-1.5 translate-y-1 bg-[var(--p3-magenta)]"
                    />
                    {/* Layer 2: Crisp Skewed White Parallelogram */}
                    <motion.span
                      layoutId="p3-active-wedge"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 480, damping: 32 }
                      }
                      className="p3-wedge absolute -inset-x-2 -inset-y-0.5 bg-[var(--p3-white)]"
                    />
                  </>
                )}
                <span
                  className={`relative z-10 transition-colors ${
                    isHighlighted
                      ? 'text-[var(--p3-black)]'
                      : 'text-[var(--p3-ice)] drop-shadow-[2px_2px_0_rgba(5,8,15,0.9)] group-hover:text-white'
                  }`}
                >
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>
      </aside>

      {/* Mobile / Tablet Compact Top-Left Trigger */}
      <header className="fixed left-3 top-3 z-50 lg:hidden">
        <div className="flex items-center gap-2">
          <a
            href="#home"
            className="p3-white-box px-3 py-1.5 font-display text-lg font-black italic tracking-wider"
          >
            {portfolioIdentity.monogram}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="p3-panel p3-clip-slant-both flex items-center gap-1.5 px-3.5 py-2 font-mono text-xs font-bold tracking-widest text-p3-ink transition hover:border-[var(--p3-accent)] hover:text-p3-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p3-accent)]"
          >
            {mobileOpen ? <FiX size={16} /> : <FiMenu size={16} />}
            <span>MENU</span>
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="p3-panel p3-clip-card mt-2.5 w-64 p-5"
            >
              <p className="mb-3 border-b border-[var(--p3-border)] pb-2 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-p3-accent">
                COMMAND // NAVIGATE
              </p>
              <nav className="flex -rotate-6 flex-col gap-1.5" aria-label="Mobile navigation">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`px-3 py-1 font-display text-2xl font-black italic uppercase tracking-tight transition ${
                        isActive
                          ? 'p3-wedge bg-[var(--p3-white)] text-[var(--p3-black)]'
                          : 'text-[var(--p3-ice)] hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>
              <button
                type="button"
                onClick={() => setTheme(isDarkHour ? 'velvet' : 'dark-hour')}
                className="p3-clip-slant mt-4 w-full border border-[var(--p3-border)] bg-[var(--p3-surface-2)] px-3 py-2 text-left font-mono text-[0.7rem] font-bold uppercase tracking-[0.2em] text-p3-accent"
              >
                {isDarkHour ? '▸ SWITCH: VELVET BLUE' : '▸ SWITCH: DARK HOUR'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
