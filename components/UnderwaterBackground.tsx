'use client';

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { P3_MOTION } from '@/lib/design-tokens';
import { SECTIONS, SectionId } from '@/lib/portfolio-data';

export default function UnderwaterBackground({
  activeSection,
}: {
  activeSection: SectionId;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isLowPowerOrMobile, setIsLowPowerOrMobile] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 24 });

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsLowPowerOrMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isLowPowerOrMobile) {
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
  }, [isLowPowerOrMobile, pointerX, pointerY, prefersReducedMotion]);

  // Procedural underwater canvas (light refraction, flowing bands, bubbles)
  useEffect(() => {
    if (prefersReducedMotion || isLowPowerOrMobile) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const bubbles = Array.from({ length: 18 }, (_, i) => ({
      x: ((i * 67 + 19) % 100) / 100,
      y: ((i * 43 + 11) % 100) / 100,
      r: 2.5 + (i % 5) * 2.2,
      speed: 0.015 + (i % 4) * 0.007,
      phase: i * 1.15,
    }));

    const caustics = Array.from({ length: 6 }, (_, i) => ({
      cx: 0.52 + (i % 3) * 0.16,
      cy: 0.12 + Math.floor(i / 3) * 0.18,
      rx: 95 + i * 24,
      ry: 32 + (i % 3) * 14,
      phase: i * 1.4,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(320, Math.floor(window.innerWidth));
      height = Math.max(320, Math.floor(window.innerHeight));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      // Feathered flowing underwater light ribbons
      for (let band = 0; band < 4; band++) {
        const centerY = height * (0.22 + band * 0.19);
        const half = height * 0.14;
        const amp = 15 + band * 4;
        const freq = 0.0032 + band * 0.0006;
        const speed = (band % 2 === 0 ? 1 : -1) * (0.5 + band * 0.15);

        const grad = ctx.createLinearGradient(0, centerY - half, 0, centerY + half);
        grad.addColorStop(0, 'rgba(0, 217, 255, 0)');
        grad.addColorStop(
          0.5,
          band % 2 === 0 ? 'rgba(0, 217, 255, 0.11)' : 'rgba(140, 234, 255, 0.08)'
        );
        grad.addColorStop(1, 'rgba(0, 217, 255, 0)');

        ctx.beginPath();
        for (let x = 0; x <= width; x += 32) {
          const yTop = centerY - half + Math.sin(x * freq + t * speed + band) * amp;
          if (x === 0) ctx.moveTo(x, yTop);
          else ctx.lineTo(x, yTop);
        }
        for (let x = width; x >= 0; x -= 32) {
          const yBot = centerY + half + Math.cos(x * freq * 0.7 - t * 0.4 + band) * amp;
          ctx.lineTo(x, yBot);
        }
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Procedural caustic refraction loops
      for (const c of caustics) {
        const pulse = 0.75 + 0.25 * Math.sin(t * 0.9 + c.phase);
        ctx.beginPath();
        ctx.ellipse(
          width * c.cx + Math.sin(t * 0.4 + c.phase) * 22,
          height * c.cy + Math.cos(t * 0.35 + c.phase) * 10,
          c.rx * pulse,
          c.ry * pulse,
          -0.2 + Math.sin(t * 0.3 + c.phase) * 0.06,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle = 'rgba(140, 234, 255, 0.16)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Drifting underwater bubbles
      for (const b of bubbles) {
        const yNorm = ((b.y - t * b.speed) % 1 + 1) % 1;
        const bx = b.x * width + Math.sin(t * 1.3 + b.phase) * 14;
        const by = yNorm * height;
        ctx.beginPath();
        ctx.arc(bx, by, b.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 217, 255, 0.09)';
        ctx.strokeStyle = 'rgba(140, 234, 255, 0.36)';
        ctx.lineWidth = 1.1;
        ctx.fill();
        ctx.stroke();
      }
    };

    const start = performance.now();
    const tick = (nowMs: number) => {
      if (!document.hidden) {
        drawFrame((nowMs - start) / 1000);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isLowPowerOrMobile, prefersReducedMotion]);

  const currentMeta = SECTIONS.find((s) => s.id === activeSection) ?? SECTIONS[0];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#020B24]"
    >
      {/* 1. Deep Navy -> Electric Blue Base Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 80% 12%, rgba(0, 217, 255, 0.28), transparent 46%), radial-gradient(circle at 22% 85%, rgba(0, 85, 255, 0.38), transparent 52%), linear-gradient(155deg, #020B24 0%, #061C54 46%, #0055FF 100%)',
        }}
      />

      {/* 2. Soft Blurred Ambient Shapes */}
      <motion.div
        style={prefersReducedMotion || isLowPowerOrMobile ? undefined : { x: smoothX, y: smoothY }}
        className="absolute inset-0"
      >
        <div className="absolute right-[8%] top-[-8%] h-[28rem] w-[28rem] rounded-full bg-[#00D9FF]/15 blur-3xl" />
        <div className="absolute bottom-[-12%] left-[20%] h-[26rem] w-[26rem] rounded-full bg-[#008CFF]/20 blur-3xl" />
      </motion.div>

      {/* 3. Diagonal Blue & Cyan Overlays */}
      <div
        className="absolute -left-[6%] top-[-15%] h-[135%] w-[24%] rotate-[18deg] opacity-15"
        style={{ background: 'linear-gradient(180deg, #00D9FF, transparent 74%)' }}
      />
      <div
        className="absolute right-[12%] top-[-18%] h-[140%] w-[20%] rotate-[18deg] opacity-20"
        style={{ background: 'linear-gradient(180deg, #008CFF, transparent 78%)' }}
      />
      <div
        className="absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(140, 234, 255, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(140, 234, 255, 0.45) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      {/* 4. Procedural Underwater Canvas (auto-disabled on mobile / reduced-motion) */}
      {!prefersReducedMotion && !isLowPowerOrMobile && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      )}

      {/* 5. Top-Right Luminous Caustic Surface Reflections */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -5, 0], x: [0, 6, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[-4%] top-[-2%] h-48 w-[64%] opacity-80 sm:h-64 lg:w-[54%]"
      >
        <svg viewBox="0 0 800 300" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="p3-caustic-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.06" />
              <stop offset="55%" stopColor="#8CEAFF" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.82" />
            </linearGradient>
          </defs>
          <path
            d="M140,0 L800,0 L800,188 C732,164 686,184 630,148 C570,110 524,144 460,112 C398,82 346,100 286,58 C236,24 190,26 140,0 Z"
            fill="url(#p3-caustic-top)"
          />
          <polygon points="340,24 475,16 430,42 310,46" fill="#FFFFFF" fillOpacity="0.4" />
          <polygon points="510,56 670,38 620,74 485,82" fill="#FFFFFF" fillOpacity="0.5" />
          <polygon points="625,100 775,82 735,114 598,124" fill="#00D9FF" fillOpacity="0.62" />
        </svg>
      </motion.div>

      {/* 6. Far-Left Angled White Graphic Cutout with Live Section Word */}
      <motion.div
        initial={prefersReducedMotion ? false : { x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: P3_MOTION.entranceDuration, ease: P3_MOTION.easing }}
        className="fixed inset-y-0 left-0 hidden w-24 overflow-hidden lg:block xl:w-28"
      >
        <div
          className="absolute inset-0 bg-[#FFFFFF]"
          style={{ clipPath: 'polygon(0 0, 100% 0, 62% 100%, 0 100%)' }}
        />
        <div
          className="absolute inset-y-0 right-4 w-[3px] bg-[#FF304F]"
          style={{ transform: 'rotate(2.2deg)' }}
        />
        <div className="relative z-10 flex h-full flex-col justify-between py-6 pl-1.5">
          <span
            className="select-none font-condensed text-[4.75rem] font-black italic leading-none tracking-tighter text-[#050505]/30"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            {currentMeta.index}
          </span>
          <span
            key={currentMeta.edgeWord}
            className="select-none font-condensed text-[5.25rem] font-black italic uppercase leading-none tracking-tighter text-[#050505]"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            {currentMeta.edgeWord}
          </span>
        </div>
      </motion.div>

      {/* 7. Subtle Inline SVG Noise Texture */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.035]">
        <filter id="p3-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#p3-grain)" />
      </svg>
    </div>
  );
}
