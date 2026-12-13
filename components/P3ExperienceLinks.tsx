'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { experiences } from '@/lib/portfolio-data';

export default function P3ExperienceLinks() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" className="p3-section-shell relative">
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 border-b border-[var(--p3-border)] pb-5"
        >
          <span className="p3-clip-slant-both inline-block bg-[var(--p3-crimson)] px-3.5 py-1 font-mono text-[0.7rem] font-bold uppercase tracking-[0.26em] text-white shadow-[3px_3px_0_var(--p3-black)]">
            03 // SOCIAL LINKS
          </span>
          <h2 className="p3-outline-title mt-3 font-display text-4xl font-black italic uppercase tracking-tight text-white sm:text-5xl">
            SELECTED INTERNSHIPS &amp; RESPONSIBILITIES
          </h2>
        </motion.div>

        {/* Social Link List Style Cards (Screen 71/96 & 72/96): Dark Navy -> Crisp White with Crimson Border on Hover */}
        <div className="grid gap-6 lg:grid-cols-2">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.organization}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="p3-clip-card group flex flex-col justify-between border border-[var(--p3-border)] bg-[var(--p3-surface)] p-6 text-white shadow-[6px_6px_0_var(--p3-shadow)] backdrop-blur-md transition-all duration-200 hover:border-r-4 hover:border-t-4 hover:border-r-[var(--p3-crimson)] hover:border-t-[var(--p3-crimson)] hover:bg-[var(--p3-white)] hover:text-[var(--p3-black)] sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--p3-border)] pb-4 group-hover:border-[var(--p3-black)]/20">
                  <div className="flex items-center gap-2.5">
                    <span className="bg-[var(--p3-black)] px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-widest text-[var(--p3-accent)] group-hover:text-white">
                      {exp.linkCode}
                    </span>
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-p3-muted group-hover:text-[var(--p3-black)]/75">
                      {exp.role}
                    </span>
                  </div>

                  {/* Stepped Gold Rank Segments */}
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1" aria-hidden="true">
                      {Array.from({ length: exp.rankSegments }).map((_, segIdx) => (
                        <span
                          key={segIdx}
                          className="h-2.5 w-1.5 -skew-x-12 bg-[var(--p3-gold)] group-hover:bg-[var(--p3-crimson)]"
                        />
                      ))}
                    </div>
                    <span className="font-mono text-[0.65rem] font-extrabold tracking-widest text-[var(--p3-gold)] group-hover:text-[var(--p3-crimson)]">
                      {exp.rankLabel}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 font-display text-3xl font-black italic uppercase tracking-tight">
                  {exp.organization}
                </h3>

                <ul className="mt-5 space-y-3 font-serif text-sm leading-relaxed text-p3-muted group-hover:text-[var(--p3-black)]/90 sm:text-base">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-[var(--p3-accent)] group-hover:bg-[var(--p3-crimson)]"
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
