'use client';

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { useTheme } from 'next-themes';
import { useEffect, useRef, useState } from 'react';
import menuLeftArt from '@/public/p3-menu-left.png';

const BUBBLES = [
  { id: 1, left: '38%', size: 10, duration: 15, delay: 0 },
  { id: 2, left: '52%', size: 16, duration: 19, delay: 2.2 },
  { id: 3, left: '66%', size: 9, duration: 14, delay: 4.5 },
  { id: 4, left: '78%', size: 14, duration: 21, delay: 1.3 },
  { id: 5, left: '89%', size: 18, duration: 23, delay: 3.6 },
];

export default function P3Backdrop({ activeView }: { activeView: string }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [sweepKey, setSweepKey] = useState(0);
  const prevThemeRef = useRef<string | undefined>(undefined);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 22 });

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

  useEffect(() => {
    if (prefersReducedMotion) {
      pointerX.set(0);
      pointerY.set(0);
      return;
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pointerX.set(nx * -10);
      pointerY.set(ny * -6);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [prefersReducedMotion, pointerX, pointerY]);

  const isDarkHour = mounted && resolvedTheme === 'dark-hour';
  const isMenu = activeView === 'menu';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--p3-bg)] transition-colors duration-500"
    >
      {/* Royal-Blue Underwater Gradient */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle at 78% 10%, color-mix(in srgb, var(--p3-ice) 42%, transparent), transparent 46%), radial-gradient(circle at 42% 55%, color-mix(in srgb, var(--p3-bg-mid) 90%, transparent), transparent 64%), linear-gradient(180deg, var(--p3-bg) 0%, var(--p3-bg-mid) 52%, var(--p3-bg-deep) 100%)',
        }}
      />

      {/* Faint Distant Shrine / Tartarus Arch Geometry (matching center background in screenshot) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: smoothX, y: smoothY }}
        className="absolute inset-0 opacity-20"
      >
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <g fill="none" stroke="var(--p3-bg-deep)" strokeWidth="14">
            <path d="M440,180 L1020,180" />
            <path d="M480,255 L980,255" />
            <line x1="560" y1="180" x2="545" y2="760" />
            <line x1="900" y1="180" x2="915" y2="760" />
            <circle cx="730" cy="400" r="145" strokeWidth="6" strokeOpacity="0.55" />
            <circle cx="730" cy="400" r="110" strokeWidth="3" strokeOpacity="0.4" />
          </g>
          {/* Perspective floor grid */}
          <g stroke="var(--p3-accent)" strokeOpacity="0.16" strokeWidth="1.5">
            <line x1="350" y1="900" x2="620" y2="590" />
            <line x1="730" y1="900" x2="730" y2="590" />
            <line x1="1120" y1="900" x2="840" y2="590" />
            <line x1="1420" y1="900" x2="960" y2="590" />
          </g>
        </svg>
      </motion.div>

      {/* Top-Right Shimmering Cyan Water Surface Ripples */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -5, 0], x: [0, 7, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[-3%] top-[-2%] h-52 w-[68%] opacity-90 sm:h-64 lg:w-[58%]"
      >
        <svg viewBox="0 0 800 300" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="p3-ocean-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--p3-accent)" stopOpacity="0.06" />
              <stop offset="48%" stopColor="var(--p3-ice)" stopOpacity="0.72" />
              <stop offset="100%" stopColor="var(--p3-white)" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <path
            d="M120,0 L800,0 L800,195 C730,170 688,188 632,150 C572,110 524,146 462,114 C398,82 344,102 285,58 C236,24 185,28 120,0 Z"
            fill="url(#p3-ocean-top)"
          />
          <polygon points="310,22 455,14 410,40 286,44" fill="var(--p3-white)" fillOpacity="0.52" />
          <polygon points="495,52 665,34 612,72 470,80" fill="var(--p3-white)" fillOpacity="0.64" />
          <polygon points="615,102 778,82 738,116 592,126" fill="var(--p3-accent)" fillOpacity="0.75" />
          <polygon points="410,74 520,66 490,88 392,92" fill="var(--p3-bg)" fillOpacity="0.4" />
          <polygon points="568,18 725,10 690,32 548,38" fill="var(--p3-bg)" fillOpacity="0.34" />
        </svg>
      </motion.div>

      {/* Left Protagonist Cutout Layer (from uploaded P3R Pause Menu screenshot) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? { opacity: isMenu ? 1 : 0.65 }
            : {
                x: isMenu ? '0%' : '-12%',
                scale: isMenu ? 1 : 0.96,
                opacity: isMenu ? 1 : 0.62,
              }
        }
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-y-0 left-0 flex items-stretch will-change-transform"
      >
        <img
          src={menuLeftArt.src}
          alt=""
          className="h-full w-auto max-w-[72vw] select-none object-contain object-left opacity-30 transition-[filter,opacity] duration-500 sm:max-w-[54vw] sm:opacity-70 md:opacity-100"
          style={{
            filter: isDarkHour
              ? 'hue-rotate(-78deg) saturate(1.25) brightness(0.92) contrast(1.08)'
              : 'none',
          }}
        />
      </motion.div>

      {/* Subtle Darkening Scrim on Sub-Screens so Foreground Cards Stay Effortlessly Readable */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          isMenu ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          background: isDarkHour
            ? 'linear-gradient(90deg, rgba(2,18,10,0.28) 0%, rgba(2,18,10,0.68) 42%, rgba(2,18,10,0.58) 100%)'
            : 'linear-gradient(90deg, rgba(4,21,138,0.18) 0%, rgba(4,21,138,0.62) 42%, rgba(4,21,138,0.52) 100%)',
        }}
      />

      {/* Rising Water Bubbles */}
      {!prefersReducedMotion &&
        BUBBLES.map((bubble) => (
          <motion.span
            key={bubble.id}
            className="absolute -bottom-10 rounded-full border border-[var(--p3-ice)]/50 bg-[var(--p3-accent)]/15"
            style={{
              left: bubble.left,
              width: bubble.size,
              height: bubble.size,
            }}
            animate={{
              y: [0, -940],
              x: [0, 12, -10, 0],
              opacity: [0, 0.6, 0.35, 0],
            }}
            transition={{
              duration: bubble.duration,
              delay: bubble.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}

      {/* Dark Hour Scanline & Vignette Overlay */}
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
            'radial-gradient(circle at center, transparent 52%, rgba(0, 8, 3, 0.58) 100%)',
        }}
      />

      {/* Diagonal Theme Switch Flash */}
      <AnimatePresence>
        {sweepKey > 0 && !prefersReducedMotion && (
          <motion.div
            key={sweepKey}
            initial={{ x: '-120%', opacity: 0.78 }}
            animate={{ x: '130%', opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 -skew-x-12"
            style={{
              background: 'linear-gradient(90deg, transparent, var(--p3-white), transparent)',
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
