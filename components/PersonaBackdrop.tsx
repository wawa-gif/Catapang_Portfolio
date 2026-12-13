'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { EraId } from '@/lib/portfolio-data';
import PersonaSilhouettes from './PersonaSilhouettes';

const P3_BUBBLES = [
  { id: 1, left: '14%', size: 10, duration: 14, delay: 0 },
  { id: 2, left: '31%', size: 16, duration: 18, delay: 2 },
  { id: 3, left: '54%', size: 9, duration: 15, delay: 4 },
  { id: 4, left: '72%', size: 14, duration: 20, delay: 1.2 },
  { id: 5, left: '86%', size: 18, duration: 22, delay: 3.1 },
];

export default function PersonaBackdrop({ activeEra }: { activeEra: EraId }) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const pathY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);
  const pathScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0d0a1a]"
    >
      {/* ERA I: PERSONA 1 (1996) — Obsidian-Violet Cyber-Occult Grid & CRT */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          activeEra === 'p1' ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 22% 20%, rgba(56, 242, 200, 0.16), transparent 46%), radial-gradient(circle at 80% 78%, rgba(126, 87, 255, 0.22), transparent 50%), linear-gradient(160deg, #0d0a1a 0%, #15102b 55%, #080612 100%)',
        }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(56, 242, 200, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 242, 200, 0.22) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="p1-crt absolute inset-0" />
      </div>

      {/* ERA II: PERSONA 2 (1999) — Burgundy Noir, Crimson & Metallic Gold */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          activeEra === 'p2' ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 76% 24%, rgba(196, 30, 58, 0.34), transparent 48%), radial-gradient(circle at 18% 82%, rgba(230, 184, 76, 0.18), transparent 46%), linear-gradient(155deg, #1a0710 0%, #1d102c 55%, #0c0614 100%)',
        }}
      >
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'radial-gradient(rgba(230, 184, 76, 0.35) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />
        <div className="absolute -left-24 top-1/4 h-px w-[130%] -rotate-6 bg-gradient-to-r from-transparent via-[#e6b84c]/40 to-transparent" />
        <div className="absolute -left-24 top-2/3 h-px w-[130%] rotate-3 bg-gradient-to-r from-transparent via-[#c41e3a]/50 to-transparent" />
      </div>

      {/* ERA III: PERSONA 3 RELOAD — Electric Royal Cobalt & Cyan Water Caustics */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          activeEra === 'p3' ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 82% 10%, rgba(44, 238, 255, 0.36), transparent 45%), radial-gradient(circle at 20% 80%, rgba(12, 62, 242, 0.6), transparent 55%), linear-gradient(170deg, #0c3ef2 0%, #0726b8 54%, #03126e 100%)',
        }}
      >
        {/* Top-Right Shimmering Water Surface Ripples */}
        <svg
          viewBox="0 0 800 300"
          preserveAspectRatio="none"
          className="absolute right-0 top-0 h-56 w-[65%] opacity-70 sm:h-72"
        >
          <path
            d="M140,0 L800,0 L800,190 C735,165 695,186 640,152 C578,114 532,148 470,118 C405,86 355,104 295,62 C245,28 205,34 140,0 Z"
            fill="rgba(138, 248, 255, 0.25)"
          />
          <polygon points="360,26 510,16 460,44 330,48" fill="rgba(255,255,255,0.45)" />
          <polygon points="525,62 695,42 645,78 495,86" fill="rgba(44,238,255,0.52)" />
        </svg>

        {!prefersReducedMotion &&
          activeEra === 'p3' &&
          P3_BUBBLES.map((b) => (
            <motion.span
              key={b.id}
              className="absolute -bottom-10 rounded-full border border-[#8af8ff]/55 bg-[#2ceeff]/15"
              style={{ left: b.left, width: b.size, height: b.size }}
              animate={{ y: [0, -900], opacity: [0, 0.65, 0] }}
              transition={{
                duration: b.duration,
                delay: b.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}
      </div>

      {/* ERA IV: PERSONA 4 GOLDEN — Midnight Channel Yellow, Diagonal Stripes & TV Scanlines */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          activeEra === 'p4' ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 75% 22%, #fff066, transparent 48%), linear-gradient(155deg, #ffe600 0%, #f2c900 58%, #dfa800 100%)',
        }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, rgba(10, 10, 12, 0.22) 0px, rgba(10, 10, 12, 0.22) 1px, transparent 1px, transparent 5px)',
          }}
        />
        <div className="p4-tv-stripes absolute -right-12 top-16 h-12 w-72 -rotate-12 border-y-4 border-[#0a0a0c]" />
        <div className="p4-cmyk-bar absolute bottom-10 left-0 h-3 w-72 border-y-2 border-[#0a0a0c]" />
      </div>

      {/* ERA V: PERSONA 5 ROYAL — Phantom Thieves Crimson Red, Black Starburst & Halftone */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          activeEra === 'p5' ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 25% 28%, #ff1e38, transparent 48%), linear-gradient(155deg, #d90416 0%, #b30010 56%, #750009 100%)',
        }}
      >
        <div className="p5-halftone absolute inset-0" />
        {/* Sharp Diagonal Black Phantom Thieves Starburst Rays */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-90"
        >
          <polygon points="1080,-20 1460,-20 1460,420 960,160" fill="#08080a" />
          <polygon points="-40,560 440,920 -40,920" fill="#08080a" />
          <polygon points="880,920 1460,640 1460,920" fill="#08080a" />
          <polygon points="740,-20 795,-20 620,920 575,920" fill="#08080a" fillOpacity="0.28" />
        </svg>
      </div>

      {/* Subtle Scroll-Driven Perspective Path Depth Layer */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: pathY, scale: pathScale }}
        className="absolute inset-0 opacity-25 will-change-transform"
      >
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <g
            fill="none"
            stroke={activeEra === 'p4' ? 'rgba(10, 10, 12, 0.25)' : 'rgba(255, 255, 255, 0.22)'}
            strokeWidth="1.5"
          >
            <line x1="720" y1="360" x2="80" y2="920" />
            <line x1="720" y1="360" x2="420" y2="920" />
            <line x1="720" y1="360" x2="1020" y2="920" />
            <line x1="720" y1="360" x2="1360" y2="920" />
            <line x1="260" y1="740" x2="1180" y2="740" strokeOpacity="0.45" />
            <line x1="120" y1="840" x2="1320" y2="840" strokeOpacity="0.55" />
            <circle cx="720" cy="360" r="190" strokeDasharray="6 8" strokeOpacity="0.35" />
          </g>
        </svg>
      </motion.div>

      {/* 5-Era Main Character Graphic Silhouettes */}
      <PersonaSilhouettes activeEra={activeEra} />
    </div>
  );
}
