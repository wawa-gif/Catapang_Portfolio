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
  { id: 1, left: '16%', size: 10, duration: 15, delay: 0 },
  { id: 2, left: '30%', size: 16, duration: 19, delay: 2.4 },
  { id: 3, left: '48%', size: 8, duration: 14, delay: 4.8 },
  { id: 4, left: '65%', size: 14, duration: 21, delay: 1.4 },
  { id: 5, left: '78%', size: 20, duration: 23, delay: 3.8 },
  { id: 6, left: '89%', size: 11, duration: 16, delay: 0.7 },
];

const EDGE_LABELS: Record<string, string> = {
  home: 'MAIN',
  projects: 'WORKS',
  about: 'STATUS',
  experience: 'LINKS',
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
  projects: { x: '-3%', y: '-2%', scale: 1.07, rotate: -1.4 },
  about: { x: '2%', y: '-4%', scale: 1.12, rotate: 1.1 },
  experience: { x: '-2%', y: '2%', scale: 1.05, rotate: -0.8 },
  contact: { x: '1%', y: '1%', scale: 1.01, rotate: 0 },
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
      {/* Plane 1: Electric Royal-Blue Graphic Base + Sunlit Window Shafts */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle at 82% 8%, color-mix(in srgb, var(--p3-accent) 42%, transparent), transparent 46%), radial-gradient(circle at 38% 45%, color-mix(in srgb, var(--p3-bg-mid) 88%, transparent), transparent 65%), linear-gradient(155deg, var(--p3-bg-mid) 0%, var(--p3-bg) 48%, var(--p3-bg-deep) 100%)',
        }}
      />

      {/* Diagonal Classroom / Sunlit Shafts */}
      <div
        className="absolute -left-[6%] top-[-15%] h-[135%] w-[24%] rotate-[18deg] opacity-15"
        style={{
          background:
            'linear-gradient(180deg, var(--p3-accent), transparent 72%)',
        }}
      />
      <div
        className="absolute left-[22%] top-[-15%] h-[135%] w-[16%] rotate-[18deg] opacity-10"
        style={{
          background:
            'linear-gradient(180deg, var(--p3-white), transparent 65%)',
        }}
      />
      <div
        className="absolute right-[14%] top-[-18%] h-[140%] w-[22%] rotate-[18deg] opacity-18"
        style={{
          background:
            'linear-gradient(180deg, var(--p3-accent), transparent 76%)',
        }}
      />

      {/* Subtle architectural perspective lines */}
      <div
        className="absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--p3-border) 1px, transparent 1px), linear-gradient(to bottom, var(--p3-border) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      {/* Top-Right Shimmering Cyan Water Surface Caustics (Screenshot 1 motif) */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -6, 0], x: [0, 8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[-4%] top-[-2%] h-56 w-[62%] opacity-85 sm:h-72 lg:w-[54%]"
      >
        <svg viewBox="0 0 800 300" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="p3-water-glow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--p3-accent)" stopOpacity="0.1" />
              <stop offset="55%" stopColor="var(--p3-accent)" stopOpacity="0.72" />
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

      {/* Plane 2: Dynamic SVG Pop-Art Silhouettes (Zero AI Art) */}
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
          {/* Title-Screen Style Background Cyan Silhouettes with Crimson Armband Pops (Right/Center-Right) */}
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 h-full w-full opacity-45 sm:opacity-60"
          >
            {/* Distant Classroom / Horizon Desk Geometry */}
            <g stroke="var(--p3-accent)" strokeOpacity="0.24" strokeWidth="2" fill="none">
              <polygon points="480,520 740,460 880,530 620,600" />
              <polygon points="820,560 1180,490 1320,585 960,665" />
              <line x1="620" y1="600" x2="620" y2="790" />
              <line x1="880" y1="530" x2="880" y2="710" />
              <line x1="960" y1="665" x2="960" y2="860" />
            </g>

            {/* Background Silhouette 1 (Distant Standing Figure) */}
            <g transform="translate(880, 290)" opacity="0.58">
              <circle cx="38" cy="28" r="18" fill="var(--p3-accent)" />
              <path
                d="M16,52 C26,46 52,46 62,54 L76,120 L64,124 L58,185 L44,185 L42,130 L34,130 L30,185 L16,185 L14,120 Z"
                fill="var(--p3-accent)"
              />
              {/* Crimson Armband */}
              <polygon points="56,66 72,62 74,77 58,80" fill="var(--p3-crimson)" />
            </g>

            {/* Primary Standing Protagonist Silhouette (Leaning forward with Crimson SEES-style Armband) */}
            <g transform="translate(1035, 315)">
              {/* Head & Swept Hair */}
              <path
                d="M52,18 C68,6 92,10 100,26 C106,38 98,54 88,60 C72,64 56,56 50,42 C42,40 42,26 52,18 Z"
                fill="var(--p3-accent)"
              />
              <polygon points="48,24 32,32 50,36" fill="var(--p3-accent)" />
              {/* Leaning Torso & Jacket */}
              <path
                d="M54,60 L96,64 L132,124 L112,216 L58,214 L38,148 Z"
                fill="var(--p3-accent)"
              />
              {/* Trailing Coat Tail */}
              <polygon points="44,162 12,248 56,226" fill="var(--p3-accent)" fillOpacity="0.85" />
              {/* Legs */}
              <polygon points="62,212 86,214 68,365 44,362" fill="var(--p3-accent)" />
              <polygon points="90,214 114,214 128,365 104,365" fill="var(--p3-accent)" />
              {/* Iconic Crimson Armband */}
              <polygon points="94,88 119,98 114,120 88,110" fill="var(--p3-crimson)" />
            </g>

            {/* Secondary Foreground-Right Silhouette */}
            <g transform="translate(1255, 355)" opacity="0.72">
              <circle cx="34" cy="24" r="17" fill="var(--p3-accent)" />
              <path
                d="M14,48 C28,42 46,44 58,52 L70,136 L58,236 L14,236 L4,132 Z"
                fill="var(--p3-accent)"
              />
              <polygon points="10,72 28,68 30,84 12,88" fill="var(--p3-crimson)" />
            </g>
          </svg>

          {/* Left/Mid Stark 3-Tone Pop-Art Graphic Plunge Silhouette (Screenshot 1 motif) */}
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-y-0 left-0 w-[460px] opacity-95 sm:w-[540px]"
          >
            <svg viewBox="0 0 540 900" preserveAspectRatio="xMinYMid slice" className="h-full w-full">
              {/* Sweeping Diagonal Coat / Body Cutout */}
              <path
                d="M170,-10 L315,-10 L195,290 L245,425 L165,575 L70,565 L125,365 Z"
                fill="var(--p3-white)"
                stroke="var(--p3-black)"
                strokeWidth="5"
              />
              {/* Flowing Cyan Ribbon / Shadow Accent */}
              <path
                d="M278,-10 L306,-10 L205,245 L178,235 Z"
                fill="var(--p3-accent)"
              />
              {/* Stark Black Ink Ribbons */}
              <path
                d="M150,82 C132,145 162,195 144,265 C158,215 186,162 178,96 Z"
                fill="var(--p3-black)"
              />
              <path
                d="M186,96 C174,158 202,212 184,274 C198,225 224,172 212,110 Z"
                fill="var(--p3-black)"
              />
              {/* Angled Stylized Head & Flowing Blue Hair */}
              <g transform="translate(36, 470) rotate(-18)">
                {/* Vibrant Cyan Hair Mass */}
                <path
                  d="M20,115 C-10,165 -15,240 24,295 L64,255 L82,292 L120,238 L156,264 L165,175 L120,90 Z"
                  fill="var(--p3-accent)"
                  stroke="var(--p3-black)"
                  strokeWidth="4"
                />
                {/* Deep Cobalt Hair Shadow */}
                <path
                  d="M18,170 L64,242 L42,272 L6,230 Z"
                  fill="var(--p3-bg)"
                />
                {/* Stark White Profile Face */}
                <path
                  d="M58,88 L154,102 L166,188 C142,226 102,238 68,215 C52,182 48,132 58,88 Z"
                  fill="var(--p3-white)"
                  stroke="var(--p3-black)"
                  strokeWidth="4.5"
                />
                {/* Crisp P3 Eye & Rim Accent */}
                <ellipse cx="102" cy="176" rx="14" ry="8" fill="var(--p3-black)" />
                <ellipse cx="103" cy="176" rx="6" ry="5" fill="var(--p3-accent)" />
                {/* Sleek White Headphones */}
                <ellipse
                  cx="178"
                  cy="148"
                  rx="22"
                  ry="32"
                  fill="var(--p3-white)"
                  stroke="var(--p3-black)"
                  strokeWidth="4"
                />
                <ellipse
                  cx="178"
                  cy="148"
                  rx="10"
                  ry="16"
                  fill="var(--p3-bg-deep)"
                />
              </g>
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Far-Left Stark White Graphic Edge Bar with Massive Cropped Black Text */}
      <div className="fixed inset-y-0 left-0 hidden w-12 overflow-hidden border-r-[3px] border-[var(--p3-black)] bg-[var(--p3-white)] xl:block">
        <div
          key={edgeLabel}
          className="flex h-full items-center justify-center"
        >
          <span
            className="select-none whitespace-nowrap font-display text-[8.5rem] font-black italic uppercase leading-none tracking-tighter text-[var(--p3-black)]"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg) translateX(18px)' }}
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
            className="absolute -bottom-10 rounded-full border border-[var(--p3-accent)]/50 bg-[var(--p3-accent)]/15"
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

      {/* Dark Hour scanline & atmospheric vignette overlay */}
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

      {/* Diagonal theme transition flash */}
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
              background:
                'linear-gradient(90deg, transparent, var(--p3-white), transparent)',
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
