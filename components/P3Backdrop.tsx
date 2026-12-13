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
import protagonistArt from '@/public/p3-protagonist.jpg';

const BUBBLES = [
  { id: 1, left: '12%', size: 10, duration: 15, delay: 0 },
  { id: 2, left: '26%', size: 18, duration: 19, delay: 2.5 },
  { id: 3, left: '44%', size: 9, duration: 14, delay: 5 },
  { id: 4, left: '61%', size: 16, duration: 21, delay: 1.5 },
  { id: 5, left: '74%', size: 22, duration: 23, delay: 4 },
  { id: 6, left: '86%', size: 12, duration: 16, delay: 0.8 },
  { id: 7, left: '93%', size: 16, duration: 20, delay: 3.2 },
];

interface CameraPreset {
  x: string;
  y: string;
  scale: number;
  rotate: number;
  opacity: number;
}

const CAMERA_PRESETS: Record<string, CameraPreset> = {
  home: { x: '0%', y: '0%', scale: 1.04, rotate: 0, opacity: 0.92 },
  projects: { x: '-8%', y: '-3%', scale: 1.15, rotate: -1.4, opacity: 0.78 },
  about: { x: '9%', y: '-7%', scale: 1.24, rotate: 1.2, opacity: 0.86 },
  experience: { x: '-5%', y: '2%', scale: 1.1, rotate: -0.9, opacity: 0.76 },
  contact: { x: '3%', y: '4%', scale: 1.02, rotate: 0, opacity: 0.88 },
};

export default function P3Backdrop({ activeSection }: { activeSection: string }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [sweepKey, setSweepKey] = useState(0);
  const prevThemeRef = useRef<string | undefined>(undefined);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 75, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 75, damping: 22 });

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
      pointerX.set(nx * -12);
      pointerY.set(ny * -8);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [prefersReducedMotion, pointerX, pointerY]);

  const isDarkHour = mounted && resolvedTheme === 'dark-hour';
  const camera = CAMERA_PRESETS[activeSection] ?? CAMERA_PRESETS.home;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--p3-bg)] transition-colors duration-500"
    >
      {/* Plane 1: Far Abyss Gradient & Coordinate Grid */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle at 72% 28%, color-mix(in srgb, var(--p3-primary) 34%, transparent), transparent 52%), radial-gradient(circle at 18% 82%, color-mix(in srgb, var(--p3-accent) 16%, transparent), transparent 45%), linear-gradient(135deg, var(--p3-bg) 0%, var(--p3-bg-mid) 52%, var(--p3-bg-deep) 100%)',
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--p3-border) 1px, transparent 1px), linear-gradient(to bottom, var(--p3-border) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Giant angled background watermark behind the protagonist */}
      <div className="absolute -right-12 top-[22%] hidden -rotate-12 select-none font-display text-[11rem] font-black italic leading-none tracking-tighter text-white/[0.03] lg:block">
        MEMENTO MORI
      </div>

      {/* Plane 2: Dynamic P3R Character Stage */}
      <motion.div
        animate={
          prefersReducedMotion
            ? { opacity: camera.opacity }
            : {
                x: camera.x,
                y: camera.y,
                scale: camera.scale,
                rotate: camera.rotate,
                opacity: camera.opacity,
              }
        }
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 origin-[72%_42%] will-change-transform"
      >
        <motion.div
          style={prefersReducedMotion ? undefined : { x: smoothX, y: smoothY }}
          className="h-full w-full"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative h-full w-full"
          >
            <img
              src={protagonistArt.src}
              alt=""
              className="h-full w-full select-none object-cover object-[72%_20%] transition-[filter] duration-700"
              style={{
                filter: isDarkHour
                  ? 'hue-rotate(-72deg) saturate(1.3) brightness(0.9) contrast(1.12)'
                  : 'saturate(1.08) contrast(1.04)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 84% 88% at 68% 46%, black 52%, transparent 98%)',
                maskImage:
                  'radial-gradient(ellipse 84% 88% at 68% 46%, black 52%, transparent 98%)',
              }}
            />

            {/* Dark Hour emerald atmospheric tint over protagonist */}
            <div
              className={`absolute inset-0 mix-blend-color transition-opacity duration-700 ${
                isDarkHour ? 'opacity-45' : 'opacity-0'
              }`}
              style={{ backgroundColor: '#1ee87a' }}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Plane 3: Foreground Directional Readability Scrim & P3R Motifs */}
      <div
        className="absolute inset-0 transition-all duration-500"
        style={{
          background: isDarkHour
            ? 'linear-gradient(90deg, rgba(3, 10, 6, 0.84) 0%, rgba(3, 10, 6, 0.42) 48%, rgba(3, 10, 6, 0.14) 100%)'
            : 'linear-gradient(90deg, rgba(3, 11, 30, 0.78) 0%, rgba(3, 11, 30, 0.34) 48%, rgba(3, 11, 30, 0.12) 100%)',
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
        className="absolute left-[46%] top-[-10%] h-[120%] w-[2px] -rotate-[18deg] opacity-25"
        style={{ backgroundColor: 'var(--p3-accent)' }}
      />

      {/* Bottom fluid wave silhouette */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-40 opacity-25 sm:h-52"
        animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="h-full w-full">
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
            'radial-gradient(circle at center, transparent 48%, rgba(0, 8, 3, 0.68) 100%)',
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
