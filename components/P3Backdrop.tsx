'use client';

import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useEffect, useRef, useState } from 'react';

const BUBBLES = [
  { id: 1, left: '8%', size: 12, duration: 15, delay: 0 },
  { id: 2, left: '19%', size: 22, duration: 19, delay: 2.5 },
  { id: 3, left: '34%', size: 10, duration: 14, delay: 5 },
  { id: 4, left: '52%', size: 18, duration: 21, delay: 1.5 },
  { id: 5, left: '68%', size: 26, duration: 23, delay: 4 },
  { id: 6, left: '81%', size: 14, duration: 16, delay: 0.8 },
  { id: 7, left: '91%', size: 20, duration: 20, delay: 3.2 },
];

export default function P3Backdrop() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [sweepKey, setSweepKey] = useState(0);
  const prevThemeRef = useRef<string | undefined>(undefined);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (prevThemeRef.current && prevThemeRef.current !== resolvedTheme) {
      setSweepKey((prev) => prev + 1);
    }
    prevThemeRef.current = resolvedTheme;
  }, [mounted, resolvedTheme]);

  const isDarkHour = mounted && resolvedTheme === 'dark-hour';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--p3-bg)] transition-colors duration-500"
    >
      {/* Multi-stop diagonal Persona 3 gradient */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle at 18% 15%, color-mix(in srgb, var(--p3-primary) 34%, transparent), transparent 48%), radial-gradient(circle at 84% 78%, color-mix(in srgb, var(--p3-accent) 18%, transparent), transparent 45%), linear-gradient(135deg, var(--p3-bg) 0%, var(--p3-bg-mid) 48%, var(--p3-bg-deep) 100%)',
        }}
      />

      {/* Subtle architectural coordinate grid */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--p3-border) 1px, transparent 1px), linear-gradient(to bottom, var(--p3-border) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* P3R Diagonal Geometric Ribbons */}
      <div
        className="absolute -left-24 top-[-12%] h-[140%] w-40 -rotate-12 opacity-20 transition-colors duration-500 sm:w-56"
        style={{ background: 'linear-gradient(180deg, var(--p3-primary), transparent 75%)' }}
      />
      <div
        className="absolute right-[-8%] top-[-15%] h-[130%] w-64 rotate-[16deg] opacity-15 transition-colors duration-500 sm:w-96"
        style={{ background: 'linear-gradient(180deg, var(--p3-accent), transparent 70%)' }}
      />
      <div
        className="absolute left-[42%] top-[-10%] h-[120%] w-[2px] -rotate-[18deg] opacity-30"
        style={{ backgroundColor: 'var(--p3-accent)' }}
      />

      {/* Giant angled background typography watermark */}
      <div className="absolute -right-12 top-[26%] hidden -rotate-12 select-none font-display text-[11rem] font-black italic leading-none tracking-tighter text-white/[0.03] lg:block">
        MEMENTO MORI
      </div>
      <div className="absolute -left-8 bottom-[12%] hidden -rotate-6 select-none font-display text-[8rem] font-black italic leading-none tracking-tighter text-white/[0.025] lg:block">
        CATAPANG
      </div>

      {/* Bottom fluid wave silhouette */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-44 opacity-25 sm:h-56"
        animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            fill="var(--p3-primary)"
            d="M0,192L80,181.3C160,171,320,149,480,165.3C640,181,800,235,960,240C1120,245,1280,203,1360,181.3L1440,160L1440,320L0,320Z"
          />
          <path
            fill="var(--p3-accent)"
            fillOpacity="0.28"
            d="M0,256L90,240C180,224,360,192,540,197.3C720,203,900,245,1080,256C1260,267,1350,245,1440,224L1440,320L0,320Z"
          />
        </svg>
      </motion.div>

      {/* P3R water / light particles */}
      {!prefersReducedMotion &&
        BUBBLES.map((bubble) => (
          <motion.span
            key={bubble.id}
            className="absolute -bottom-10 rounded-full border border-[var(--p3-accent)]/40 bg-[var(--p3-accent)]/10"
            style={{
              left: bubble.left,
              width: bubble.size,
              height: bubble.size,
            }}
            animate={{
              y: [0, -920],
              x: [0, 14, -10, 0],
              opacity: [0, 0.55, 0.35, 0],
            }}
            transition={{
              duration: bubble.duration,
              delay: bubble.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}

      {/* Dark Hour scanline & eerie vignette overlay */}
      <div
        className={`p3-dark-hour-scanlines absolute inset-0 transition-opacity duration-500 ${
          isDarkHour ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          isDarkHour ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at center, transparent 48%, rgba(0, 8, 3, 0.72) 100%)',
        }}
      />

      {/* Diagonal theme transition flash */}
      <AnimatePresence>
        {sweepKey > 0 && !prefersReducedMotion && (
          <motion.div
            key={sweepKey}
            initial={{ x: '-120%', opacity: 0.75 }}
            animate={{ x: '130%', opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 -skew-x-12"
            style={{
              background:
                'linear-gradient(90deg, transparent, var(--p3-accent), transparent)',
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
