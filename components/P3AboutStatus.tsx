'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { portfolioIdentity, socialStats } from '@/lib/portfolio-data';

function P3RadarChart() {
  const prefersReducedMotion = useReducedMotion();
  const cx = 150;
  const cy = 148;
  const maxRadius = 92;

  // 3-axis vertices at -90deg (top), 30deg (bottom-right), 150deg (bottom-left)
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
        className="h-auto w-full max-w-[300px]"
        role="img"
        aria-label="Developer Craft Triad radar chart: Systems 88, Aesthetics 92, Motion 85"
      >
        {/* Concentric Triangular Grid Rings */}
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

        {/* Axis Spokes */}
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

        {/* Glowing Stat Polygon */}
        <motion.polygon
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          points={polygonPoints}
          fill="var(--p3-primary)"
          fillOpacity="0.45"
          stroke="var(--p3-accent)"
          strokeWidth="2.4"
        />

        {/* Vertex Nodes */}
        {dataPoints.map((pt, i) => (
          <circle
            key={i}
            cx={pt.x}
            cy={pt.y}
            r="4.5"
            fill="var(--p3-accent)"
            stroke="var(--p3-bg)"
            strokeWidth="1.5"
          />
        ))}

        {/* Axis Labels */}
        <text
          x={cx}
          y={30}
          textAnchor="middle"
          fill="var(--p3-ink)"
          className="font-mono text-[11px] font-bold tracking-[0.18em]"
        >
          {socialStats[0].label} [{socialStats[0].value}]
        </text>
        <text
          x={248}
          y={222}
          textAnchor="middle"
          fill="var(--p3-ink)"
          className="font-mono text-[11px] font-bold tracking-[0.18em]"
        >
          {socialStats[1].label} [{socialStats[1].value}]
        </text>
        <text
          x={52}
          y={222}
          textAnchor="middle"
          fill="var(--p3-ink)"
          className="font-mono text-[11px] font-bold tracking-[0.18em]"
        >
          {socialStats[2].label} [{socialStats[2].value}]
        </text>
      </svg>

      {/* Stat Breakdown Rows */}
      <div className="mt-2 grid w-full gap-2.5">
        {socialStats.map((stat) => (
          <div
            key={stat.label}
            className="border border-[var(--p3-border)] bg-black/25 px-3.5 py-2"
          >
            <div className="flex items-center justify-between font-mono text-xs font-bold">
              <span className="text-p3-accent">{stat.label}</span>
              <span className="text-p3-ink">LV.{stat.value}</span>
            </div>
            <p className="mt-0.5 text-xs text-p3-muted">{stat.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function P3AboutStatus() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="p3-section-shell relative">
      <div className="mx-auto w-full max-w-7xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 border-b border-[var(--p3-border)] pb-5"
        >
          <span className="p3-clip-slant-both inline-block bg-[var(--p3-crimson)] px-3.5 py-1 font-mono text-[0.7rem] font-bold uppercase tracking-[0.26em] text-white shadow-[3px_3px_0_var(--p3-black)]">
            02 // STATUS
          </span>
          <h2 className="p3-outline-title mt-3 max-w-3xl font-display text-4xl font-black italic uppercase tracking-tight text-white sm:text-5xl">
            {portfolioIdentity.aboutHeading}
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Left: Editorial Philosophy Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="p3-panel p3-clip-card flex flex-col justify-between p-6 sm:p-9"
          >
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-p3-accent">
                PROTAGONIST // PHILOSOPHY
              </p>
              <div className="mt-5 space-y-5 text-base leading-8 text-p3-ink/90 sm:text-lg">
                {portfolioIdentity.aboutParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-[var(--p3-border)] pt-6">
              <p className="font-mono text-[0.68rem] font-bold uppercase tracking-[0.24em] text-p3-muted">
                EQUIPPED ARSENAL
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
          </motion.div>

          {/* Right: Social Stats Triad Radar */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="p3-panel p3-clip-card p-6 sm:p-8"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[var(--p3-border)] pb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-p3-accent">
                CRAFT TRIAD // PARAMETERS
              </span>
              <span className="font-mono text-[0.68rem] text-p3-muted">MAX 100</span>
            </div>
            <P3RadarChart />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
