'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { EraId, PERSONA_ERAS, portfolioIdentity } from '@/lib/portfolio-data';
import { playHoverTick } from '@/lib/ui-sfx';

function CrestMark({ isDark }: { isDark: boolean }) {
  return (
    <svg
      viewBox="0 0 64 48"
      className={`h-9 w-11 shrink-0 ${isDark ? 'text-[#38f2c8]' : 'text-[#0d9488]'}`}
      aria-hidden="true"
    >
      <path
        d="M32,22 C24,8 8,4 6,16 C4,26 18,30 30,26 C18,30 12,40 20,44 C26,46 30,36 32,28 C34,36 38,46 44,44 C52,40 46,30 34,26 C46,30 60,26 58,16 C56,4 40,8 32,22 Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="2"
      />
      <line
        x1="32"
        y1="14"
        x2="32"
        y2="38"
        stroke={isDark ? '#f4f7ff' : '#0f172a'}
        strokeWidth="2"
      />
    </svg>
  );
}

export default function Era1Hero({
  activeEra,
  hoveredEra,
  onHoverEra,
  onWalkToEra,
  sfxEnabled,
  isDark,
}: {
  activeEra: EraId;
  hoveredEra: EraId | null;
  onHoverEra: (era: EraId | null) => void;
  onWalkToEra: (era: EraId) => void;
  sfxEnabled: boolean;
  isDark: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const highlightedId = hoveredEra ?? activeEra;

  return (
    <section
      id="p1-home"
      className="relative w-full px-4 py-4 sm:px-6 sm:py-6 lg:px-10"
    >
      <div className="mx-auto grid w-full max-w-6xl items-stretch gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        {/* Left: Protagonist Profile Dossier Window */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`flex flex-col justify-between p-6 transition-colors duration-300 sm:p-8 ${
            isDark ? 'p1-window text-[#f4f7ff]' : 'p1-window-light text-[#0f172a]'
          }`}
        >
          <div>
            <div
              className={`mb-5 flex items-center justify-between border-b pb-3 ${
                isDark ? 'border-[#9aa8d6]/40' : 'border-[#1e293b]/25'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`border px-2.5 py-0.5 font-mono text-[0.7rem] font-bold uppercase tracking-[0.22em] ${
                    isDark
                      ? 'border-[#38f2c8] bg-[#38f2c8]/15 text-[#38f2c8]'
                      : 'border-[#0d9488] bg-[#0d9488]/12 text-[#0f766e]'
                  }`}
                >
                  01 // PROFILE · {isDark ? 'ALTERNATE REALM' : 'REAL WORLD'}
                </span>
                <span
                  className={`font-mono text-xs ${
                    isDark ? 'text-[#9aa8d6]' : 'text-[#475569]'
                  }`}
                >
                  {portfolioIdentity.roleBadge}
                </span>
              </div>
              <CrestMark isDark={isDark} />
            </div>

            <h1
              className={`font-display text-5xl font-black uppercase leading-[0.88] tracking-tight sm:text-6xl lg:text-[4.75rem] ${
                isDark ? 'text-[#f4f7ff]' : 'text-[#0f172a]'
              }`}
            >
              <span className="block">{portfolioIdentity.firstName}</span>
              <span
                className={`mt-1 block ${
                  isDark ? 'text-[#38f2c8]' : 'text-[#0d9488]'
                }`}
              >
                {portfolioIdentity.lastName}
              </span>
            </h1>

            <h2
              className={`mt-4 max-w-xl font-sans text-lg font-medium leading-relaxed sm:text-xl ${
                isDark ? 'text-[#e2e8ff]' : 'text-[#1e293b]'
              }`}
            >
              {portfolioIdentity.headline}
            </h2>

            <p
              className={`mt-3 max-w-xl font-serif text-base leading-relaxed ${
                isDark ? 'text-[#b4c0e4]' : 'text-[#475569]'
              }`}
            >
              {portfolioIdentity.intro}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {portfolioIdentity.availabilityPills.map((pill) => (
                <span
                  key={pill}
                  className={`border px-3 py-1 font-mono text-xs ${
                    isDark
                      ? 'border-[#9aa8d6]/50 bg-[#080614]/80 text-[#38f2c8]'
                      : 'border-[#0d9488]/40 bg-white/85 font-semibold text-[#0f766e]'
                  }`}
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div
            className={`mt-6 grid gap-4 border-t pt-4 sm:grid-cols-2 ${
              isDark ? 'border-[#9aa8d6]/30' : 'border-[#1e293b]/20'
            }`}
          >
            <div>
              <span
                className={`font-mono text-[0.65rem] font-bold uppercase tracking-widest ${
                  isDark ? 'text-[#38f2c8]' : 'text-[#0d9488]'
                }`}
              >
                CURRENT FOCUS
              </span>
              <p className="mt-1 font-serif text-sm leading-snug">
                {portfolioIdentity.dossierFocus}
              </p>
            </div>
            <div className="space-y-2">
              <div>
                <span
                  className={`font-mono text-[0.65rem] font-bold uppercase tracking-widest ${
                    isDark ? 'text-[#38f2c8]' : 'text-[#0d9488]'
                  }`}
                >
                  LOCATION
                </span>
                <p className="text-sm font-medium">{portfolioIdentity.location}</p>
              </div>
              <div>
                <span
                  className={`font-mono text-[0.65rem] font-bold uppercase tracking-widest ${
                    isDark ? 'text-[#38f2c8]' : 'text-[#0d9488]'
                  }`}
                >
                  EXPERIENCE
                </span>
                <p className="text-sm font-medium">{portfolioIdentity.experienceSummary}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: On-Page Interactive Command Menu */}
        <motion.aside
          aria-label="Main Page Navigation Command Menu"
          initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className={`flex flex-col justify-between p-6 transition-colors duration-300 sm:p-8 ${
            isDark ? 'p1-window text-[#f4f7ff]' : 'p1-window-light text-[#0f172a]'
          }`}
        >
          <div>
            <div
              className={`mb-4 flex items-center justify-between border-b pb-3 ${
                isDark ? 'border-[#9aa8d6]/40' : 'border-[#1e293b]/25'
              }`}
            >
              <span
                className={`font-mono text-xs font-bold uppercase tracking-[0.22em] ${
                  isDark ? 'text-[#38f2c8]' : 'text-[#0f766e]'
                }`}
              >
                COMMAND // WALK THE 3D PATH
              </span>
              <span
                className={`font-mono text-[0.68rem] ${
                  isDark ? 'text-[#9aa8d6]' : 'text-[#475569]'
                }`}
              >
                KEYS 1–5
              </span>
            </div>

            <nav
              className="flex flex-col gap-2"
              onMouseLeave={() => onHoverEra(null)}
              aria-label="Interactive Portfolio Navigation Menu"
            >
              {PERSONA_ERAS.map((era) => {
                const isHighlighted = highlightedId === era.id;
                const worldModeLabel = isDark ? era.darkModeLabel : era.dayModeLabel;
                const dotColor = isDark ? era.darkAccentHex : era.dayAccentHex;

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
                    className={`group relative flex items-center justify-between border px-4 py-3 text-left transition-transform duration-150 focus-visible:outline focus-visible:outline-2 ${
                      isDark
                        ? 'focus-visible:outline-[#38f2c8]'
                        : 'focus-visible:outline-[#0d9488]'
                    } ${
                      isHighlighted
                        ? 'translate-x-1.5 border-transparent'
                        : isDark
                          ? 'border-[#9aa8d6]/30 bg-[#0a081a]/75 hover:translate-x-1'
                          : 'border-[#1e293b]/20 bg-white/80 hover:translate-x-1'
                    }`}
                  >
                    {isHighlighted && (
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 border-2 ${
                          isDark
                            ? 'border-[#f4f7ff] bg-[#38f2c8] shadow-[4px_4px_0_#04030c]'
                            : 'border-[#0f172a] bg-[#0d9488] shadow-[4px_4px_0_#0f172a]'
                        }`}
                      />
                    )}

                    <div className="relative z-10 flex items-center gap-3">
                      <span
                        className={`h-3 w-3 shrink-0 rotate-45 border ${
                          isDark ? 'border-[#080614]' : 'border-[#0f172a]'
                        }`}
                        style={{ backgroundColor: dotColor }}
                      />
                      <div>
                        <p
                          className={`font-display text-2xl font-black italic uppercase leading-none tracking-wide ${
                            isHighlighted
                              ? isDark
                                ? 'text-[#0d0a1a]'
                                : 'text-white'
                              : isDark
                                ? 'text-[#f4f7ff]'
                                : 'text-[#0f172a]'
                          }`}
                        >
                          <span className="mr-1.5 font-mono text-xs not-italic opacity-75">
                            {era.indexLabel}.
                          </span>
                          {era.navLabel}
                        </p>
                        <p
                          className={`mt-1 font-mono text-[0.65rem] uppercase tracking-wider ${
                            isHighlighted
                              ? isDark
                                ? 'font-bold text-[#0d0a1a]/80'
                                : 'font-bold text-white/90'
                              : isDark
                                ? 'text-[#9aa8d6]'
                                : 'text-[#475569]'
                          }`}
                        >
                          {worldModeLabel} · {era.commandCaption}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`relative z-10 flex items-center gap-2 font-mono text-[0.68rem] font-bold uppercase ${
                        isHighlighted
                          ? isDark
                            ? 'text-[#0d0a1a]'
                            : 'text-white'
                          : isDark
                            ? 'text-[#38f2c8]'
                            : 'text-[#0f766e]'
                      }`}
                    >
                      <span className="hidden sm:inline">OPEN</span>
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

          {/* Compact Parameter Gauges + Prompt */}
          <div
            className={`mt-6 space-y-2.5 border-t pt-4 font-mono text-xs ${
              isDark ? 'border-[#9aa8d6]/30' : 'border-[#1e293b]/20'
            }`}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <div
                  className={`mb-1 flex justify-between text-[0.68rem] ${
                    isDark ? 'text-[#b4c0e4]' : 'text-[#475569]'
                  }`}
                >
                  <span>HP // DESIGN RHYTHM</span>
                  <span className={isDark ? 'text-[#38f2c8]' : 'font-bold text-[#0d9488]'}>
                    92
                  </span>
                </div>
                <div className="grid grid-cols-10 gap-1">
                  {Array.from({ length: 10 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-2 ${
                        idx < 9
                          ? isDark
                            ? 'bg-[#38f2c8]'
                            : 'bg-[#0d9488]'
                          : isDark
                            ? 'bg-[#38f2c8]/20'
                            : 'bg-[#0d9488]/20'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <div
                  className={`mb-1 flex justify-between text-[0.68rem] ${
                    isDark ? 'text-[#b4c0e4]' : 'text-[#475569]'
                  }`}
                >
                  <span>SP // ENGINEERING</span>
                  <span className={isDark ? 'text-[#a78bfa]' : 'font-bold text-[#4f46e5]'}>
                    88
                  </span>
                </div>
                <div className="grid grid-cols-10 gap-1">
                  {Array.from({ length: 10 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-2 ${
                        idx < 9
                          ? isDark
                            ? 'bg-[#a78bfa]'
                            : 'bg-[#4f46e5]'
                          : isDark
                            ? 'bg-[#a78bfa]/20'
                            : 'bg-[#4f46e5]/20'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <p
              className={`pt-1 text-center text-[0.65rem] uppercase tracking-[0.2em] ${
                isDark ? 'text-[#9aa8d6]' : 'text-[#475569]'
              }`}
            >
              PRESS A COMMAND OR SCROLL TO WALK THE 3D PATH
            </p>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
