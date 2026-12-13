'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { getMoonPhaseInfo, getTimeOfDayLabel, MoonPhaseInfo } from '@/lib/portfolio-data';

function MoonPhaseGlyph({
  cycleProgress,
  isDarkHour,
}: {
  cycleProgress: number;
  isDarkHour: boolean;
}) {
  const phaseAngle = cycleProgress * 2 * Math.PI;
  const shift = Math.cos(phaseAngle) * 14;
  const fill = isDarkHour ? '#d8ff4d' : '#38f4ff';

  return (
    <svg viewBox="0 0 36 36" className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" aria-hidden="true">
      <defs>
        <mask id="p3-moon-mask">
          <rect x="0" y="0" width="36" height="36" fill="black" />
          <circle cx="18" cy="18" r="13" fill="white" />
          {!isDarkHour && <circle cx={18 + shift} cy="18" r="12.2" fill="black" />}
        </mask>
      </defs>
      <circle cx="18" cy="18" r="13.5" fill="var(--p3-black)" fillOpacity="0.65" />
      <circle cx="18" cy="18" r="13" fill={fill} mask="url(#p3-moon-mask)" />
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

  const month = mounted ? String(current.getMonth() + 1).padStart(2, '0') : '--';
  const day = mounted ? String(current.getDate()).padStart(2, '0') : '--';
  const weekday = mounted
    ? current.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()
    : '---';

  const timeSlot = mounted
    ? isDarkHour
      ? '00:00 // DARK HOUR'
      : getTimeOfDayLabel(current)
    : 'STANDBY';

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
      aria-label="Persona 3 Date, Moon Phase, and Dark Hour Mode"
      className="fixed right-3 top-3 z-40 flex flex-col items-end gap-1.5 sm:right-5 sm:top-4"
    >
      {/* Crisp P3R Date & Moon HUD */}
      <div className="p3-white-box flex items-center gap-2.5 px-3.5 py-1.5 sm:gap-3 sm:px-4">
        <div className="flex items-baseline gap-1.5 font-display italic leading-none">
          <span className="text-xl font-black tracking-tight sm:text-2xl">
            {month}/{day}
          </span>
          <span className="bg-[var(--p3-crimson)] px-1.5 py-0.5 font-mono text-[0.62rem] font-extrabold not-italic tracking-widest text-white">
            {weekday}
          </span>
        </div>

        <div className="h-5 w-[1.5px] bg-[var(--p3-black)]/25" />

        <div className="hidden flex-col text-right sm:flex">
          <span className="font-mono text-[0.65rem] font-extrabold tracking-[0.18em]">
            {timeSlot}
          </span>
          <span className="font-mono text-[0.58rem] font-semibold tracking-[0.14em] opacity-75">
            {isDarkHour
              ? '25TH HR // ACTIVE'
              : `${moon.phaseName} · ${moon.daysToFullMoon === 0 ? 'FULL TONIGHT' : `${moon.daysToFullMoon}D TO FULL`}`}
          </span>
        </div>

        <div className={isDarkHour && !prefersReducedMotion ? 'animate-pulse' : ''}>
          <MoonPhaseGlyph cycleProgress={moon.cycleProgress} isDarkHour={isDarkHour} />
        </div>
      </div>

      {/* Velvet Blue <-> Dark Hour Switcher */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-pressed={isDarkHour}
        aria-label={isDarkHour ? 'Return to Velvet Blue mode' : 'Enter Dark Hour mode'}
        className="p3-wedge group flex items-center gap-2 border border-[var(--p3-black)] bg-[var(--p3-surface-2)] px-5 py-1.5 font-mono text-[0.65rem] font-bold uppercase tracking-[0.2em] text-p3-ink shadow-[4px_4px_0px_var(--p3-black)] transition-all hover:bg-[var(--p3-white)] hover:text-[var(--p3-crimson)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p3-accent)]"
      >
        <span
          className={`h-2 w-2 rotate-45 transition-colors ${
            isDarkHour ? 'bg-[var(--p3-accent)]' : 'bg-[var(--p3-crimson)]'
          }`}
        />
        <span>{isDarkHour ? 'RETURN TO VELVET' : 'ENTER DARK HOUR'}</span>
      </button>
    </motion.aside>
  );
}
