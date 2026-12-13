'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { portfolioIdentity, socialStats } from '@/lib/portfolio-data';

function P3RadarChart({ isDark }: { isDark: boolean }) {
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

  const gridStroke = isDark ? 'rgba(24, 242, 162, 0.42)' : 'rgba(44, 238, 255, 0.4)';
  const polyAccent = isDark ? '#18f2a2' : '#2ceeff';
  const dotFill = isDark ? '#2ceeff' : '#ffe600';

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
              stroke={gridStroke}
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
              stroke={gridStroke}
              strokeDasharray="3 3"
              strokeWidth="1.2"
            />
          );
        })}

        <motion.polygon
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          points={polygonPoints}
          fill={polyAccent}
          fillOpacity="0.28"
          stroke={polyAccent}
          strokeWidth="2.4"
        />

        {dataPoints.map((pt, i) => (
          <circle
            key={i}
            cx={pt.x}
            cy={pt.y}
            r="4.5"
            fill={dotFill}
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
            className={`border px-3.5 py-2 ${
              isDark
                ? 'border-[#18f2a2]/40 bg-black/55'
                : 'border-[#2ceeff]/35 bg-black/40'
            }`}
          >
            <div className="flex items-center justify-between font-mono text-xs font-bold">
              <span className={isDark ? 'text-[#18f2a2]' : 'text-[#2ceeff]'}>
                {stat.label}
              </span>
              <span className={isDark ? 'text-[#2ceeff]' : 'text-[#ffe600]'}>
                LV.{stat.value}
              </span>
            </div>
            <p
              className={`mt-0.5 font-serif text-xs ${
                isDark ? 'text-[#c4fcec]' : 'text-[#bceaff]'
              }`}
            >
              {stat.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Era3About({ isDark }: { isDark: boolean }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="p3-about" className="relative w-full px-4 py-4 sm:px-6 sm:py-6 lg:px-10">
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className={`mb-6 border-b pb-4 sm:mb-8 ${
            isDark ? 'border-[#18f2a2]/45' : 'border-[#2ceeff]/45'
          }`}
        >
          <span
            className={`p3-clip-slant-both inline-block px-4 py-1 font-mono text-[0.7rem] font-bold uppercase tracking-[0.26em] shadow-[3px_3px_0_#05080f] ${
              isDark
                ? 'bg-[#18f2a2] text-[#03120e]'
                : 'bg-[#e60012] text-white'
            }`}
          >
            03 // ABOUT &amp; CRAFT · {isDark ? '00:00 DARK HOUR' : 'AFTER SCHOOL'}
          </span>
          <h2 className="mt-3 max-w-3xl font-display text-4xl font-black italic uppercase tracking-tight text-white drop-shadow-[3px_3px_0_#05080f] sm:text-5xl">
            {portfolioIdentity.aboutHeading}
          </h2>
        </motion.div>

        <div className="grid items-stretch gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Left: Tilted Philosophy Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className={`p3-clip-card flex flex-col justify-between border-2 border-r-4 border-t-4 p-6 transition-colors duration-300 sm:p-7 lg:-rotate-1 ${
              isDark
                ? 'border-[#18f2a2] border-r-[#2ceeff] border-t-[#2ceeff] bg-[#061a14]/95 text-[#e6fff5] shadow-[6px_6px_0_#020a07]'
                : 'border-[#05080f] border-r-[#e60012] border-t-[#e60012] bg-white text-[#05080f] shadow-[6px_6px_0_#05080f]'
            }`}
          >
            <div>
              <div
                className={`flex items-center justify-between border-b-2 pb-3 ${
                  isDark ? 'border-[#18f2a2]/50' : 'border-[#05080f]'
                }`}
              >
                <p
                  className={`font-mono text-xs font-extrabold uppercase tracking-[0.24em] ${
                    isDark ? 'text-[#18f2a2]' : 'text-[#e60012]'
                  }`}
                >
                  ABOUT // PHILOSOPHY
                </p>
                <span
                  className={`px-2 py-0.5 font-mono text-[0.65rem] font-bold ${
                    isDark
                      ? 'bg-[#18f2a2] text-[#03120e]'
                      : 'bg-[#05080f] text-white'
                  }`}
                >
                  {isDark ? '00:00' : 'LV. MAX'}
                </span>
              </div>

              <div className="mt-5 space-y-5 font-serif text-base leading-8 sm:text-lg">
                {portfolioIdentity.aboutParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <div
              className={`mt-8 border-t-2 pt-6 ${
                isDark ? 'border-[#18f2a2]/40' : 'border-[#05080f]'
              }`}
            >
              <p className="font-mono text-[0.68rem] font-extrabold uppercase tracking-[0.24em] opacity-75">
                CORE ARSENAL
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {portfolioIdentity.coreArsenal.map((tech) => (
                  <span
                    key={tech}
                    className={`p3-clip-slant-both px-4 py-1.5 font-mono text-xs font-extrabold uppercase tracking-widest ${
                      isDark
                        ? 'bg-[#18f2a2] text-[#03120e]'
                        : 'bg-[#05080f] text-white'
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Craft Triad Radar Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className={`p3-clip-card border-2 p-6 shadow-[6px_6px_0_#040712] transition-colors duration-300 sm:p-7 ${
              isDark
                ? 'p3-darkhour-halftone border-[#18f2a2]/70 bg-[#03120e]/95'
                : 'p3-halftone border-[#2ceeff]/55 bg-[#04158a]/92'
            }`}
          >
            <div
              className={`mb-3 flex items-center justify-between border-b pb-3 ${
                isDark ? 'border-[#18f2a2]/40' : 'border-[#2ceeff]/40'
              }`}
            >
              <span
                className={`font-mono text-xs font-bold uppercase tracking-[0.24em] ${
                  isDark ? 'text-[#18f2a2]' : 'text-[#2ceeff]'
                }`}
              >
                CRAFT TRIAD // PARAMETERS
              </span>
              <span
                className={`font-mono text-[0.68rem] font-bold ${
                  isDark ? 'text-[#2ceeff]' : 'text-[#ffe600]'
                }`}
              >
                MAX 100
              </span>
            </div>
            <P3RadarChart isDark={isDark} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
