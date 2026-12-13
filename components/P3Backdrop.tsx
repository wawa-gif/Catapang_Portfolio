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

const BUBBLES = [
  { id: 1, left: '14%', size: 10, duration: 15, delay: 0 },
  { id: 2, left: '28%', size: 16, duration: 19, delay: 2.4 },
  { id: 3, left: '46%', size: 8, duration: 14, delay: 4.8 },
  { id: 4, left: '64%', size: 14, duration: 21, delay: 1.4 },
  { id: 5, left: '78%', size: 20, duration: 23, delay: 3.8 },
  { id: 6, left: '90%', size: 11, duration: 16, delay: 0.7 },
];

const EDGE_LABELS: Record<string, string> = {
  home: 'MAIN',
  projects: 'COMPENDIUM',
  about: 'STATUS',
  experience: 'SOCIAL LINK',
  contact: 'SYSTEM',
};

interface CameraPreset {
  x: string;
  y: string;
  scale: number;
  rotate: number;
}

const CAMERA_PRESETS: Record<string, CameraPreset> = {
  home: { x: '0%', y: '0%', scale: 1, rotate: 0 },
  projects: { x: '-2.5%', y: '-2%', scale: 1.08, rotate: -1.4 },
  about: { x: '2%', y: '-3%', scale: 1.12, rotate: 1.1 },
  experience: { x: '-2%', y: '2%', scale: 1.06, rotate: -0.9 },
  contact: { x: '1%', y: '1%', scale: 1.02, rotate: 0 },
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
      pointerX.set(nx * -14);
      pointerY.set(ny * -9);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [prefersReducedMotion, pointerX, pointerY]);

  const isDarkHour = mounted && resolvedTheme === 'dark-hour';
  const camera = CAMERA_PRESETS[activeSection] ?? CAMERA_PRESETS.home;
  const edgeLabel = EDGE_LABELS[activeSection] ?? 'MAIN';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--p3-bg)] transition-colors duration-500"
    >
      {/* Plane 1: Underwater Cobalt Base + Diagonal Sunlit Classroom Beams */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle at 82% 8%, color-mix(in srgb, var(--p3-ice) 40%, transparent), transparent 45%), radial-gradient(circle at 38% 45%, color-mix(in srgb, var(--p3-bg-mid) 90%, transparent), transparent 65%), linear-gradient(155deg, var(--p3-bg) 0%, var(--p3-bg-mid) 48%, var(--p3-bg-deep) 100%)',
        }}
      />

      {/* Diagonal Sunlit Shafts (Title Screen 2/96) */}
      <div
        className="absolute -left-[6%] top-[-15%] h-[135%] w-[24%] rotate-[18deg] opacity-15"
        style={{ background: 'linear-gradient(180deg, var(--p3-accent), transparent 72%)' }}
      />
      <div
        className="absolute left-[24%] top-[-15%] h-[135%] w-[16%] rotate-[18deg] opacity-10"
        style={{ background: 'linear-gradient(180deg, var(--p3-white), transparent 65%)' }}
      />
      <div
        className="absolute right-[14%] top-[-18%] h-[140%] w-[22%] rotate-[18deg] opacity-20"
        style={{ background: 'linear-gradient(180deg, var(--p3-accent), transparent 76%)' }}
      />

      {/* Subtle Halftone Band (Character Status 44/96) */}
      <div className="p3-halftone absolute inset-y-0 right-0 w-1/2 opacity-40" />

      {/* Architectural Perspective Grid */}
      <div
        className="absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--p3-border) 1px, transparent 1px), linear-gradient(to bottom, var(--p3-border) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      {/* Oversized Low-Contrast Outlined Background Watermark */}
      <div className="p3-hollow-stroke absolute -right-10 top-[20%] hidden -rotate-12 select-none font-display text-[9.5rem] font-black italic leading-none tracking-tighter opacity-[0.07] lg:block">
        DAWN OF A NEW TALE
      </div>
      <div className="absolute bottom-[8%] left-[12%] hidden -rotate-6 select-none font-display text-[8rem] font-black italic leading-none tracking-tighter text-white/[0.04] lg:block">
        MEMENTO MORI
      </div>

      {/* Top-Right Shimmering Cyan Water Surface Caustics (Pause Menu 38/96) */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -6, 0], x: [0, 8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[-4%] top-[-2%] h-56 w-[62%] opacity-85 sm:h-72 lg:w-[54%]"
      >
        <svg viewBox="0 0 800 300" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="p3-water-glow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--p3-accent)" stopOpacity="0.1" />
              <stop offset="55%" stopColor="var(--p3-ice)" stopOpacity="0.72" />
              <stop offset="100%" stopColor="var(--p3-white)" stopOpacity="0.92" />
            </linearGradient>
          </defs>
          <path
            d="M160,0 L800,0 L800,190 C735,165 695,186 640,152 C578,114 532,148 470,118 C405,86 355,104 295,62 C245,28 205,34 160,0 Z"
            fill="url(#p3-water-glow)"
          />
          <polygon points="340,26 475,18 430,44 310,48" fill="var(--p3-white)" fillOpacity="0.45" />
          <polygon points="510,58 670,40 620,76 485,84" fill="var(--p3-white)" fillOpacity="0.58" />
          <polygon points="620,104 775,86 735,116 595,126" fill="var(--p3-accent)" fillOpacity="0.7" />
          <polygon points="415,78 525,70 495,90 398,94" fill="var(--p3-bg)" fillOpacity="0.42" />
          <polygon points="570,22 720,12 685,34 552,40" fill="var(--p3-bg)" fillOpacity="0.32" />
        </svg>
      </motion.div>

      {/* Plane 2: Abstract Shattered Prism Shards & Upright Arcana Tarot Wireframes */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: camera.x,
                y: camera.y,
                scale: camera.scale,
                rotate: camera.rotate,
              }
        }
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 will-change-transform"
      >
        <motion.div
          style={prefersReducedMotion ? undefined : { x: smoothX, y: smoothY }}
          className="relative h-full w-full"
        >
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
          >
            {/* Jagged White + Crimson Shattered Shard Cluster (Party Status 43/96 & Pause 38/96) */}
            <g opacity="0.22">
              <polygon
                points="1020,110 1320,40 1245,355 965,270"
                fill="none"
                stroke="var(--p3-white)"
                strokeWidth="2.5"
              />
              <polygon
                points="1080,145 1295,85 1265,195"
                fill="var(--p3-accent)"
                fillOpacity="0.35"
              />
              <polygon
                points="940,260 1165,210 1120,255 925,295"
                fill="var(--p3-magenta)"
                fillOpacity="0.55"
              />
            </g>

            {/* Upright Glowing Arcana Tarot Wireframe Cards (Social Links 71/96) */}
            <g transform="translate(1110, 420) rotate(-11)" opacity="0.34">
              <rect
                x="0"
                y="0"
                width="176"
                height="268"
                fill="var(--p3-bg-deep)"
                fillOpacity="0.55"
                stroke="var(--p3-ice)"
                strokeWidth="2.5"
              />
              <rect
                x="12"
                y="12"
                width="152"
                height="244"
                fill="none"
                stroke="var(--p3-crimson)"
                strokeWidth="1.5"
              />
              <polygon
                points="88,48 134,134 88,220 42,134"
                fill="none"
                stroke="var(--p3-accent)"
                strokeWidth="2"
              />
              <circle
                cx="88"
                cy="134"
                r="28"
                fill="none"
                stroke="var(--p3-gold)"
                strokeWidth="1.8"
              />
              <circle cx="88" cy="134" r="7" fill="var(--p3-crimson)" />
            </g>

            {/* Secondary Offset Prism Shard + Diagonal Slash Lines */}
            <g opacity="0.28">
              <line
                x1="340"
                y1="-40"
                x2="130"
                y2="940"
                stroke="var(--p3-accent)"
                strokeWidth="2"
              />
              <line
                x1="358"
                y1="-40"
                x2="148"
                y2="940"
                stroke="var(--p3-white)"
                strokeOpacity="0.5"
                strokeWidth="1"
              />
              <polygon
                points="210,640 420,585 375,755 180,790"
                fill="none"
                stroke="var(--p3-crimson)"
                strokeWidth="2"
              />
              <polygon
                points="1260,650 1450,595 1420,820 1210,855"
                fill="var(--p3-primary)"
                fillOpacity="0.45"
                stroke="var(--p3-accent)"
                strokeWidth="1.5"
              />
            </g>
          </svg>
        </motion.div>
      </motion.div>

      {/* Steep ~62° Diagonal Stark White Left Cutout Edge Strip (Pause 38/96 & Status 44/96) */}
      <div className="fixed inset-y-0 left-0 hidden w-20 overflow-hidden xl:block">
        <div
          className="absolute inset-y-0 left-0 w-20 bg-[var(--p3-white)]"
          style={{ clipPath: 'polygon(0 0, 100% 0, 62% 100%, 0 100%)' }}
        />
        <div
          className="absolute inset-y-0 left-0 w-[3px] bg-[var(--p3-crimson)]"
          style={{ transform: 'translateX(60px) rotate(2.4deg)' }}
        />
        <div key={edgeLabel} className="relative z-10 flex h-full items-center justify-start pl-1">
          <span
            className="select-none whitespace-nowrap font-display text-[6.5rem] font-black italic uppercase leading-none tracking-tighter text-[var(--p3-black)]"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg) translateX(6px)' }}
          >
            {edgeLabel}
          </span>
        </div>
      </div>

      {/* Subtle Floating Cyan Water Bubbles */}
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
              opacity: [0, 0.65, 0.35, 0],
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
            'radial-gradient(circle at center, transparent 48%, rgba(0, 8, 3, 0.62) 100%)',
        }}
      />

      {/* Diagonal Theme Transition Flash */}
      <AnimatePresence>
        {sweepKey > 0 && !prefersReducedMotion && (
          <motion.div
            key={sweepKey}
            initial={{ x: '-120%', opacity: 0.78 }}
            animate={{ x: '130%', opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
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
