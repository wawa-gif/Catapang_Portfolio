'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { portfolioIdentity } from '@/lib/portfolio-data';

function PhilemonButterfly() {
  return (
    <svg viewBox="0 0 64 48" className="h-10 w-12 text-[#38f2c8]" aria-hidden="true">
      <path
        d="M32,22 C24,8 8,4 6,16 C4,26 18,30 30,26 C18,30 12,40 20,44 C26,46 30,36 32,28 C34,36 38,46 44,44 C52,40 46,30 34,26 C46,30 60,26 58,16 C56,4 40,8 32,22 Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="2"
      />
      <line x1="32" y1="14" x2="32" y2="38" stroke="#f4f7ff" strokeWidth="2" />
    </svg>
  );
}

export default function Era1Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="p1-home"
      className="relative flex min-h-[92vh] items-center px-4 pb-16 pt-28 sm:px-6 lg:px-10"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
        {/* Left: PS1 Revelations: Persona RPG Dialog Window */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="p1-window p-6 sm:p-9"
        >
          <div className="mb-5 flex items-center justify-between border-b border-[#9aa8d6]/40 pb-3">
            <div className="flex items-center gap-3">
              <span className="border border-[#38f2c8] bg-[#38f2c8]/15 px-2.5 py-0.5 font-mono text-[0.7rem] font-bold uppercase tracking-[0.22em] text-[#38f2c8]">
                ERA I // PERSONA 1 · 1996
              </span>
              <span className="hidden font-mono text-xs text-[#9aa8d6] sm:inline">
                {portfolioIdentity.roleBadge}
              </span>
            </div>
            <PhilemonButterfly />
          </div>

          <h1 className="font-display text-5xl font-black uppercase leading-[0.88] tracking-tight text-[#f4f7ff] sm:text-7xl lg:text-[5.25rem]">
            <span className="block">{portfolioIdentity.firstName}</span>
            <span className="mt-1 block text-[#38f2c8]">{portfolioIdentity.lastName}</span>
          </h1>

          <h2 className="mt-5 max-w-xl font-sans text-lg font-medium leading-relaxed text-[#e2e8ff] sm:text-xl">
            {portfolioIdentity.headline}
          </h2>

          <p className="mt-3 max-w-xl font-serif text-base leading-relaxed text-[#b4c0e4]">
            {portfolioIdentity.intro}
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {portfolioIdentity.availabilityPills.map((pill) => (
              <span
                key={pill}
                className="border border-[#9aa8d6]/50 bg-[#080614]/80 px-3.5 py-1 font-mono text-xs text-[#38f2c8]"
              >
                {pill}
              </span>
            ))}
          </div>

          {/* Retro RPG Command Prompts */}
          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#9aa8d6]/30 pt-5 font-mono text-xs font-bold uppercase tracking-wider">
            <a
              href="#p2-projects"
              className="border-2 border-[#38f2c8] bg-[#38f2c8] px-4 py-2 text-[#0d0a1a] transition hover:bg-transparent hover:text-[#38f2c8]"
            >
              ▸ EXPLORE PROJECTS
            </a>
            <a
              href="#p3-about"
              className="border border-[#9aa8d6] bg-[#15102b] px-4 py-2 text-[#f4f7ff] transition hover:border-[#38f2c8] hover:text-[#38f2c8]"
            >
              ▸ ABOUT &amp; STATUS
            </a>
            <a
              href="#p5-contact"
              className="px-2 py-2 text-[#9aa8d6] underline underline-offset-4 transition hover:text-[#38f2c8]"
            >
              ▸ CONTACT
            </a>
          </div>
        </motion.div>

        {/* Right: Classic PS1 RPG Status Box */}
        <motion.aside
          initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="p1-window p-6 sm:p-7"
        >
          <div className="flex items-center justify-between border-b border-[#9aa8d6]/40 pb-3">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#38f2c8]">
              STATUS // DOSSIER
            </span>
            <span className="font-mono text-xs text-[#9aa8d6]">LV. 01</span>
          </div>

          <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-[#9aa8d6]">
            CURRENT FOCUS
          </p>
          <p className="mt-2 font-serif text-xl leading-snug text-[#f4f7ff] sm:text-2xl">
            {portfolioIdentity.dossierFocus}
          </p>

          <div className="mt-6 grid gap-4 border-t border-[#9aa8d6]/30 pt-4 sm:grid-cols-2">
            <div>
              <span className="font-mono text-[0.68rem] uppercase tracking-widest text-[#38f2c8]">
                LOCATION
              </span>
              <p className="mt-1 text-sm font-medium text-[#f4f7ff]">
                {portfolioIdentity.location}
              </p>
            </div>
            <div>
              <span className="font-mono text-[0.68rem] uppercase tracking-widest text-[#38f2c8]">
                EXPERIENCE
              </span>
              <p className="mt-1 text-sm font-medium text-[#f4f7ff]">
                {portfolioIdentity.experienceSummary}
              </p>
            </div>
          </div>

          {/* Retro Segmented Phosphor Bars */}
          <div className="mt-6 space-y-3 border-t border-[#9aa8d6]/30 pt-4 font-mono text-xs">
            <div>
              <div className="mb-1.5 flex justify-between text-[#b4c0e4]">
                <span>HP // DESIGN RHYTHM</span>
                <span className="text-[#38f2c8]">092 / 100</span>
              </div>
              <div className="grid grid-cols-10 gap-1">
                {Array.from({ length: 10 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-2.5 ${
                      idx < 9 ? 'bg-[#38f2c8]' : 'bg-[#38f2c8]/20'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex justify-between text-[#b4c0e4]">
                <span>SP // ENGINEERING</span>
                <span className="text-[#a78bfa]">088 / 100</span>
              </div>
              <div className="grid grid-cols-10 gap-1">
                {Array.from({ length: 10 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-2.5 ${
                      idx < 9 ? 'bg-[#a78bfa]' : 'bg-[#a78bfa]/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
