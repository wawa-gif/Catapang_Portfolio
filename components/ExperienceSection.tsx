'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { P3_MOTION } from '@/lib/design-tokens';
import { EXPERIENCES } from '@/lib/portfolio-data';

interface ExperienceSectionProps {
  onSelectCue?: () => void;
}

export default function ExperienceSection({ onSelectCue }: ExperienceSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(EXPERIENCES[0].id);
  const prefersReducedMotion = useReducedMotion();

  const selectedExp = EXPERIENCES.find((e) => e.id === selectedId) ?? EXPERIENCES[0];

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto w-full max-w-6xl py-4"
    >
      <div className="mb-8 border-b border-[#00D9FF]/35 pb-4">
        <span className="p3-slant-strip inline-block bg-[#FF304F] px-3.5 py-1 font-mono text-[0.7rem] font-bold uppercase tracking-[0.26em] text-white shadow-[3px_3px_0_#050505]">
          04 // PROGRESSION LOG
        </span>
        <h2
          id="experience-heading"
          className="p3-title-shadow mt-2.5 font-display text-4xl font-black italic uppercase tracking-tight text-white sm:text-5xl"
        >
          EXPERIENCE &amp; INTERNSHIPS
        </h2>
      </div>

      <div className="grid items-start gap-7 lg:grid-cols-[0.88fr_1.12fr]">
        {/* Left: Interactive Angular Timeline Rail */}
        <div className="relative pl-6">
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-2 top-3 w-1 bg-gradient-to-b from-[#00D9FF] via-[#0055FF] to-[#FF304F]"
          />

          <div role="listbox" aria-label="Internship history" className="flex flex-col gap-4">
            {EXPERIENCES.map((exp, idx) => {
              const isSelected = exp.id === selectedId;
              return (
                <motion.button
                  key={exp.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.08, ease: P3_MOTION.easing }}
                  onClick={() => {
                    onSelectCue?.();
                    setSelectedId(exp.id);
                  }}
                  className={`p3-card-cut relative w-full border-2 p-5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D9FF] ${
                    isSelected
                      ? 'border-[#FF304F] bg-[#FFFFFF] text-[#050505] shadow-[6px_6px_0_#FF304F]'
                      : 'border-[#00D9FF]/50 bg-[#061C54]/85 text-white shadow-[5px_5px_0_#050505] hover:border-[#00D9FF] hover:bg-[#0055FF]/70'
                  }`}
                >
                  {/* Timeline Node Marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] top-6 h-3.5 w-3.5 rotate-45 border-2 border-[#050505] ${
                      isSelected ? 'bg-[#FF304F]' : 'bg-[#00D9FF]'
                    }`}
                  />

                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2 py-0.5 font-mono text-[0.65rem] font-bold uppercase tracking-widest ${
                        isSelected
                          ? 'bg-[#050505] text-white'
                          : 'bg-[#020B24] text-[#00D9FF]'
                      }`}
                    >
                      LOG {exp.index}
                    </span>
                    <span
                      className={`font-mono text-xs font-bold uppercase ${
                        isSelected ? 'text-[#FF304F]' : 'text-[#8CEAFF]'
                      }`}
                    >
                      {exp.role}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl font-black italic uppercase tracking-tight">
                    {exp.organization}
                  </h3>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right: Layered Progression Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.article
            key={selectedExp.id}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
            transition={{ duration: 0.28, ease: P3_MOTION.easing }}
            className="p3-card-cut border-2 border-[#00D9FF] border-r-4 border-t-4 border-r-[#FF304F] border-t-[#FF304F] bg-[#020B24]/92 p-6 shadow-[8px_8px_0_#050505] sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#00D9FF]/35 pb-4">
              <span className="bg-[#FF304F] px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-white">
                ENTRY {selectedExp.index} // {selectedExp.role}
              </span>
              <span className="font-mono text-xs font-bold text-[#8CEAFF]">
                VERIFIED RECORD
              </span>
            </div>

            <h3 className="mt-4 font-display text-3xl font-black italic uppercase tracking-tight text-white">
              {selectedExp.organization}
            </h3>

            <ul className="mt-5 space-y-3 text-base leading-relaxed text-[#8CEAFF]">
              {selectedExp.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-[#FF304F]"
                  />
                  <span className="text-white/95">{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-[#00D9FF]/35 pt-4">
              <p className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.24em] text-[#00D9FF]">
                EXPERIENCE TAGS
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {selectedExp.technologies.map((tag) => (
                  <span
                    key={tag}
                    className="p3-slant-strip border border-[#00D9FF]/50 bg-[#061C54] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
