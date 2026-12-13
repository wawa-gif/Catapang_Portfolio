'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { portfolioIdentity, socialStats } from '@/lib/portfolio-data';

const EQUIPPED_ARSENAL_DETAIL = [
  {
    name: 'C',
    role: 'Low-level logic & structured foundations',
    hp: 88,
    sp: 84,
  },
  {
    name: 'JavaScript',
    role: 'Interactive UI systems & front-end motion',
    hp: 94,
    sp: 90,
  },
  {
    name: 'HTML',
    role: 'Semantic editorial hierarchy & structure',
    hp: 96,
    sp: 86,
  },
  {
    name: 'SQL',
    role: 'Relational data organization & queries',
    hp: 85,
    sp: 82,
  },
];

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

export default function P3AboutStatus({
  mode = 'both',
  onNavigate,
}: {
  mode?: 'about' | 'skills' | 'both';
  onNavigate?: (view: 'skills' | 'projects') => void;
}) {
  const prefersReducedMotion = useReducedMotion();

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

        {/* Mode = ABOUT: Balanced 2-Column White Philosophy Card + Dark Cobalt Profile Summary */}
        {mode === 'about' && (
          <div className="grid items-stretch gap-6 lg:grid-cols-[1.12fr_0.88fr]">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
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

            <motion.aside
              initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="p3-panel p3-halftone p3-clip-card flex flex-col justify-between border-t-4 border-t-[var(--p3-accent)] p-6 sm:p-7"
            >
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-p3-accent">
                  IDENTITY // DOSSIER
                </p>
                <h3 className="mt-2 font-display text-3xl font-black italic uppercase text-white">
                  {portfolioIdentity.fullName}
                </h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[var(--p3-gold)]">
                  {portfolioIdentity.roleBadge}
                </p>

                <div className="mt-5 space-y-3 border-t border-[var(--p3-border)] pt-4 text-sm">
                  <div>
                    <span className="font-mono text-[0.65rem] font-bold uppercase tracking-widest text-p3-accent">
                      CURRENT FOCUS
                    </span>
                    <p className="mt-0.5 font-serif text-white">
                      {portfolioIdentity.dossierFocus}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-[0.65rem] font-bold uppercase tracking-widest text-p3-accent">
                      LOCATION
                    </span>
                    <p className="mt-0.5 text-white">{portfolioIdentity.location}</p>
                  </div>
                  <div>
                    <span className="font-mono text-[0.65rem] font-bold uppercase tracking-widest text-p3-accent">
                      STATUS
                    </span>
                    <div className="mt-1.5 flex flex-col gap-1.5">
                      {portfolioIdentity.availabilityPills.map((pill) => (
                        <span
                          key={pill}
                          className="border border-[var(--p3-border)] bg-black/40 px-3 py-1 font-mono text-xs text-p3-muted"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[var(--p3-border)] pt-4">
                <button
                  type="button"
                  onClick={() => onNavigate?.('skills')}
                  className="p3-wedge inline-flex items-center gap-1.5 bg-[var(--p3-white)] px-5 py-2 font-display text-sm font-black italic uppercase tracking-wider text-[var(--p3-crimson)] shadow-[3px_3px_0_var(--p3-black)]"
                >
                  <span>VIEW SKILLS</span>
                  <FiArrowRight className="text-[var(--p3-black)]" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate?.('projects')}
                  className="p3-clip-slant-both border border-[var(--p3-border)] bg-black/40 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:border-[var(--p3-white)] hover:text-p3-accent"
                >
                  PROJECTS →
                </button>
              </div>
            </motion.aside>
          </div>
        )}

        {/* Mode = SKILLS: Halftone Craft Triad Radar + 4 Equipped Tech Cards with HP/SP Bars */}
        {mode === 'skills' && (
          <div className="grid items-stretch gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="p3-panel p3-halftone p3-clip-card p-6 sm:p-7"
            >
              <div className="mb-3 flex items-center justify-between border-b border-[var(--p3-border)] pb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-p3-accent">
                  CRAFT TRIAD // PARAMETERS
                </span>
                <span className="font-mono text-[0.68rem] font-bold text-[var(--p3-gold)]">
                  MAX 100
                </span>
              </div>
              <P3RadarChart />
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-3.5"
            >
              {EQUIPPED_ARSENAL_DETAIL.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.08 + idx * 0.06 }}
                  className="p3-clip-card group border border-[var(--p3-border)] bg-[var(--p3-surface)] p-4 text-white shadow-[5px_5px_0_var(--p3-shadow)] transition-all hover:border-r-4 hover:border-t-4 hover:border-r-[var(--p3-crimson)] hover:border-t-[var(--p3-crimson)] hover:bg-[var(--p3-white)] hover:text-[var(--p3-black)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="bg-[var(--p3-black)] px-2.5 py-0.5 font-mono text-xs font-extrabold uppercase tracking-widest text-[var(--p3-accent)] group-hover:text-white">
                        {skill.name}
                      </span>
                      <span className="font-serif text-xs text-p3-muted group-hover:text-[var(--p3-black)]/80 sm:text-sm">
                        {skill.role}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold text-[var(--p3-gold)] group-hover:text-[var(--p3-crimson)]">
                      {skill.hp}%
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div>
                      <div className="mb-1 flex justify-between font-mono text-[0.6rem] font-bold">
                        <span className="text-p3-accent group-hover:text-[var(--p3-black)]">
                          HP // MASTERY
                        </span>
                        <span>{skill.hp}</span>
                      </div>
                      <div className="h-2 -skew-x-12 bg-black/60">
                        <div
                          className="h-full bg-[var(--p3-accent)]"
                          style={{ width: `${skill.hp}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="mb-1 flex justify-between font-mono text-[0.6rem] font-bold">
                        <span className="text-[var(--p3-gold)] group-hover:text-[var(--p3-crimson)]">
                          SP // FLUENCY
                        </span>
                        <span>{skill.sp}</span>
                      </div>
                      <div className="h-2 -skew-x-12 bg-black/60">
                        <div
                          className="h-full bg-[var(--p3-gold)]"
                          style={{ width: `${skill.sp}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
