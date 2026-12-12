'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { navItems, portfolioIdentity } from '@/lib/portfolio-data';

export default function P3Navigation() {
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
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

  return (
    <header className="fixed left-3 top-3 z-50 sm:left-5 sm:top-4">
      <div className="flex items-center gap-2">
        {/* Monogram Badge */}
        <a
          href="#home"
          className="p3-clip-slant-both flex items-center gap-2 border border-[var(--p3-accent)]/60 bg-[var(--p3-primary)] px-4 py-2 font-display text-lg font-black italic tracking-wider text-white shadow-[4px_4px_0px_var(--p3-shadow)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p3-accent)]"
        >
          <span>{portfolioIdentity.monogram}</span>
        </a>

        {/* Desktop P3R Slanted Command Rail */}
        <nav
          aria-label="Primary navigation"
          className="p3-panel p3-clip-slant-both hidden items-center gap-1 px-4 py-1.5 lg:flex"
        >
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className="relative px-3.5 py-1.5 font-display text-sm font-bold italic tracking-[0.14em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p3-accent)]"
              >
                {isActive && (
                  <motion.span
                    layoutId="p3-active-nav"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="p3-clip-slant-both absolute inset-0 bg-[var(--p3-accent)]"
                  />
                )}
                <span
                  className={`relative z-10 ${
                    isActive
                      ? 'text-[var(--p3-selection-ink)]'
                      : 'text-p3-ink/85 hover:text-p3-accent'
                  }`}
                >
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="p3-panel p3-clip-slant-both flex items-center gap-1.5 px-3.5 py-2 font-mono text-xs font-bold tracking-widest text-p3-ink transition hover:border-[var(--p3-accent)] hover:text-p3-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p3-accent)] lg:hidden"
        >
          {mobileOpen ? <FiX size={16} /> : <FiMenu size={16} />}
          <span>MENU</span>
        </button>
      </div>

      {/* Mobile Command Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="p3-panel p3-clip-card mt-2.5 w-64 p-4 lg:hidden"
          >
            <p className="mb-2 border-b border-[var(--p3-border)] pb-2 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-p3-accent">
              COMMAND // NAVIGATE
            </p>
            <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`p3-clip-slant px-3 py-2 font-display text-lg font-extrabold italic tracking-wider transition ${
                      isActive
                        ? 'bg-[var(--p3-accent)] text-[var(--p3-selection-ink)]'
                        : 'text-p3-ink hover:bg-[var(--p3-primary)]/40'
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
              className="p3-clip-slant mt-3 w-full border border-[var(--p3-border)] bg-[var(--p3-surface-2)] px-3 py-2 text-left font-mono text-[0.7rem] font-bold uppercase tracking-[0.2em] text-p3-accent"
            >
              {isDarkHour ? '▸ SWITCH: VELVET BLUE' : '▸ SWITCH: DARK HOUR'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
