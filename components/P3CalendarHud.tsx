'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import {
  getMoonPhaseInfo,
  getTimeOfDayLabel,
  MoonPhaseInfo,
  portfolioIdentity,
} from '@/lib/portfolio-data';

function MoonPhaseGlyph({
  cycleProgress,
  isDarkHour,
}: {
  cycleProgress: number;
  isDarkHour: boolean;
}) {
  const phaseAngle = cycleProgress * 2 * Math.PI;
  const shift = Math.cos(phaseAngle) * 14;

  return (
    <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" aria-hidden="true">
      <defs>
        <mask id="p3-moon-mask">
          <rect x="0" y="0" width="36" height="36" fill="black" />
          <circle cx="18" cy="18" r="13" fill="white" />
          {!isDarkHour && <circle cx={18 + shift} cy="18" r="12.2" fill="black" />}
        </mask>
      </defs>
      <circle cx="18" cy="18" r="13.5" fill="var(--p3-black)" fillOpacity="0.65" />
      <circle cx="18" cy="18" r="13" fill="var(--p3-gold)" mask="url(#p3-moon-mask)" />
    </svg>
  );
}

export default function P3CalendarHud() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const isDarkHour = mounted && resolvedTheme === 'dark-hour';
  const current = now ?? new Date(Date.UTC(2026, 0, 1, 12, 0, 0));

  const month = mounted ? String(current.getMonth() + 1) : '--';
  const day = mounted ? String(current.getDate()) : '--';
  const weekday = mounted
    ? current.toLocaleDateString('en-US', { weekday: 'short' })
    : '---';

  const timeLabel = mounted
    ? isDarkHour
      ? 'Dark Hour'
      : getTimeOfDayLabel(current)
    : 'STANDBY';

  const watermarkWord = isDarkHour ? 'DARK HOUR' : timeLabel;

  const moon: MoonPhaseInfo = mounted
    ? getMoonPhaseInfo(current)
    : {
        phaseName: 'CALIBRATING',
        illumination: 0.5,
        cycleProgress: 0.5,
        daysToFullMoon: 0,
      };

  const toggleTheme = () => {
    setTheme(isDarkHour ? 'velvet' : 'dark-hour');
  };

  return (
    <motion.aside
      initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Persona 3 Date, Moon Phase, Objectives, and Dark Hour Mode"
      className="fixed right-3 top-2 z-40 flex flex-col items-end gap-1.5 sm:right-5 sm:top-3"
    >
      {/* Floating Watermarked Top-Right Date & Moon HUD (Screen 87/96) */}
      <div className="relative flex items-center gap-3 px-2 py-1">
        {/* Glowing Background Watermark */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -right-1 -top-1 select-none whitespace-nowrap font-display text-4xl font-black italic uppercase tracking-tight opacity-45 sm:text-5xl ${
            isDarkHour ? 'text-[var(--p3-green)]' : 'text-[var(--p3-accent)]'
          }`}
        >
          {watermarkWord}
        </span>

        {/* Foreground Date + Weekday + Time Caption */}
        <div className="relative z-10 flex flex-col items-end">
          <div className="flex items-center gap-1.5 leading-none">
            <span className="font-display text-2xl font-black italic tracking-tight text-white drop-shadow-[2px_2px_0_var(--p3-black)] sm:text-3xl">
              {month}/{day}
            </span>
            <span className="p3-clip-slant-both bg-[var(--p3-black)] px-2 py-0.5 font-display text-xs font-extrabold italic text-white">
              {weekday}
            </span>
          </div>
          <span className="mt-0.5 font-sans text-xs font-bold tracking-wide text-white drop-shadow-[1px_1px_0_var(--p3-black)]">
            {isDarkHour ? '00:00 · Dark Hour' : `${timeLabel.toLowerCase()} · ${moon.phaseName.toLowerCase()}`}
          </span>
        </div>

        {/* Gold Moon Phase + Days Limit */}
        <div className="relative z-10 flex items-center gap-1">
          <span className="font-display text-xl font-black italic text-[var(--p3-gold)] drop-shadow-[2px_2px_0_var(--p3-black)]">
            {moon.daysToFullMoon}
          </span>
          <div className={isDarkHour && !prefersReducedMotion ? 'animate-pulse' : ''}>
            <MoonPhaseGlyph cycleProgress={moon.cycleProgress} isDarkHour={isDarkHour} />
          </div>
        </div>
      </div>

      {/* Pinned Mission Objective Strips (Screen 87/96) */}
      <div className="hidden flex-col items-end gap-1 sm:flex">
        {portfolioIdentity.availabilityPills.map((pill) => (
          <div
            key={pill}
            className="p3-clip-slant-both flex items-center gap-2 bg-[var(--p3-black)]/75 px-4 py-0.5 text-xs text-white backdrop-blur-sm"
          >
            <span className="font-display text-xs font-black italic uppercase tracking-wider text-white">
              NEW
            </span>
            <span className="font-sans font-medium text-p3-muted">{pill}</span>
          </div>
        ))}
      </div>

      {/* Velvet Blue <-> Dark Hour Switcher */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-pressed={isDarkHour}
        aria-label={isDarkHour ? 'Exit Dark Hour mode' : 'Enter Dark Hour mode'}
        className="p3-wedge group mt-0.5 flex items-center gap-2 border border-[var(--p3-black)] bg-[var(--p3-white)] px-5 py-1 font-mono text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-[var(--p3-black)] shadow-[4px_4px_0px_var(--p3-black)] transition-all hover:bg-[var(--p3-crimson)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p3-accent)]"
      >
        <span
          className={`h-2 w-2 rotate-45 transition-colors ${
            isDarkHour
              ? 'bg-[var(--p3-green)] group-hover:bg-white'
              : 'bg-[var(--p3-crimson)] group-hover:bg-white'
          }`}
        />
        <span>{isDarkHour ? 'EXIT DARK HOUR' : 'ENTER DARK HOUR'}</span>
      </button>
    </motion.aside>
  );
}
