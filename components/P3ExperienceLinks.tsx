'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { experiences } from '@/lib/portfolio-data';

export default function P3ExperienceLinks() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" className="p3-section-shell relative">
      <div className="mx-auto w-full max-w-7xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 border-b border-[var(--p3-border)] pb-5"
        >
          <span className="p3-clip-slant-both inline-block bg-[var(--p3-primary)] px-3.5 py-1 font-mono text-[0.7rem] font-bold uppercase tracking-[0.26em] text-white">
            03 // SOCIAL LINKS
          </span>
          <h2 className="p3-text-shadow mt-3 font-display text-4xl font-black italic uppercase tracking-tight text-p3-ink sm:text-5xl">
            SELECTED INTERNSHIPS &amp; RESPONSIBILITIES
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.organization}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="p3-panel p3-clip-card flex flex-col justify-between p-6 sm:p-8"
            >
              <div>
                {/* Social Link Top Tag + Rank Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--p3-border)] pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="p3-clip-slant-both bg-[var(--p3-accent)] px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-widest text-[var(--p3-selection-ink)]">
                      {exp.linkCode}
                    </span>
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-p3-muted">
                      {exp.role}
                    </span>
                  </div>

                  {/* Stepped Rank Segments */}
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1" aria-hidden="true">
                      {Array.from({ length: exp.rankSegments }).map((_, segIdx) => (
                        <span
                          key={segIdx}
                          className="h-2.5 w-1.5 -skew-x-12 bg-[var(--p3-accent)]"
                        />
                      ))}
                    </div>
                    <span className="font-mono text-[0.65rem] font-bold tracking-widest text-p3-accent">
                      {exp.rankLabel}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 font-display text-3xl font-black italic uppercase tracking-tight text-p3-ink">
                  {exp.organization}
                </h3>

                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-p3-ink/90 sm:text-base">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-[var(--p3-accent)]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
