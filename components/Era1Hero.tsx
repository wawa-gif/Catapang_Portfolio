'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { EraId, PERSONA_ERAS, portfolioIdentity } from '@/lib/portfolio-data';
import { playHoverTick } from '@/lib/ui-sfx';

function PhilemonButterfly() {
  return (
    <svg viewBox="0 0 64 48" className="h-9 w-11 shrink-0 text-[#38f2c8]" aria-hidden="true">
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

export default function Era1Hero({
  activeEra,
  hoveredEra,
  onHoverEra,
  onWalkToEra,
  sfxEnabled,
}: {
  activeEra: EraId;
  hoveredEra: EraId | null;
  onHoverEra: (era: EraId | null) => void;
  onWalkToEra: (era: EraId) => void;
  sfxEnabled: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const highlightedId = hoveredEra ?? activeEra;

  return (
    <section
      id="p1-home"
      className="relative flex min-h-[92vh] items-center px-4 pb-16 pt-24 sm:px-6 lg:px-10"
    >
      <div className="mx-auto grid w-full max-w-6xl items-stretch gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        {/* Left: Persona 1 Protagonist Dossier Window */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="p1-window flex flex-col justify-between p-6 sm:p-8"
        >
          <div>
            <div className="mb-5 flex items-center justify-between border-b border-[#9aa8d6]/40 pb-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="border border-[#38f2c8] bg-[#38f2c8]/15 px-2.5 py-0.5 font-mono text-[0.7rem] font-bold uppercase tracking-[0.22em] text-[#38f2c8]">
                  ERA I // PERSONA 1 · 1996
                </span>
                <span className="font-mono text-xs text-[#9aa8d6]">
                  {portfolioIdentity.roleBadge}
                </span>
              </div>
              <PhilemonButterfly />
            </div>

            <h1 className="font-display text-5xl font-black uppercase leading-[0.88] tracking-tight text-[#f4f7ff] sm:text-6xl lg:text-[4.75rem]">
              <span className="block">{portfolioIdentity.firstName}</span>
              <span className="mt-1 block text-[#38f2c8]">{portfolioIdentity.lastName}</span>
            </h1>

            <h2 className="mt-4 max-w-xl font-sans text-lg font-medium leading-relaxed text-[#e2e8ff] sm:text-xl">
              {portfolioIdentity.headline}
            </h2>

            <p className="mt-3 max-w-xl font-serif text-base leading-relaxed text-[#b4c0e4]">
              {portfolioIdentity.intro}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {portfolioIdentity.availabilityPills.map((pill) => (
                <span
                  key={pill}
                  className="border border-[#9aa8d6]/50 bg-[#080614]/80 px-3 py-1 font-mono text-xs text-[#38f2c8]"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 border-t border-[#9aa8d6]/30 pt-4 sm:grid-cols-2">
            <div>
              <span className="font-mono text-[0.65rem] uppercase tracking-widest text-[#38f2c8]">
                CURRENT FOCUS
              </span>
              <p className="mt-1 font-serif text-sm leading-snug text-[#f4f7ff]">
                {portfolioIdentity.dossierFocus}
              </p>
            </div>
            <div className="space-y-2">
              <div>
                <span className="font-mono text-[0.65rem] uppercase tracking-widest text-[#38f2c8]">
                  LOCATION
                </span>
                <p className="text-sm font-medium text-[#f4f7ff]">{portfolioIdentity.location}</p>
              </div>
              <div>
                <span className="font-mono text-[0.65rem] uppercase tracking-widest text-[#38f2c8]">
                  EXPERIENCE
                </span>
                <p className="text-sm font-medium text-[#f4f7ff]">
                  {portfolioIdentity.experienceSummary}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: On-Page Interactive Persona Game Command Menu */}
        <motion.aside
          aria-label="Main Page Persona Command Menu"
          initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="p1-window flex flex-col justify-between p-6 sm:p-8"
        >
          <div>
            <div className="mb-4 flex items-center justify-between border-b border-[#9aa8d6]/40 pb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#38f2c8]">
                COMMAND // WALK THE 3D PATH
              </span>
              <span className="font-mono text-[0.68rem] text-[#9aa8d6]">KEYS 1–5</span>
            </div>

            <nav
              className="flex flex-col gap-2"
              onMouseLeave={() => onHoverEra(null)}
              aria-label="Interactive Portfolio Era Menu"
            >
              {PERSONA_ERAS.map((era) => {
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
                    className={`group relative flex items-center justify-between border px-4 py-3 text-left transition-transform duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#38f2c8] ${
                      isHighlighted
                        ? 'translate-x-1.5 border-transparent'
                        : 'border-[#9aa8d6]/30 bg-[#0a081a]/75 hover:translate-x-1'
                    }`}
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId="onpage-menu-cursor"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 480, damping: 32 }
                        }
                        className="pointer-events-none absolute inset-0 border-2 border-[#f4f7ff] bg-[#38f2c8] shadow-[4px_4px_0_#04030c]"
                      />
                    )}

                    <div className="relative z-10 flex items-center gap-3">
                      <span
                        className="h-3 w-3 shrink-0 rotate-45 border border-[#080614]"
                        style={{ backgroundColor: era.accentHex }}
                      />
                      <div>
                        <p
                          className={`font-display text-2xl font-black italic uppercase leading-none tracking-wide ${
                            isHighlighted ? 'text-[#0d0a1a]' : 'text-[#f4f7ff]'
                          }`}
                        >
                          <span className="mr-1.5 font-mono text-xs not-italic opacity-75">
                            {era.numeral}.
                          </span>
                          {era.navLabel}
                        </p>
                        <p
                          className={`mt-1 font-mono text-[0.65rem] uppercase tracking-wider ${
                            isHighlighted ? 'text-[#0d0a1a]/80 font-bold' : 'text-[#9aa8d6]'
                          }`}
                        >
                          {era.locationName} · {era.gameLabel}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`relative z-10 flex items-center gap-2 font-mono text-[0.68rem] font-bold uppercase ${
                        isHighlighted ? 'text-[#0d0a1a]' : 'text-[#38f2c8]'
                      }`}
                    >
                      <span className="hidden sm:inline">{era.commandCaption}</span>
                      <FiArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Compact Retro HP / SP Gauges + Prompt */}
          <div className="mt-6 space-y-2.5 border-t border-[#9aa8d6]/30 pt-4 font-mono text-xs">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <div className="mb-1 flex justify-between text-[0.68rem] text-[#b4c0e4]">
                  <span>HP // DESIGN RHYTHM</span>
                  <span className="text-[#38f2c8]">92</span>
                </div>
                <div className="grid grid-cols-10 gap-1">
                  {Array.from({ length: 10 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-2 ${idx < 9 ? 'bg-[#38f2c8]' : 'bg-[#38f2c8]/20'}`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1 flex justify-between text-[0.68rem] text-[#b4c0e4]">
                  <span>SP // ENGINEERING</span>
                  <span className="text-[#a78bfa]">88</span>
                </div>
                <div className="grid grid-cols-10 gap-1">
                  {Array.from({ length: 10 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-2 ${idx < 9 ? 'bg-[#a78bfa]' : 'bg-[#a78bfa]/20'}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <p className="pt-1 text-center text-[0.65rem] uppercase tracking-[0.2em] text-[#9aa8d6]">
              PRESS A COMMAND OR SCROLL TO WALK THE 3D PATH
            </p>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
