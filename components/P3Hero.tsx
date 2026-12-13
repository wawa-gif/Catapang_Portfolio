'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiLayers } from 'react-icons/fi';
import { portfolioIdentity } from '@/lib/portfolio-data';

export default function P3Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:px-10 lg:pb-24 lg:pt-28"
    >
      <div className="mx-auto grid w-full max-w-6xl items-start gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
        {/* Left Column: Sharp P3R Graphic Lockup */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start"
        >
          <div className="p3-white-box mb-5 inline-flex items-center gap-2 px-4 py-1.5 font-mono text-[0.7rem] font-extrabold uppercase tracking-[0.22em]">
            <span className="h-2 w-2 rotate-45 bg-[var(--p3-crimson)]" />
            <span>{portfolioIdentity.roleBadge}</span>
          </div>

          <h1 className="font-display text-6xl font-black italic uppercase leading-[0.84] tracking-tight sm:text-7xl lg:text-[6rem]">
            <span className="p3-outline-title block text-white">
              {portfolioIdentity.firstName}
            </span>
            <span className="p3-text-shadow mt-1 block text-[var(--p3-accent)]">
              {portfolioIdentity.lastName}
            </span>
          </h1>

          <h2 className="mt-6 max-w-xl font-sans text-xl font-semibold leading-snug text-white drop-shadow-[1px_2px_0_rgba(6,11,36,0.75)] sm:text-2xl">
            {portfolioIdentity.headline}
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-p3-muted drop-shadow-[1px_1px_0_rgba(6,11,36,0.6)] sm:text-lg">
            {portfolioIdentity.intro}
          </p>

          {/* Availability Tags */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            {portfolioIdentity.availabilityPills.map((pill) => (
              <span
                key={pill}
                className="p3-clip-slant-both border border-[var(--p3-border)] bg-[var(--p3-surface)] px-4 py-1.5 font-mono text-xs font-medium tracking-wide text-white shadow-[3px_3px_0px_var(--p3-shadow)]"
              >
                {pill}
              </span>
            ))}
          </div>

          {/* P3R Wedge Command Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="p3-wedge group inline-flex items-center gap-2.5 bg-[var(--p3-white)] px-7 py-3 font-display text-xl font-black italic uppercase tracking-wider text-[var(--p3-crimson)] shadow-[5px_5px_0px_var(--p3-black)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p3-accent)]"
            >
              <span className="p3-slash-text">{'EXPLORE PROJECTS'}</span>
              <FiArrowRight className="text-[var(--p3-black)] transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#about"
              className="p3-clip-slant-both inline-flex items-center gap-2 border border-[var(--p3-border)] bg-[var(--p3-surface-2)] px-6 py-3 font-display text-lg font-bold italic uppercase tracking-wider text-white shadow-[4px_4px_0px_var(--p3-shadow)] transition hover:border-[var(--p3-white)] hover:text-p3-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p3-accent)]"
            >
              <FiLayers size={16} />
              <span>VIEW STATUS</span>
            </a>

            <a
              href="#contact"
              className="px-3 py-2 font-mono text-xs font-bold uppercase tracking-[0.22em] text-white underline decoration-[var(--p3-accent)] underline-offset-4 transition hover:text-p3-accent"
            >
              CONTACT →
            </a>
          </div>
        </motion.div>

        {/* Right Column: Compact Tactical Dossier Card (anchored lower-right to leave title-screen silhouettes visible) */}
        <motion.aside
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="p3-panel p3-clip-card relative overflow-hidden p-5 sm:p-6 lg:mt-24 lg:self-end"
        >
          <div className="mb-5 flex items-center justify-between border-b border-[var(--p3-border)] pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center bg-[var(--p3-crimson)] font-mono text-xs font-black text-white shadow-[2px_2px_0_var(--p3-black)]">
                00
              </span>
              <div>
                <p className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.26em] text-p3-accent">
                  SEES // PROFILE DOSSIER
                </p>
                <p className="font-display text-lg font-extrabold italic uppercase tracking-wide text-white">
                  CURRENT FOCUS
                </p>
              </div>
            </div>

            <svg viewBox="0 0 48 48" className="h-9 w-9 text-p3-accent" aria-hidden="true">
              <polygon
                points="24,3 45,24 24,45 3,24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <circle cx="24" cy="24" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="24" cy="24" r="3.5" fill="var(--p3-crimson)" />
            </svg>
          </div>

          <p className="font-display text-2xl font-bold italic leading-tight text-white sm:text-[1.75rem]">
            {portfolioIdentity.dossierFocus}
          </p>

          <div className="mt-6 grid gap-4 border-t border-[var(--p3-border)] pt-5 sm:grid-cols-2">
            <div>
              <span className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.24em] text-p3-accent">
                LOCATION
              </span>
              <p className="mt-1 font-sans text-sm font-semibold text-white">
                {portfolioIdentity.location}
              </p>
            </div>

            <div>
              <span className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.24em] text-p3-accent">
                EXPERIENCE
              </span>
              <p className="mt-1 font-sans text-sm font-semibold text-white">
                {portfolioIdentity.experienceSummary}
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3 border-t border-[var(--p3-border)] pt-4">
            <div>
              <div className="mb-1 flex justify-between font-mono text-[0.65rem] font-bold tracking-[0.2em]">
                <span className="text-p3-muted">DESIGN RHYTHM</span>
                <span className="text-p3-accent">92 / 100</span>
              </div>
              <div className="h-2 w-full overflow-hidden bg-black/50">
                <motion.div
                  initial={prefersReducedMotion ? { width: '92%' } : { width: 0 }}
                  animate={{ width: '92%' }}
                  transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-[var(--p3-accent)]"
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex justify-between font-mono text-[0.65rem] font-bold tracking-[0.2em]">
                <span className="text-p3-muted">SYSTEMS ENGINEERING</span>
                <span className="text-white">88 / 100</span>
              </div>
              <div className="h-2 w-full overflow-hidden bg-black/50">
                <motion.div
                  initial={prefersReducedMotion ? { width: '88%' } : { width: 0 }}
                  animate={{ width: '88%' }}
                  transition={{ duration: 0.9, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-[var(--p3-crimson)]"
                />
              </div>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
