'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { experiences } from '@/lib/portfolio-data';

export default function Era4Experience({ isDark }: { isDark: boolean }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="p4-experience"
      className={`relative w-full px-4 py-4 sm:px-6 sm:py-6 lg:px-10 ${
        isDark ? 'text-[#f8fafc]' : 'text-[#0a0a0c]'
      }`}
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className={`mb-6 border-b-4 pb-4 sm:mb-8 ${
            isDark ? 'border-[#ffe600]' : 'border-[#0a0a0c]'
          }`}
        >
          <div
            className={`inline-flex items-center gap-2 border-2 px-4 py-1 font-mono text-[0.7rem] font-extrabold uppercase tracking-[0.24em] ${
              isDark
                ? 'border-[#ffe600] bg-[#ffe600] text-[#0a0a0c]'
                : 'border-[#0a0a0c] bg-[#0a0a0c] text-[#ffe600]'
            }`}
          >
            <span>04 // EXPERIENCE · {isDark ? 'MIDNIGHT TV' : 'SUNNY DAY'}</span>
          </div>
          <h2
            className={`mt-3 font-display text-4xl font-black italic uppercase tracking-tight sm:text-5xl ${
              isDark
                ? 'text-[#ffe600] drop-shadow-[3px_3px_0_#04060a]'
                : 'text-[#0a0a0c] drop-shadow-[3px_3px_0_#ffffff]'
            }`}
          >
            SELECTED INTERNSHIPS &amp; RESPONSIBILITIES
          </h2>
          <div
            className={`p4-cmyk-bar mt-3 h-2 w-48 border ${
              isDark ? 'border-[#ffe600]' : 'border-[#0a0a0c]'
            }`}
          />
        </motion.div>

        <div className="grid gap-7 lg:grid-cols-2">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.organization}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`flex flex-col justify-between p-6 transition-transform duration-200 hover:-translate-y-1 sm:p-8 ${
                isDark ? 'p4-card-dark' : 'p4-card'
              }`}
            >
              <div>
                <div
                  className={`flex flex-wrap items-center justify-between gap-3 border-b-2 pb-4 ${
                    isDark ? 'border-[#ffe600]/60' : 'border-[#0a0a0c]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-widest ${
                        isDark
                          ? 'bg-[#ffe600] text-[#0a0a0c]'
                          : 'bg-[#0a0a0c] text-[#ffe600]'
                      }`}
                    >
                      0{idx + 1} // {exp.role}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex gap-1" aria-hidden="true">
                      {Array.from({ length: exp.rankSegments }).map((_, segIdx) => (
                        <span
                          key={segIdx}
                          className={`h-3 w-1.5 -skew-x-12 border bg-[#ffe600] ${
                            isDark ? 'border-[#ffe600]' : 'border-[#0a0a0c]'
                          }`}
                        />
                      ))}
                    </div>
                    <span
                      className={`font-mono text-[0.68rem] font-black ${
                        isDark ? 'text-[#ffe600]' : 'text-[#0a0a0c]'
                      }`}
                    >
                      {exp.rankLabel}
                    </span>
                  </div>
                </div>

                <h3
                  className={`mt-5 font-display text-3xl font-black uppercase tracking-tight ${
                    isDark ? 'text-white' : 'text-[#0a0a0c]'
                  }`}
                >
                  {exp.organization}
                </h3>

                <ul
                  className={`mt-4 space-y-2.5 font-serif text-sm leading-relaxed sm:text-base ${
                    isDark ? 'text-[#e2e8f0]' : 'text-[#141418]'
                  }`}
                >
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className={`mt-2 h-2.5 w-2.5 shrink-0 border-2 bg-[#ffe600] ${
                          isDark ? 'border-[#ffe600]' : 'border-[#0a0a0c]'
                        }`}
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
