'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { P3_MOTION } from '@/lib/design-tokens';
import { PORTFOLIO_IDENTITY } from '@/lib/portfolio-data';
import FloatingPortrait from './FloatingPortrait';

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" aria-labelledby="about-heading" className="mx-auto w-full max-w-6xl py-4">
      <div className="mb-8 border-b border-[#00D9FF]/35 pb-4">
        <span className="p3-slant-strip inline-block bg-[#FF304F] px-3.5 py-1 font-mono text-[0.7rem] font-bold uppercase tracking-[0.26em] text-white shadow-[3px_3px_0_#050505]">
          03 // PROFILE STATUS
        </span>
        <h2
          id="about-heading"
          className="p3-title-shadow mt-2.5 max-w-3xl font-display text-4xl font-black italic uppercase tracking-tight text-white sm:text-5xl"
        >
          {PORTFOLIO_IDENTITY.aboutHeading}
        </h2>
      </div>

      <div className="grid items-start gap-7 lg:grid-cols-[1.12fr_0.88fr]">
        {/* Left: Stark-White Angular Biography Panel */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: P3_MOTION.easing }}
          className="p3-card-cut border-r-4 border-t-4 border-[#050505] border-r-[#FF304F] border-t-[#FF304F] bg-[#FFFFFF] p-6 text-[#050505] shadow-[6px_6px_0_#050505] sm:p-8"
        >
          <div className="flex items-center justify-between border-b-2 border-[#050505] pb-3">
            <p className="font-mono text-xs font-extrabold uppercase tracking-[0.24em] text-[#FF304F]">
              BIOGRAPHY // PHILOSOPHY
            </p>
            <span className="bg-[#050505] px-2.5 py-0.5 font-mono text-[0.65rem] font-bold text-white">
              {PORTFOLIO_IDENTITY.monogram}
            </span>
          </div>

          <div className="mt-5 space-y-5 text-base leading-8 text-[#050505]/90 sm:text-lg">
            {PORTFOLIO_IDENTITY.aboutParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          {/* Factual Decorative Status Chips (No invented scores or stats) */}
          <div className="mt-7 grid gap-3 border-t-2 border-[#050505] pt-5 sm:grid-cols-2">
            <div className="bg-[#020B24] p-3 text-white">
              <span className="font-mono text-[0.62rem] font-bold uppercase tracking-widest text-[#00D9FF]">
                LOCATION
              </span>
              <p className="mt-0.5 text-sm font-semibold">{PORTFOLIO_IDENTITY.location}</p>
            </div>
            <div className="bg-[#020B24] p-3 text-white">
              <span className="font-mono text-[0.62rem] font-bold uppercase tracking-widest text-[#00D9FF]">
                AVAILABILITY
              </span>
              <p className="mt-0.5 text-sm font-semibold">{PORTFOLIO_IDENTITY.availability}</p>
            </div>
          </div>
        </motion.div>

        {/* Right: Portrait Slot + Categorized Technology Labels (Zero arbitrary percentages) */}
        <motion.aside
          initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease: P3_MOTION.easing }}
          className="flex flex-col gap-6"
        >
          <div className="flex justify-center lg:justify-start">
            <FloatingPortrait compact />
          </div>

          <div className="p3-card-cut border-2 border-[#00D9FF] bg-[#020B24]/92 p-5 shadow-[6px_6px_0_#050505] sm:p-6">
            <p className="border-b border-[#00D9FF]/35 pb-2.5 font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#00D9FF]">
              TECHNICAL SKILLS &amp; CAPABILITIES
            </p>

            <div className="mt-4 space-y-4">
              {PORTFOLIO_IDENTITY.skillCategories.map((group) => (
                <div key={group.category}>
                  <p className="font-mono text-[0.65rem] font-bold uppercase tracking-widest text-[#8CEAFF]">
                    {group.category}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="p3-slant-strip border border-[#00D9FF]/50 bg-[#061C54] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
