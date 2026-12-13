'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { experiences } from '@/lib/portfolio-data';

export default function Era4Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="p4-experience" className="era-section-shell relative text-[#0a0a0c]">
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-10 border-b-4 border-[#0a0a0c] pb-5"
        >
          <div className="inline-flex items-center gap-2 border-2 border-[#0a0a0c] bg-[#0a0a0c] px-4 py-1 font-mono text-[0.7rem] font-extrabold uppercase tracking-[0.24em] text-[#ffe600]">
            <span>ERA IV // PERSONA 4 GOLDEN · 2008 — MIDNIGHT CHANNEL</span>
          </div>
          <h2 className="mt-3 font-display text-4xl font-black italic uppercase tracking-tight text-[#0a0a0c] drop-shadow-[3px_3px_0_#ffffff] sm:text-5xl">
            SELECTED INTERNSHIPS &amp; RESPONSIBILITIES
          </h2>
          <div className="p4-cmyk-bar mt-3 h-2 w-48 border border-[#0a0a0c]" />
        </motion.div>

        <div className="grid gap-7 lg:grid-cols-2">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.organization}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p4-card flex flex-col justify-between p-6 transition-transform duration-200 hover:-translate-y-1 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#0a0a0c] pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="bg-[#0a0a0c] px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-widest text-[#ffe600]">
                      CH. 0{idx + 1} // {exp.linkCode}
                    </span>
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a0a0c]/75">
                      {exp.role}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex gap-1" aria-hidden="true">
                      {Array.from({ length: exp.rankSegments }).map((_, segIdx) => (
                        <span
                          key={segIdx}
                          className="h-3 w-1.5 -skew-x-12 border border-[#0a0a0c] bg-[#ffe600]"
                        />
                      ))}
                    </div>
                    <span className="font-mono text-[0.68rem] font-black text-[#0a0a0c]">
                      {exp.rankLabel}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 font-display text-3xl font-black uppercase tracking-tight text-[#0a0a0c]">
                  {exp.organization}
                </h3>

                <ul className="mt-4 space-y-2.5 font-serif text-sm leading-relaxed text-[#141418] sm:text-base">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-2.5 w-2.5 shrink-0 border-2 border-[#0a0a0c] bg-[#ffe600]"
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
