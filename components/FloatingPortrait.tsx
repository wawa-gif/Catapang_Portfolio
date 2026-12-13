'use client';

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { useEffect } from 'react';
import { P3_MOTION } from '@/lib/design-tokens';

interface FloatingPortraitProps {
  imageSrc?: string;
  alt?: string;
  compact?: boolean;
  className?: string;
}

/**
 * Reusable Persona-inspired floating portrait frame.
 * Renders a user-supplied portrait when `imageSrc` is provided,
 * or an original geometric prism emblem silhouette by default.
 */
export default function FloatingPortrait({
  imageSrc,
  alt = 'Nathan Catapang visual emblem',
  compact = false,
  className = '',
}: FloatingPortraitProps) {
  const prefersReducedMotion = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const smoothX = useSpring(px, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(py, { stiffness: 90, damping: 20 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      px.set((e.clientX / window.innerWidth - 0.5) * 14);
      py.set((e.clientY / window.innerHeight - 0.5) * 10);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReducedMotion, px, py]);

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: P3_MOTION.entranceDuration, delay: 0.14, ease: P3_MOTION.easing }}
      style={prefersReducedMotion ? undefined : { x: smoothX, y: smoothY }}
      className={`relative select-none ${compact ? 'w-52 sm:w-60' : 'w-full max-w-[340px]'} ${className}`}
    >
      {/* Offset Red & Cyan Graphic Backing Shards */}
      <div
        aria-hidden="true"
        className="p3-card-cut absolute -inset-2 translate-x-2.5 translate-y-2.5 bg-[#FF304F]/85"
      />
      <div
        aria-hidden="true"
        className="p3-card-cut absolute -inset-1 -translate-x-1.5 -translate-y-1.5 border-2 border-[#00D9FF]/80"
      />

      {/* Main Masked Portrait / Original Abstract Silhouette Container */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -9, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="p3-card-cut relative overflow-hidden border-2 border-[#8CEAFF] bg-gradient-to-br from-[#061C54] via-[#020B24] to-[#0055FF]/70 shadow-[0_0_32px_rgba(0,217,255,0.28)]"
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={alt}
            loading="lazy"
            className="h-auto w-full object-cover object-top"
            style={{
              filter: 'contrast(1.06) drop-shadow(0 0 18px rgba(0, 217, 255, 0.45))',
            }}
          />
        ) : (
          <div className={`relative flex items-center justify-center ${compact ? 'h-56' : 'h-80 sm:h-96'}`}>
            {/* Blue Rim Glow */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(0,217,255,0.34),transparent_65%)]"
            />

            {/* Original Stylized Abstract Silhouette & Prism Emblem */}
            <svg
              viewBox="0 0 260 320"
              className="relative z-10 h-full w-full p-5"
              role="img"
              aria-label={alt}
            >
              <defs>
                <linearGradient id="p3-emblem-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="55%" stopColor="#8CEAFF" />
                  <stop offset="100%" stopColor="#0055FF" />
                </linearGradient>
              </defs>

              {/* Outer Geometric Diamond & Orbit */}
              <polygon
                points="130,18 238,160 130,302 22,160"
                fill="none"
                stroke="#00D9FF"
                strokeOpacity="0.55"
                strokeWidth="2"
              />
              <circle
                cx="130"
                cy="160"
                r="82"
                fill="none"
                stroke="#8CEAFF"
                strokeOpacity="0.3"
                strokeDasharray="6 6"
                strokeWidth="1.5"
              />

              {/* Diagonal Crimson Slash */}
              <polygon
                points="32,226 226,84 236,104 42,246"
                fill="#FF304F"
                fillOpacity="0.9"
              />

              {/* Original Abstract Developer Silhouette */}
              <g>
                <polygon
                  points="130,58 164,84 156,126 104,126 96,84"
                  fill="url(#p3-emblem-grad)"
                  stroke="#050505"
                  strokeWidth="3"
                />
                <path
                  d="M66,258 L84,152 L130,136 L176,152 L194,258 Z"
                  fill="url(#p3-emblem-grad)"
                  stroke="#050505"
                  strokeWidth="3.5"
                />
                {/* Sharp Geometric Collar & Core Crest */}
                <polygon
                  points="108,144 130,192 152,144 130,158"
                  fill="#020B24"
                  stroke="#00D9FF"
                  strokeWidth="2"
                />
                <polygon points="130,178 140,196 130,214 120,196" fill="#FF304F" />
              </g>

              {/* Monogram Stamp */}
              <text
                x="130"
                y="290"
                textAnchor="middle"
                fill="#FFFFFF"
                className="font-mono text-[13px] font-bold tracking-[0.28em]"
              >
                N.C. // PH
              </text>
            </svg>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
