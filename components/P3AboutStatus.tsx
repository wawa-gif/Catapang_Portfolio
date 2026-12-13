'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { portfolioIdentity, socialStats } from '@/lib/portfolio-data';

function P3RadarChart() {
  const prefersReducedMotion = useReducedMotion();
  const cx = 150;
  const cy = 148;
  const maxRadius = 92;
  const angles = [-Math.PI / 2, Math.PI / 6, (5 * Math.PI) / 6];

  const getPoint = (radius: number, angle: number) => ({
    x: cx + radius * Math.cos(angle),
    y: cy + radius * Math.sin(angle),
  });

  const rings = [0.35, 0.68, 1];
  const dataPoints = socialStats.map((stat, idx) =>
    getPoint((stat.value / 100) * maxRadius, angles[idx])
  );
  const polygonPoints = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 300 280"
        className="h-auto w-full max-w-[270px]"
        role="img"
        aria-label="Developer Craft Triad radar chart: Systems 88, Aesthetics 92, Motion 85"
      >
        {rings.map((ratio) => {
          const ringPts = angles
            .map((a) => getPoint(maxRadius * ratio, a))
            .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
            .join(' ');
          return (
            <polygon
              key={ratio}
              points={ringPts}
              fill="none"
              stroke="var(--p3-border)"
              strokeWidth="1.2"
            />
          );
        })}

        {angles.map((angle, i) => {
          const end = getPoint(maxRadius, angle);
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={end.x}
              y2={end.y}
              stroke="var(--p3-border)"
              strokeDasharray="3 3"
              strokeWidth="1.2"
            />
          );
        })}

        <motion.polygon
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          points={polygonPoints}
          fill="var(--p3-accent)"
          fillOpacity="0.28"
          stroke="var(--p3-accent)"
          strokeWidth="2.4"
        />

        {dataPoints.map((pt, i) => (
          <circle
            key={i}
            cx={pt.x}
            cy={pt.y}
            r="4.5"
            fill="var(--p3-gold)"
            stroke="var(--p3-black)"
            strokeWidth="1.5"
          />
        ))}

        <text
          x={cx}
          y={30}
          textAnchor="middle"
          fill="var(--p3-white)"
          className="font-mono text-[11px] font-bold tracking-[0.18em]"
        >
          {socialStats[0].label} [{socialStats[0].value}]
        </text>
        <text
          x={248}
          y={222}
          textAnchor="middle"
          fill="var(--p3-white)"
          className="font-mono text-[11px] font-bold tracking-[0.18em]"
        >
          {socialStats[1].label} [{socialStats[1].value}]
        </text>
        <text
          x={52}
          y={222}
          textAnchor="middle"
          fill="var(--p3-white)"
          className="font-mono text-[11px] font-bold tracking-[0.18em]"
        >
          {socialStats[2].label} [{socialStats[2].value}]
        </text>
      </svg>

      <div className="mt-2 grid w-full gap-2">
        {socialStats.map((stat) => (
          <div
            key={stat.label}
            className="border border-[var(--p3-border)] bg-black/40 px-3.5 py-2"
          >
            <div className="flex items-center justify-between font-mono text-xs font-bold">
              <span className="text-p3-accent">{stat.label}</span>
              <span className="text-[var(--p3-gold)]">LV.{stat.value}</span>
            </div>
            <p className="mt-0.5 font-serif text-xs text-p3-muted">{stat.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function P3AboutStatus({ mode = 'both' }: { mode?: 'about' | 'skills' | 'both' }) {
  const prefersReducedMotion = useReducedMotion();

  const showAbout = mode === 'about' || mode === 'both';
  const showSkills = mode === 'skills' || mode === 'both';

  return (
    <section id="about" className={mode === 'both' ? 'p3-section-shell relative' : 'relative py-2'}>
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-7 border-b border-[var(--p3-border)] pb-4">
          <span className="p3-clip-slant-both inline-block bg-[var(--p3-crimson)] px-3.5 py-1 font-mono text-[0.7rem] font-bold uppercase tracking-[0.26em] text-white shadow-[3px_3px_0_var(--p3-black)]">
            {mode === 'skills' ? '02 // CRAFT TRIAD & SKILLS' : '02 // ABOUT & PHILOSOPHY'}
          </span>
          <h2 className="p3-outline-title mt-2.5 max-w-3xl font-display text-4xl font-black italic uppercase tracking-tight text-white sm:text-5xl">
            {mode === 'skills'
              ? 'EQUIPPED ARSENAL & PARAMETERS'
              : portfolioIdentity.aboutHeading}
          </h2>
        </div>

        <div
          className={
            mode === 'both'
              ? 'grid items-stretch gap-8 lg:grid-cols-[1.08fr_0.92fr]'
              : 'grid items-stretch gap-6 lg:grid-cols-1'
          }
        >
          {showAbout && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="p3-white-box p3-clip-card flex flex-col justify-between border-r-4 border-t-4 border-r-[var(--p3-crimson)] border-t-[var(--p3-crimson)] p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b-2 border-[var(--p3-black)] pb-3">
                  <p className="font-mono text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--p3-crimson)]">
                    PROTAGONIST // PHILOSOPHY
                  </p>
                  <span className="bg-[var(--p3-black)] px-2 py-0.5 font-mono text-[0.65rem] font-bold text-white">
                    LV. MAX
                  </span>
                </div>

                <div className="mt-5 space-y-4 font-serif text-base leading-8 text-[var(--p3-black)] sm:text-lg">
                  {portfolioIdentity.aboutParagraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="mt-7 border-t-2 border-[var(--p3-black)] pt-5">
                <p className="font-mono text-[0.68rem] font-extrabold uppercase tracking-[0.24em] opacity-75">
                  EQUIPPED ARSENAL
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {portfolioIdentity.coreArsenal.map((tech) => (
                    <span
                      key={tech}
                      className="p3-clip-slant-both bg-[var(--p3-black)] px-4 py-1.5 font-mono text-xs font-extrabold uppercase tracking-widest text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {showSkills && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="p3-panel p3-halftone p3-clip-card p-6 sm:p-8"
            >
              <div className="mb-3 flex items-center justify-between border-b border-[var(--p3-border)] pb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-p3-accent">
                  CRAFT TRIAD // PARAMETERS
                </span>
                <span className="font-mono text-[0.68rem] font-bold text-[var(--p3-gold)]">
                  MAX 100
                </span>
              </div>

              <div
                className={
                  mode === 'skills'
                    ? 'grid items-center gap-6 md:grid-cols-[0.95fr_1.05fr]'
                    : ''
                }
              >
                <P3RadarChart />

                {mode === 'skills' && (
                  <div className="space-y-4">
                    <div className="border border-[var(--p3-border)] bg-black/40 p-4">
                      <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-p3-accent">
                        CORE TECHNOLOGIES
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {portfolioIdentity.coreArsenal.map((tech) => (
                          <span
                            key={tech}
                            className="p3-white-box px-4 py-1.5 font-mono text-xs font-extrabold uppercase tracking-widest"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="border border-[var(--p3-border)] bg-black/40 p-4">
                      <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[var(--p3-gold)]">
                        EXPERIENCE SUMMARY
                      </p>
                      <p className="mt-2 font-serif text-sm leading-relaxed text-white">
                        {portfolioIdentity.experienceSummary}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
