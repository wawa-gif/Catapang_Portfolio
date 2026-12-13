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
              stroke="rgba(44, 238, 255, 0.4)"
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
              stroke="rgba(44, 238, 255, 0.4)"
              strokeDasharray="3 3"
              strokeWidth="1.2"
            />
          );
        })}

        <motion.polygon
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          points={polygonPoints}
          fill="#2ceeff"
          fillOpacity="0.28"
          stroke="#2ceeff"
          strokeWidth="2.4"
        />

        {dataPoints.map((pt, i) => (
          <circle
            key={i}
            cx={pt.x}
            cy={pt.y}
            r="4.5"
            fill="#ffe600"
            stroke="#05080f"
            strokeWidth="1.5"
          />
        ))}

        <text
          x={cx}
          y={30}
          textAnchor="middle"
          fill="#ffffff"
          className="font-mono text-[11px] font-bold tracking-[0.18em]"
        >
          {socialStats[0].label} [{socialStats[0].value}]
        </text>
        <text
          x={248}
          y={222}
          textAnchor="middle"
          fill="#ffffff"
          className="font-mono text-[11px] font-bold tracking-[0.18em]"
        >
          {socialStats[1].label} [{socialStats[1].value}]
        </text>
        <text
          x={52}
          y={222}
          textAnchor="middle"
          fill="#ffffff"
          className="font-mono text-[11px] font-bold tracking-[0.18em]"
        >
          {socialStats[2].label} [{socialStats[2].value}]
        </text>
      </svg>

      <div className="mt-2 grid w-full gap-2">
        {socialStats.map((stat) => (
          <div
            key={stat.label}
            className="border border-[#2ceeff]/35 bg-black/40 px-3.5 py-2"
          >
            <div className="flex items-center justify-between font-mono text-xs font-bold">
              <span className="text-[#2ceeff]">{stat.label}</span>
              <span className="text-[#ffe600]">LV.{stat.value}</span>
            </div>
            <p className="mt-0.5 font-serif text-xs text-[#bceaff]">{stat.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Era3About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="p3-about" className="era-section-shell relative">
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-10 border-b border-[#2ceeff]/45 pb-5"
        >
          <span className="p3-clip-slant-both inline-block bg-[#e60012] px-4 py-1 font-mono text-[0.7rem] font-bold uppercase tracking-[0.26em] text-white shadow-[3px_3px_0_#05080f]">
            ERA III // PERSONA 3 RELOAD — STATUS &amp; CRAFT
          </span>
          <h2 className="mt-3 max-w-3xl font-display text-4xl font-black italic uppercase tracking-tight text-white drop-shadow-[3px_3px_0_#05080f] sm:text-5xl">
            {portfolioIdentity.aboutHeading}
          </h2>
        </motion.div>

        <div className="grid items-stretch gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Left: Tilted Stark-White Serif Philosophy Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="p3-clip-card flex flex-col justify-between border-2 border-[#05080f] border-r-4 border-t-4 border-r-[#e60012] border-t-[#e60012] bg-white p-6 text-[#05080f] shadow-[6px_6px_0_#05080f] sm:p-9 lg:-rotate-1"
          >
            <div>
              <div className="flex items-center justify-between border-b-2 border-[#05080f] pb-3">
                <p className="font-mono text-xs font-extrabold uppercase tracking-[0.24em] text-[#e60012]">
                  PROTAGONIST // PHILOSOPHY
                </p>
                <span className="bg-[#05080f] px-2 py-0.5 font-mono text-[0.65rem] font-bold text-white">
                  LV. MAX
                </span>
              </div>

              <div className="mt-5 space-y-5 font-serif text-base leading-8 text-[#05080f] sm:text-lg">
                {portfolioIdentity.aboutParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t-2 border-[#05080f] pt-6">
              <p className="font-mono text-[0.68rem] font-extrabold uppercase tracking-[0.24em] opacity-75">
                EQUIPPED ARSENAL
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {portfolioIdentity.coreArsenal.map((tech) => (
                  <span
                    key={tech}
                    className="p3-clip-slant-both bg-[#05080f] px-4 py-1.5 font-mono text-xs font-extrabold uppercase tracking-widest text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Cobalt Halftone Craft Triad Radar Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="p3-halftone p3-clip-card border-2 border-[#2ceeff]/55 bg-[#04158a]/90 p-6 shadow-[6px_6px_0_#040712] sm:p-8"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#2ceeff]/40 pb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#2ceeff]">
                CRAFT TRIAD // PARAMETERS
              </span>
              <span className="font-mono text-[0.68rem] font-bold text-[#ffe600]">
                MAX 100
              </span>
            </div>
            <P3RadarChart />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
