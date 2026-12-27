'use client';

import { EraId, PERSONA_ERAS } from '@/lib/portfolio-data';
import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';

const ERA_Z: Record<EraId, number> = {
  p1: 0,
  p2: 120,
  p3: 240,
  p4: 360,
  p5: 480,
};

const pathX = (z: number) =>
  Math.sin(z * 0.0135) * 28 + Math.sin(z * 0.023 + 0.7) * 13;
const pathDX = (z: number) =>
  Math.cos(z * 0.0135) * (28 * 0.0135) + Math.cos(z * 0.023 + 0.7) * (13 * 0.023);
const pathDDX = (z: number) =>
  -Math.sin(z * 0.0135) * (28 * 0.0135 * 0.0135) -
  Math.sin(z * 0.023 + 0.7) * (13 * 0.023 * 0.023);
const pathY = (z: number) => Math.sin(z * 0.011 + 0.4) * 12;
const pathDY = (z: number) => Math.cos(z * 0.011 + 0.4) * (12 * 0.011);

const MILESTONE_CROSSWALKS = PERSONA_ERAS.map((era, idx) => ({
  z: idx * 120 + 24,
  isScramble: era.id === 'p5',
}));

interface RGB {
  r: number;
  g: number;
  b: number;
}

interface WorldPalette {
  skyZenith: RGB;
  skyMid: RGB;
  haze: RGB;
  roadNear: RGB;
  roadFar: RGB;
  sidewalk: RGB;
  facadeLight: RGB;
  facadeShadow: RGB;
  glassTint: RGB;
  windowWarm: RGB;
  windowCool: RGB;
  accent: RGB;
  lampGlow: RGB;
  particle: RGB;
}

interface CityBlock {
  z: number;
  side: -1 | 1;
  setback: number;
  width: number;
  depth: number;
  height: number;
  cityFloat: number;
  winCols: number;
  winRows: number;
  litMask: number;
  coolMask: number;
  hasLandmarkProp: boolean;
  hasOverheadSpan: boolean;
  signColorIdx: number;
}

function hexToRgb(hex: string): RGB {
  const clean = hex.replace('#', '');
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function lerpRgb(a: RGB, b: RGB, t: number): RGB {
  return {
    r: Math.round(a.r + (b.r - a.r) * t),
    g: Math.round(a.g + (b.g - a.g) * t),
    b: Math.round(a.b + (b.b - a.b) * t),
  };
}

function rgba(c: RGB, alpha: number): string {
  return `rgba(${c.r}, ${c.g}, ${c.b}, ${alpha.toFixed(3)})`;
}

function rgbStr(c: RGB): string {
  return `rgb(${c.r}, ${c.g}, ${c.b})`;
}

// 5 Iconic Persona Cities — Realistic Atmospheric Daylight
const LIGHT_PALETTES: WorldPalette[] = [
  // P1 Mikage-cho — Crisp morning Tokyo suburb concrete & soft coastal haze
  {
    skyZenith: hexToRgb('#5f87b8'),
    skyMid: hexToRgb('#9fc0df'),
    haze: hexToRgb('#dce6f0'),
    roadNear: hexToRgb('#353d47'),
    roadFar: hexToRgb('#64707d'),
    sidewalk: hexToRgb('#aeb8c2'),
    facadeLight: hexToRgb('#c8cfd6'),
    facadeShadow: hexToRgb('#7e8b99'),
    glassTint: hexToRgb('#5c829f'),
    windowWarm: hexToRgb('#f6e5c3'),
    windowCool: hexToRgb('#b6d6ea'),
    accent: hexToRgb('#0d9488'),
    lampGlow: hexToRgb('#fff3cf'),
    particle: hexToRgb('#ffffff'),
  },
  // P2 Sumaru City — Golden late-afternoon limestone avenues & warm metropolitan haze
  {
    skyZenith: hexToRgb('#6f7fa1'),
    skyMid: hexToRgb('#d2b494'),
    haze: hexToRgb('#f2dcc0'),
    roadNear: hexToRgb('#3a3330'),
    roadFar: hexToRgb('#6f625c'),
    sidewalk: hexToRgb('#cbbba6'),
    facadeLight: hexToRgb('#dcccb6'),
    facadeShadow: hexToRgb('#8e7a66'),
    glassTint: hexToRgb('#6d7682'),
    windowWarm: hexToRgb('#ffdba3'),
    windowCool: hexToRgb('#cfdce8'),
    accent: hexToRgb('#9f1239'),
    lampGlow: hexToRgb('#ffe2ad'),
    particle: hexToRgb('#fff1d6'),
  },
  // P3 Tatsumi Port Island — Clear high-altitude waterfront daylight & reflective curtain glass
  {
    skyZenith: hexToRgb('#1e4f9b'),
    skyMid: hexToRgb('#5b94d6'),
    haze: hexToRgb('#cde2f5'),
    roadNear: hexToRgb('#2a3442'),
    roadFar: hexToRgb('#566c85'),
    sidewalk: hexToRgb('#9ab0c7'),
    facadeLight: hexToRgb('#bcd0e2'),
    facadeShadow: hexToRgb('#4f6a8a'),
    glassTint: hexToRgb('#2f6aa3'),
    windowWarm: hexToRgb('#fff0d1'),
    windowCool: hexToRgb('#a6e4ff'),
    accent: hexToRgb('#0ea5e9'),
    lampGlow: hexToRgb('#e2f6ff'),
    particle: hexToRgb('#eaf7ff'),
  },
  // P4 Inaba Shopping District — Soft warm-yellow rural afternoon & hazy distant hills
  {
    skyZenith: hexToRgb('#8da868'),
    skyMid: hexToRgb('#e3c96e'),
    haze: hexToRgb('#f6e7ae'),
    roadNear: hexToRgb('#3e3e3d'),
    roadFar: hexToRgb('#78725a'),
    sidewalk: hexToRgb('#c8bfa3'),
    facadeLight: hexToRgb('#e6dcc4'),
    facadeShadow: hexToRgb('#96886c'),
    glassTint: hexToRgb('#687872'),
    windowWarm: hexToRgb('#ffebb3'),
    windowCool: hexToRgb('#d4e4e0'),
    accent: hexToRgb('#ca8a04'),
    lampGlow: hexToRgb('#fff0be'),
    particle: hexToRgb('#fff6d6'),
  },
  // P5 Shibuya Day — Realistic overcast-crisp editorial Tokyo concrete & bold retail signage
  {
    skyZenith: hexToRgb('#7c8794'),
    skyMid: hexToRgb('#b8c1cb'),
    haze: hexToRgb('#e4e6e8'),
    roadNear: hexToRgb('#2b2d30'),
    roadFar: hexToRgb('#5b6066'),
    sidewalk: hexToRgb('#b7b8ba'),
    facadeLight: hexToRgb('#cfd2d6'),
    facadeShadow: hexToRgb('#6d737a'),
    glassTint: hexToRgb('#495c6e'),
    windowWarm: hexToRgb('#f7e5c6'),
    windowCool: hexToRgb('#d4e4f0'),
    accent: hexToRgb('#c81e28'),
    lampGlow: hexToRgb('#fff4dd'),
    particle: hexToRgb('#ffffff'),
  },
];

// 5 Iconic Persona Cities — Realistic Nocturnal / Atmospheric Dark Mode
const DARK_PALETTES: WorldPalette[] = [
  // P1 Alternate Mikage-cho — Deep twilight night & cool sodium/mercury streetlamps
  {
    skyZenith: hexToRgb('#060914'),
    skyMid: hexToRgb('#101930'),
    haze: hexToRgb('#1d2d4a'),
    roadNear: hexToRgb('#0c1018'),
    roadFar: hexToRgb('#192336'),
    sidewalk: hexToRgb('#1e2636'),
    facadeLight: hexToRgb('#232d40'),
    facadeShadow: hexToRgb('#101622'),
    glassTint: hexToRgb('#16263b'),
    windowWarm: hexToRgb('#f7cf92'),
    windowCool: hexToRgb('#7cebd5'),
    accent: hexToRgb('#38f2c8'),
    lampGlow: hexToRgb('#bfece4'),
    particle: hexToRgb('#b5f2e6'),
  },
  // P2 Velvet Sumaru Night — Warm noir midnight, amber lamps & muted crimson glow
  {
    skyZenith: hexToRgb('#0d0611'),
    skyMid: hexToRgb('#221024'),
    haze: hexToRgb('#381a30'),
    roadNear: hexToRgb('#120a12'),
    roadFar: hexToRgb('#291625'),
    sidewalk: hexToRgb('#291b26'),
    facadeLight: hexToRgb('#2e1c29'),
    facadeShadow: hexToRgb('#170d16'),
    glassTint: hexToRgb('#211528'),
    windowWarm: hexToRgb('#ffca7a'),
    windowCool: hexToRgb('#e39ab0'),
    accent: hexToRgb('#e6b84c'),
    lampGlow: hexToRgb('#ffd896'),
    particle: hexToRgb('#ffe0a8'),
  },
  // P3 Tatsumi Port Island (Dark Hour 00:00) — Moody moonlight green-slate fog & emerald tint
  {
    skyZenith: hexToRgb('#030a09'),
    skyMid: hexToRgb('#071d18'),
    haze: hexToRgb('#0e3229'),
    roadNear: hexToRgb('#060f0d'),
    roadFar: hexToRgb('#0d241e'),
    sidewalk: hexToRgb('#102822'),
    facadeLight: hexToRgb('#132d26'),
    facadeShadow: hexToRgb('#081612'),
    glassTint: hexToRgb('#0d2824'),
    windowWarm: hexToRgb('#84f0c8'),
    windowCool: hexToRgb('#59d8f0'),
    accent: hexToRgb('#18f2a2'),
    lampGlow: hexToRgb('#9bf5d7'),
    particle: hexToRgb('#9dfae0'),
  },
  // P4 Midnight TV Inaba — Misty rainy night street & warm amber/yellow shopfronts
  {
    skyZenith: hexToRgb('#070a12'),
    skyMid: hexToRgb('#121a2a'),
    haze: hexToRgb('#242f42'),
    roadNear: hexToRgb('#0a0d14'),
    roadFar: hexToRgb('#1c2433'),
    sidewalk: hexToRgb('#1c222e'),
    facadeLight: hexToRgb('#212836'),
    facadeShadow: hexToRgb('#10141c'),
    glassTint: hexToRgb('#16202e'),
    windowWarm: hexToRgb('#ffe07d'),
    windowCool: hexToRgb('#a6bdd8'),
    accent: hexToRgb('#ffe600'),
    lampGlow: hexToRgb('#ffeb9c'),
    particle: hexToRgb('#ffeaa8'),
  },
  // P5 Shibuya Night — Rain-slicked metropolitan Tokyo night & moody crimson-sky haze
  {
    skyZenith: hexToRgb('#14060b'),
    skyMid: hexToRgb('#330b14'),
    haze: hexToRgb('#541620'),
    roadNear: hexToRgb('#0d0b10'),
    roadFar: hexToRgb('#2c1218'),
    sidewalk: hexToRgb('#21171c'),
    facadeLight: hexToRgb('#241c24'),
    facadeShadow: hexToRgb('#100c11'),
    glassTint: hexToRgb('#1c1c29'),
    windowWarm: hexToRgb('#ffbe99'),
    windowCool: hexToRgb('#e2ecff'),
    accent: hexToRgb('#e62e3c'),
    lampGlow: hexToRgb('#ffd6d9'),
    particle: hexToRgb('#ffe6e8'),
  },
];

function lerpPalette(a: WorldPalette, b: WorldPalette, t: number): WorldPalette {
  return {
    skyZenith: lerpRgb(a.skyZenith, b.skyZenith, t),
    skyMid: lerpRgb(a.skyMid, b.skyMid, t),
    haze: lerpRgb(a.haze, b.haze, t),
    roadNear: lerpRgb(a.roadNear, b.roadNear, t),
    roadFar: lerpRgb(a.roadFar, b.roadFar, t),
    sidewalk: lerpRgb(a.sidewalk, b.sidewalk, t),
    facadeLight: lerpRgb(a.facadeLight, b.facadeLight, t),
    facadeShadow: lerpRgb(a.facadeShadow, b.facadeShadow, t),
    glassTint: lerpRgb(a.glassTint, b.glassTint, t),
    windowWarm: lerpRgb(a.windowWarm, b.windowWarm, t),
    windowCool: lerpRgb(a.windowCool, b.windowCool, t),
    accent: lerpRgb(a.accent, b.accent, t),
    lampGlow: lerpRgb(a.lampGlow, b.lampGlow, t),
    particle: lerpRgb(a.particle, b.particle, t),
  };
}

function samplePalette(eraFloat: number, darkBlend: number): WorldPalette {
  const clamped = Math.max(0, Math.min(LIGHT_PALETTES.length - 1, eraFloat));
  const idx = Math.floor(clamped);
  const nextIdx = Math.min(LIGHT_PALETTES.length - 1, idx + 1);
  const t = clamped - idx;
  const lightMix = lerpPalette(LIGHT_PALETTES[idx], LIGHT_PALETTES[nextIdx], t);
  const darkMix = lerpPalette(DARK_PALETTES[idx], DARK_PALETTES[nextIdx], t);
  return lerpPalette(lightMix, darkMix, darkBlend);
}

interface ProjectedPt {
  x: number;
  y: number;
  scale: number;
  dz: number;
}

function fillQuad(
  ctx: CanvasRenderingContext2D,
  p1: ProjectedPt,
  p2: ProjectedPt,
  p3: ProjectedPt,
  p4: ProjectedPt,
  fill: string | CanvasGradient,
  stroke?: string,
  lineWidth = 1
) {
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.lineTo(p3.x, p3.y);
  ctx.lineTo(p4.x, p4.y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

export default function PersonaPath3D({
  activeEra,
  isDark,
}: {
  activeEra: EraId;
  isDark: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetZRef = useRef<number>(ERA_Z[activeEra]);
  const targetDarkRef = useRef<number>(isDark ? 1 : 0);
  const onSnapRef = useRef<(() => void) | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    targetZRef.current = ERA_Z[activeEra];
    targetDarkRef.current = isDark ? 1 : 0;
    onSnapRef.current?.();
  }, [activeEra, isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const MAX_Z = 480;
    const DRAW_DIST = 250;
    const BLOCK_STEP = 22;
    const TILE_STEP = 16;

    // Precompute deterministic stars & cloud puffs once
    const stars = Array.from({ length: 58 }, (_, i) => ({
      u: ((i * 73 + 17) % 100) / 100,
      v: ((i * 41 + 7) % 52) / 100,
      r: 0.6 + (i % 3) * 0.45,
      phase: i * 0.9,
    }));

    const clouds = Array.from({ length: 9 }, (_, i) => ({
      u: ((i * 37 + 11) % 100) / 100,
      v: 0.08 + ((i * 23) % 34) / 100,
      w: 0.16 + (i % 3) * 0.07,
      h: 0.045 + (i % 2) * 0.02,
      speed: 0.004 + (i % 3) * 0.0025,
    }));

    // Precompute deterministic realistic city blocks along Z = 8..740
    const cityBlocks: CityBlock[] = [];
    for (let z = 8, row = 0; z <= 740; z += BLOCK_STEP, row++) {
      const cityFloat = Math.min(4, Math.max(0, (z / MAX_Z) * 4));
      for (const side of [-1, 1] as const) {
        const seed = row * 17 + (side === 1 ? 7 : 3);
        const hRand = ((seed * 37 + 13) % 100) / 100;
        const wRand = ((seed * 53 + 29) % 100) / 100;
        const sRand = ((seed * 71 + 11) % 100) / 100;

        let baseMin = 150;
        let baseMax = 245;
        if (cityFloat < 0.7) {
          baseMin = 150;
          baseMax = 245;
        } else if (cityFloat < 1.6) {
          baseMin = 190;
          baseMax = 310;
        } else if (cityFloat < 2.55) {
          baseMin = 225;
          baseMax = 360;
        } else if (cityFloat < 3.45) {
          baseMin = 108;
          baseMax = 175;
        } else {
          baseMin = 250;
          baseMax = 400;
        }

        const height = baseMin + hRand * (baseMax - baseMin);
        const width = 64 + wRand * 34;
        const setback = 132 + sRand * 26;
        const winCols = cityFloat >= 2.55 && cityFloat < 3.45 ? 3 : 4;
        const winRows = Math.max(4, Math.min(11, Math.round(height / 34)));

        cityBlocks.push({
          z,
          side,
          setback,
          width,
          depth: 17,
          height,
          cityFloat,
          winCols,
          winRows,
          litMask: (seed * 977 + row * 131) & 0xffff,
          coolMask: (seed * 541 + row * 71) & 0xffff,
          hasLandmarkProp: row % 2 === (side === 1 ? 0 : 1),
          hasOverheadSpan: side === -1 && row % 2 === 0,
          signColorIdx: seed % 3,
        });
      }
    }

    const signColors = [
      hexToRgb('#d92b3a'),
      hexToRgb('#1f6feb'),
      hexToRgb('#e69f22'),
    ];

    let width = 1280;
    let height = 800;
    let rafId = 0;

    let camZ = targetZRef.current;
    let darkBlend = targetDarkRef.current;
    let roll = 0;
    let distanceWalked = 0;
    let targetYaw = 0;
    let targetPitch = 0;
    let yaw = 0;
    let pitch = 0;

    const sparks = Array.from({ length: 36 }, (_, i) => ({
      x: (((i * 67 + 19) % 200) - 100) * 1.15,
      y: ((i * 43 + 11) % 240) - 220,
      zOffset: (i / 36) * DRAW_DIST,
      size: 1.1 + (i % 3) * 0.65,
      phase: i * 0.7,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = Math.max(320, Math.floor(window.innerWidth));
      height = Math.max(320, Math.floor(window.innerHeight));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || prefersReducedMotion) return;
      targetYaw = (e.clientX / window.innerWidth - 0.5) * 44;
      targetPitch = (e.clientY / window.innerHeight - 0.5) * 24;
    };

    resize();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const drawSkyAtmosphere = (
      horizonX: number,
      horizonY: number,
      pal: WorldPalette,
      eraFloat: number,
      dark: number,
      timeSec: number
    ) => {
      // Soft daylight drifting clouds
      if (dark < 0.85) {
        const cloudAlpha = (1 - dark) * 0.24;
        ctx.save();
        for (const c of clouds) {
          const cx = ((c.u + timeSec * c.speed) % 1.3 - 0.15) * width;
          const cy = c.v * height;
          const rx = c.w * width;
          const ry = c.h * height;
          const cg = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
          cg.addColorStop(0, rgba(pal.haze, cloudAlpha));
          cg.addColorStop(1, rgba(pal.haze, 0));
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Nocturnal stars + realistic moon with soft atmospheric corona
      if (dark > 0.1) {
        ctx.save();
        for (const st of stars) {
          const twinkle = prefersReducedMotion
            ? 0.75
            : 0.45 + 0.55 * Math.sin(timeSec * 1.4 + st.phase);
          ctx.fillStyle = rgba(hexToRgb('#e6f0ff'), dark * twinkle * 0.55);
          ctx.beginPath();
          ctx.arc(st.u * width, st.v * height, st.r, 0, Math.PI * 2);
          ctx.fill();
        }

        const moonX = horizonX + (eraFloat >= 1.4 && eraFloat <= 2.65 ? 0 : width * 0.16);
        const moonY = Math.max(height * 0.18, horizonY - 120);
        const moonR = Math.min(width, height) * 0.036;

        const corona = ctx.createRadialGradient(moonX, moonY, moonR * 0.6, moonX, moonY, moonR * 5.2);
        corona.addColorStop(0, rgba(pal.lampGlow, dark * 0.34));
        corona.addColorStop(0.45, rgba(pal.haze, dark * 0.14));
        corona.addColorStop(1, rgba(pal.skyZenith, 0));
        ctx.fillStyle = corona;
        ctx.beginPath();
        ctx.arc(moonX, moonY, moonR * 5.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = rgba(pal.lampGlow, dark * 0.9);
        ctx.beginPath();
        ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const drawHorizonSkyline = (
      horizonX: number,
      horizonY: number,
      pal: WorldPalette,
      eraFloat: number,
      dark: number
    ) => {
      const distantSilhouette = lerpRgb(pal.facadeShadow, pal.haze, 0.52);
      const midSilhouette = lerpRgb(pal.facadeShadow, pal.haze, 0.32);

      // Gentle atmospheric rural mountains for Inaba (eraFloat ~ 3)
      if (eraFloat > 2.25 && eraFloat < 3.65) {
        const wHill = 1 - Math.min(1, Math.abs(eraFloat - 3.0) / 0.75);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, horizonY + 80);
        ctx.quadraticCurveTo(width * 0.22, horizonY - 100 * wHill, width * 0.5, horizonY + 10);
        ctx.quadraticCurveTo(width * 0.78, horizonY - 120 * wHill, width, horizonY + 42);
        ctx.lineTo(width, horizonY + 120);
        ctx.closePath();
        ctx.fillStyle = rgba(distantSilhouette, 0.65 * wHill);
        ctx.fill();
        ctx.restore();
      }

      // Solid atmospheric skyline silhouette layers
      const span = width * 1.18;
      const startX = horizonX - span * 0.5;
      const cols = 24;
      const colW = span / cols;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, horizonY + 120);
      for (let i = 0; i < cols; i++) {
        const x0 = startX + i * colW;
        const hash = ((i * 73 + 19) % 100) / 100;
        const inabaDip = eraFloat > 2.4 && eraFloat < 3.4 ? 0.48 : 1.0;
        const shibuyaBoost = eraFloat > 3.3 ? 1.38 : 1.0;
        const bh = (26 + hash * 88) * inabaDip * shibuyaBoost;
        ctx.lineTo(x0, horizonY + 10 - bh);
        ctx.lineTo(x0 + colW * 0.94, horizonY + 10 - bh);
      }
      ctx.lineTo(width, horizonY + 120);
      ctx.closePath();
      ctx.fillStyle = rgba(distantSilhouette, 0.85);
      ctx.fill();

      // P2 Sumaru City Clock Tower spire
      if (eraFloat >= 0.55 && eraFloat <= 1.65) {
        const weight = 1 - Math.min(1, Math.abs(eraFloat - 1.0) / 0.65);
        const tw = 22;
        const th = 148;
        ctx.fillStyle = rgba(midSilhouette, 0.9 * weight);
        ctx.fillRect(horizonX - tw * 0.5, horizonY - th, tw, th + 20);
        ctx.beginPath();
        ctx.moveTo(horizonX - tw * 0.5, horizonY - th);
        ctx.lineTo(horizonX, horizonY - th - 44);
        ctx.lineTo(horizonX + tw * 0.5, horizonY - th);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = rgba(pal.windowWarm, 0.8 * weight);
        ctx.beginPath();
        ctx.arc(horizonX, horizonY - th + 24, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // P3 Tatsumi Port Island Moonlight Bridge pylons + subtle Dark Hour clock ring around moon
      if (eraFloat >= 1.4 && eraFloat <= 2.65) {
        const weight = 1 - Math.min(1, Math.abs(eraFloat - 2.0) / 0.65);
        ctx.strokeStyle = rgba(midSilhouette, 0.85 * weight);
        ctx.lineWidth = 3;
        for (const offset of [-145, 145]) {
          const px = horizonX + offset;
          ctx.beginPath();
          ctx.moveTo(px - 20, horizonY + 16);
          ctx.lineTo(px, horizonY - 135 * weight);
          ctx.lineTo(px + 20, horizonY + 16);
          ctx.stroke();

          ctx.strokeStyle = rgba(pal.haze, 0.35 * weight);
          ctx.lineWidth = 1;
          for (let c = 1; c <= 4; c++) {
            ctx.beginPath();
            ctx.moveTo(px, horizonY - 125 * weight + c * 12);
            ctx.lineTo(px + (offset < 0 ? 55 : -55) * (c / 4), horizonY + 16);
            ctx.stroke();
          }
          ctx.strokeStyle = rgba(midSilhouette, 0.85 * weight);
          ctx.lineWidth = 3;
        }

        if (dark > 0.08) {
          const clockAlpha = dark * weight * 0.28;
          const ringR = Math.min(width, height) * 0.24;
          const clockCenterY = Math.max(height * 0.18, horizonY - 120);
          ctx.beginPath();
          ctx.arc(horizonX, clockCenterY, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = rgba(hexToRgb('#18f2a2'), clockAlpha);
          ctx.lineWidth = 1.6;
          ctx.stroke();

          for (let h = 0; h < 12; h++) {
            const ang = (h / 12) * Math.PI * 2 - Math.PI / 2;
            const rIn = h === 0 ? ringR * 0.84 : ringR * 0.9;
            ctx.beginPath();
            ctx.moveTo(
              horizonX + Math.cos(ang) * rIn,
              clockCenterY + Math.sin(ang) * rIn
            );
            ctx.lineTo(
              horizonX + Math.cos(ang) * ringR,
              clockCenterY + Math.sin(ang) * ringR
            );
            ctx.strokeStyle = rgba(hexToRgb(h === 0 ? '#59d8f0' : '#18f2a2'), clockAlpha * 1.4);
            ctx.lineWidth = h === 0 ? 2.5 : 1.3;
            ctx.stroke();
          }
        }
      }

      // P5 Shibuya Curved Landmark Tower Silhouette
      if (eraFloat >= 3.3) {
        const weight = Math.min(1, (eraFloat - 3.3) / 0.7);
        const cx = horizonX + 78;
        ctx.fillStyle = rgba(midSilhouette, 0.9 * weight);
        ctx.fillRect(cx - 22, horizonY - 140, 44, 152);
        ctx.beginPath();
        ctx.arc(cx, horizonY - 140, 22, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = rgba(pal.windowWarm, 0.55 * weight);
        ctx.fillRect(cx - 12, horizonY - 118, 24, 48);
      }

      ctx.restore();
    };

    const drawScene = (timeSec: number) => {
      const targetZ = targetZRef.current;
      const diff = targetZ - camZ;
      const step = prefersReducedMotion
        ? diff
        : Math.abs(diff) < 0.08
          ? diff
          : Math.max(-6.8, Math.min(6.8, diff * 0.095));
      camZ += step;
      const vel = Math.abs(step);
      distanceWalked += vel * 0.22;

      const darkDiff = targetDarkRef.current - darkBlend;
      darkBlend +=
        prefersReducedMotion || Math.abs(darkDiff) < 0.005 ? darkDiff : darkDiff * 0.14;

      yaw += (targetYaw - yaw) * 0.08;
      pitch += (targetPitch - pitch) * 0.08;

      const bobY = prefersReducedMotion
        ? 0
        : Math.sin(distanceWalked * 0.44) * Math.min(vel * 0.85, 6.5);
      const bobX = prefersReducedMotion
        ? 0
        : Math.cos(distanceWalked * 0.22) * Math.min(vel * 0.42, 3.2);

      const eraFloat = (camZ / MAX_Z) * 4;
      const pal = samplePalette(eraFloat, darkBlend);

      const vpX = width * 0.5 - yaw - bobX;
      const vpY = height * 0.44 + bobY;
      const focalBoost = prefersReducedMotion ? 0 : Math.min(vel * 6.5, 48);
      const focal = Math.min(width, height) * 0.64 + focalBoost;

      const camX = pathX(camZ);
      const camY = pathY(camZ);
      const camDX = pathDX(camZ);
      const camDY = pathDY(camZ);
      const curvature = pathDDX(camZ);

      const pitchAngle = Math.max(
        0.16,
        Math.min(0.34, 0.24 + (prefersReducedMotion ? 0 : -pitch * 0.0022))
      );
      const cosP = Math.cos(pitchAngle);
      const sinP = Math.sin(pitchAngle);

      const targetRoll = prefersReducedMotion
        ? 0
        : Math.max(-0.075, Math.min(0.075, curvature * step * 1.8));
      roll += (targetRoll - roll) * (prefersReducedMotion ? 1 : 0.14);
      const cosRoll = Math.cos(roll);
      const sinRoll = Math.sin(roll);

      // True 3-point low-angle projection: upward camera pitch rotation before division by rotZ
      const project = (wx: number, wy: number, wz: number): ProjectedPt => {
        const dz = Math.max(0.5, wz - camZ);
        const relX = wx + (pathX(wz) - camX - camDX * dz);
        const relY = wy + (pathY(wz) - camY - camDY * dz);
        const rotY = relY * cosP + dz * sinP;
        const rotZ = Math.max(1.5, -relY * sinP + dz * cosP);
        const scale = focal / rotZ;
        const sx = relX * scale;
        const sy = rotY * scale;
        return {
          x: vpX + sx * cosRoll - sy * sinRoll,
          y: vpY + sx * sinRoll + sy * cosRoll,
          scale,
          dz: rotZ,
        };
      };

      const farZ = camZ + DRAW_DIST;
      const farCenter = project(0, 0, farZ);
      const portalX = farCenter.x;
      const portalY = farCenter.y;

      // 1. 4-Stop Realistic Atmospheric Sky Gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, rgbStr(pal.skyZenith));
      skyGrad.addColorStop(0.46, rgbStr(pal.skyMid));
      skyGrad.addColorStop(0.68, rgbStr(pal.haze));
      skyGrad.addColorStop(1, rgbStr(pal.roadFar));
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      drawSkyAtmosphere(portalX, portalY, pal, eraFloat, darkBlend, timeSec);

      // Directional Atmospheric Horizon Light Scatter
      const glowRadius = Math.max(width, height) * 0.42;
      const sunBloom = ctx.createRadialGradient(
        portalX,
        portalY - 8,
        8,
        portalX,
        portalY - 8,
        glowRadius
      );
      sunBloom.addColorStop(0, rgba(pal.lampGlow, darkBlend > 0.5 ? 0.16 : 0.34));
      sunBloom.addColorStop(0.45, rgba(pal.haze, 0.18));
      sunBloom.addColorStop(1, rgba(pal.skyMid, 0));
      ctx.fillStyle = sunBloom;
      ctx.fillRect(0, 0, width, height);

      drawHorizonSkyline(portalX, portalY, pal, eraFloat, darkBlend);

      // 3. Curved Low-Angle 3D Asphalt Street & Sidewalks (wy = +38)
      const floorY = 38;
      const nearZ = camZ + 14;
      const FLOOR_SEGMENTS = 28;
      const floorZs: number[] = [];
      for (let i = 0; i <= FLOOR_SEGMENTS; i++) {
        const u = i / FLOOR_SEGMENTS;
        floorZs.push(nearZ + (farZ - nearZ) * u * u);
      }

      // Sidewalks (-350..+350)
      ctx.beginPath();
      for (let i = 0; i < floorZs.length; i++) {
        const pt = project(-350, floorY, floorZs[i]);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      for (let i = floorZs.length - 1; i >= 0; i--) {
        const pt = project(350, floorY, floorZs[i]);
        ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
      ctx.fillStyle = rgbStr(pal.sidewalk);
      ctx.fill();

      // Asphalt avenue gradient (horizon haze -> rich foreground tarmac)
      const roadGrad = ctx.createLinearGradient(0, portalY, 0, height);
      roadGrad.addColorStop(0, rgbStr(lerpRgb(pal.roadFar, pal.haze, 0.35)));
      roadGrad.addColorStop(0.35, rgbStr(pal.roadFar));
      roadGrad.addColorStop(1, rgbStr(pal.roadNear));

      ctx.beginPath();
      for (let i = 0; i < floorZs.length; i++) {
        const pt = project(-108, floorY, floorZs[i]);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      for (let i = floorZs.length - 1; i >= 0; i--) {
        const pt = project(108, floorY, floorZs[i]);
        ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
      ctx.fillStyle = roadGrad;
      ctx.fill();

      // Crisp shoulder & curb lines
      for (const rx of [-114, -108, 108, 114]) {
        const isShoulder = Math.abs(rx) === 108;
        ctx.beginPath();
        for (let i = 0; i < floorZs.length; i++) {
          const pt = project(rx, floorY, floorZs[i]);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = isShoulder
          ? rgba(pal.haze, 0.55)
          : rgba(pal.facadeShadow, 0.55);
        ctx.lineWidth = isShoulder ? 2.2 : 1.4;
        ctx.stroke();
      }

      // Dashed Road Centerline & Sidewalk Slab Dividers
      const firstTile = Math.ceil((camZ + 14) / TILE_STEP) * TILE_STEP;
      for (let tz = firstTile; tz < farZ; tz += TILE_STEP) {
        const fog = 1 - (tz - camZ) / DRAW_DIST;
        if (fog <= 0.03) continue;

        for (const [sx0, sx1] of [
          [-260, -108],
          [108, 260],
        ]) {
          const a = project(sx0, floorY, tz);
          const b = project(sx1, floorY, tz);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = rgba(pal.facadeShadow, fog * 0.25);
          ctx.lineWidth = Math.max(0.8, fog * 1.4);
          ctx.stroke();
        }

        const dashStart = project(0, floorY, tz);
        const dashEnd = project(0, floorY, Math.min(farZ, tz + 7.5));
        ctx.beginPath();
        ctx.moveTo(dashStart.x, dashStart.y);
        ctx.lineTo(dashEnd.x, dashEnd.y);
        ctx.strokeStyle = rgba(
          lerpRgb(pal.haze, hexToRgb('#f5f7fa'), 0.6),
          fog * 0.72
        );
        ctx.lineWidth = Math.max(1.2, fog * 2.8);
        ctx.stroke();
      }

      // Crisp realistic zebra crosswalks at city intersections
      for (const cw of MILESTONE_CROSSWALKS) {
        const dz = cw.z - camZ;
        if (dz <= 14 || dz >= DRAW_DIST) continue;
        const fog = Math.max(0, Math.min(1, 1 - dz / DRAW_DIST));
        const stripeCol = lerpRgb(hexToRgb('#eef1f4'), pal.haze, 1 - fog);
        const depthSpan = cw.isScramble ? 13 : 8;

        for (let lx = -92; lx <= 80; lx += 24) {
          const fl = project(lx, floorY, cw.z);
          const fr = project(lx + 12, floorY, cw.z);
          const br = project(lx + 12, floorY, cw.z + depthSpan);
          const bl = project(lx, floorY, cw.z + depthSpan);
          fillQuad(ctx, fl, fr, br, bl, rgba(stripeCol, 0.85));
        }
      }

      // 4. Far-to-Near Solid Extruded 3D Architecture (blended toward atmospheric haze)
      for (let i = cityBlocks.length - 1; i >= 0; i--) {
        const blk = cityBlocks[i];
        const dz = blk.z - camZ;
        if (dz <= 14 || dz > DRAW_DIST) continue;

        const fog = Math.max(0, Math.min(1, 1 - dz / DRAW_DIST));
        const hazeAmt = Math.pow(1 - fog, 1.35);

        const bPal = samplePalette(blk.cityFloat, darkBlend);
        const zFront = blk.z;
        const zBack = blk.z + blk.depth;
        const innerX = blk.side * blk.setback;
        const outerX = blk.side * (blk.setback + blk.width);
        const topY = floorY - blk.height;

        const frontTopColor = lerpRgb(bPal.facadeLight, bPal.haze, hazeAmt);
        const frontBotColor = lerpRgb(
          lerpRgb(bPal.facadeLight, bPal.facadeShadow, 0.36),
          bPal.haze,
          hazeAmt
        );
        const sideColor = lerpRgb(bPal.facadeShadow, bPal.haze, hazeAmt);
        const trimColor = lerpRgb(bPal.facadeShadow, bPal.haze, Math.min(1, hazeAmt + 0.12));

        // Overhead concrete viaducts & power lines
        if (blk.hasOverheadSpan) {
          if (blk.cityFloat >= 1.55 && blk.cityFloat < 2.55) {
            // Tatsumi Port Island concrete monorail beam + softly gliding illuminated train light
            const mlBot = project(-134, -112, zFront);
            const mlTop = project(-134, -128, zFront);
            const mrTop = project(134, -128, zFront);
            const mrBot = project(134, -112, zFront);
            fillQuad(
              ctx,
              mlBot,
              mlTop,
              mrTop,
              mrBot,
              rgbStr(sideColor),
              rgba(trimColor, 0.55),
              1
            );

            if (fog > 0.2) {
              const tPos = ((timeSec * 0.18 + blk.z * 0.01) % 1) * 2 - 1;
              const trainX = tPos * 120;
              const tp = project(trainX, -120, zFront);
              const tGlow = ctx.createRadialGradient(tp.x, tp.y, 1, tp.x, tp.y, 14 * fog);
              tGlow.addColorStop(0, rgba(bPal.lampGlow, 0.85 * fog));
              tGlow.addColorStop(1, rgba(bPal.lampGlow, 0));
              ctx.fillStyle = tGlow;
              ctx.beginPath();
              ctx.arc(tp.x, tp.y, 14 * fog, 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (blk.cityFloat >= 2.55 && blk.cityFloat < 3.45) {
            // Inaba dual sagging overhead catenary power lines
            for (const wireOffset of [0, 12]) {
              const wl = project(-124, -108 + wireOffset, zFront);
              const wm = project(0, -94 + wireOffset, zFront);
              const wr = project(124, -108 + wireOffset, zFront);
              ctx.beginPath();
              ctx.moveTo(wl.x, wl.y);
              ctx.quadraticCurveTo(wm.x, wm.y, wr.x, wr.y);
              ctx.strokeStyle = rgba(lerpRgb(hexToRgb('#1a1e24'), bPal.haze, hazeAmt), 0.72);
              ctx.lineWidth = Math.max(0.7, fog * 1.4);
              ctx.stroke();
            }
          } else if (blk.cityFloat >= 3.45) {
            // Shibuya elevated concrete/steel rail viaduct
            const glBot = project(-140, -142, zFront);
            const glTop = project(-140, -164, zFront);
            const grTop = project(140, -164, zFront);
            const grBot = project(140, -142, zFront);
            fillQuad(
              ctx,
              glBot,
              glTop,
              grTop,
              grBot,
              rgbStr(sideColor),
              rgba(trimColor, 0.45),
              1
            );
          }
        }

        // Inner street-facing shadowed side wall (SOLID — aerial perspective haze)
        const sFrontBot = project(innerX, floorY, zFront);
        const sFrontTop = project(innerX, topY, zFront);
        const sBackTop = project(innerX, topY, zBack);
        const sBackBot = project(innerX, floorY, zBack);

        fillQuad(ctx, sFrontBot, sFrontTop, sBackTop, sBackBot, rgbStr(sideColor));

        // Front-facing facade with vertical daylight/AO gradient
        const fInBot = sFrontBot;
        const fInTop = sFrontTop;
        const fOutTop = project(outerX, topY, zFront);
        const fOutBot = project(outerX, floorY, zFront);

        const facGrad = ctx.createLinearGradient(0, fInTop.y, 0, fInBot.y);
        facGrad.addColorStop(0, rgbStr(frontTopColor));
        facGrad.addColorStop(1, rgbStr(frontBotColor));
        fillQuad(ctx, fInBot, fInTop, fOutTop, fOutBot, facGrad);

        // Subtle parapet roof cornice line (real architecture trim, no neon wireframe)
        ctx.beginPath();
        ctx.moveTo(fInTop.x, fInTop.y);
        ctx.lineTo(fOutTop.x, fOutTop.y);
        ctx.strokeStyle = rgba(trimColor, 0.55);
        ctx.lineWidth = Math.max(0.8, fog * 1.6);
        ctx.stroke();

        // Realistic glass / warm / cool windows across facade
        const glassCol = lerpRgb(bPal.glassTint, bPal.haze, hazeAmt * 0.9);
        const warmCol = lerpRgb(bPal.windowWarm, bPal.haze, hazeAmt * 0.55);
        const coolCol = lerpRgb(bPal.windowCool, bPal.haze, hazeAmt * 0.55);

        for (let r = 0; r < blk.winRows; r++) {
          const wyTop = topY + 12 + r * ((blk.height - 34) / blk.winRows);
          const wyBot = wyTop + 11;
          if (wyBot >= floorY - 14) continue;

          for (let c = 0; c < blk.winCols; c++) {
            const bit = (blk.litMask >> ((r * 3 + c) % 15)) & 1;
            const isCool = (blk.coolMask >> ((r + c * 2) % 15)) & 1;
            const u0 = 0.12 + (c / blk.winCols) * 0.76;
            const u1 = u0 + 0.5 / blk.winCols;
            const wx0 = innerX + (outerX - innerX) * u0;
            const wx1 = innerX + (outerX - innerX) * u1;

            const wp1 = project(wx0, wyBot, zFront);
            const wp2 = project(wx0, wyTop, zFront);
            const wp3 = project(wx1, wyTop, zFront);
            const wp4 = project(wx1, wyBot, zFront);

            const litProbability = darkBlend > 0.25 ? bit : 0;
            const paneColor = litProbability
              ? isCool
                ? coolCol
                : warmCol
              : glassCol;
            fillQuad(ctx, wp1, wp2, wp3, wp4, rgbStr(paneColor));
          }
        }

        // Illuminated ground-floor storefront glass strip
        if (fog > 0.14) {
          const sf1 = project(innerX + blk.side * 6, floorY - 2, zFront);
          const sf2 = project(innerX + blk.side * 6, floorY - 16, zFront);
          const sf3 = project(outerX - blk.side * 10, floorY - 16, zFront);
          const sf4 = project(outerX - blk.side * 10, floorY - 2, zFront);
          const shopCol =
            darkBlend > 0.25
              ? lerpRgb(bPal.windowWarm, bPal.haze, hazeAmt * 0.4)
              : lerpRgb(bPal.glassTint, bPal.haze, 0.3 + hazeAmt * 0.6);
          fillQuad(ctx, sf1, sf2, sf3, sf4, rgba(shopCol, 0.88));
        }

        // City-specific architectural details
        if (blk.cityFloat < 0.7 && blk.hasLandmarkProp) {
          // Mikage-cho rooftop concrete penthouse / water tank
          const tankX = (innerX + outerX) * 0.5;
          const t1 = project(tankX - 11, topY, zFront);
          const t2 = project(tankX - 11, topY - 15, zFront);
          const t3 = project(tankX + 11, topY - 15, zFront);
          const t4 = project(tankX + 11, topY, zFront);
          fillQuad(ctx, t1, t2, t3, t4, rgbStr(sideColor));
        } else if (blk.cityFloat >= 0.7 && blk.cityFloat < 1.55 && blk.hasLandmarkProp) {
          // Sumaru City Art-Deco stepped limestone crown
          const c1 = project(innerX + blk.side * 8, topY, zFront);
          const c2 = project(innerX + blk.side * 8, topY - 20, zFront);
          const c3 = project(outerX - blk.side * 8, topY - 20, zFront);
          const c4 = project(outerX - blk.side * 8, topY, zFront);
          fillQuad(ctx, c1, c2, c3, c4, rgbStr(frontTopColor));
        } else if (blk.cityFloat >= 2.55 && blk.cityFloat < 3.45) {
          // Inaba pitched gabled roof + shop awning + wooden/steel cross-arm utility pole
          const ridgeX = (innerX + outerX) * 0.5;
          const peak = project(ridgeX, topY - 26, zFront);
          ctx.beginPath();
          ctx.moveTo(fInTop.x, fInTop.y);
          ctx.lineTo(peak.x, peak.y);
          ctx.lineTo(fOutTop.x, fOutTop.y);
          ctx.closePath();
          ctx.fillStyle = rgbStr(sideColor);
          ctx.fill();

          const awL = project(innerX - blk.side * 6, floorY - 22, zFront);
          const awR = project(outerX, floorY - 22, zFront);
          const awB = project(outerX, floorY - 17, zFront);
          const awLB = project(innerX - blk.side * 6, floorY - 17, zFront);
          fillQuad(
            ctx,
            awL,
            awR,
            awB,
            awLB,
            rgbStr(lerpRgb(bPal.accent, bPal.haze, hazeAmt))
          );

          if (blk.hasLandmarkProp) {
            const poleX = blk.side * 124;
            const pBot = project(poleX, floorY, zFront);
            const pTop = project(poleX, -118, zFront);
            const poleCol = rgba(lerpRgb(hexToRgb('#2a2e33'), bPal.haze, hazeAmt), 0.92);
            ctx.beginPath();
            ctx.moveTo(pBot.x, pBot.y);
            ctx.lineTo(pTop.x, pTop.y);
            ctx.strokeStyle = poleCol;
            ctx.lineWidth = Math.max(1.2, fog * 3.2);
            ctx.stroke();

            // Cross-arm bar near pole top
            const caL = project(poleX - 10, -108, zFront);
            const caR = project(poleX + 10, -108, zFront);
            ctx.beginPath();
            ctx.moveTo(caL.x, caL.y);
            ctx.lineTo(caR.x, caR.y);
            ctx.strokeStyle = poleCol;
            ctx.lineWidth = Math.max(1, fog * 2);
            ctx.stroke();
          }
        } else if (blk.cityFloat >= 3.45 && blk.hasLandmarkProp) {
          // Shibuya framed illuminated vertical billboard + nocturnal atmospheric bloom & street reflection
          const signXIn = innerX - blk.side * 22;
          const signXOut = innerX - blk.side * 4;
          const baseSign = signColors[blk.signColorIdx];
          const signCol = lerpRgb(baseSign, bPal.haze, hazeAmt * (darkBlend > 0.25 ? 0.35 : 0.6));

          const sb1 = project(signXIn, floorY - 40, zFront);
          const sb2 = project(signXIn, topY + 42, zFront);
          const sb3 = project(signXOut, topY + 42, zFront);
          const sb4 = project(signXOut, floorY - 40, zFront);
          fillQuad(
            ctx,
            sb1,
            sb2,
            sb3,
            sb4,
            rgbStr(signCol),
            rgba(bPal.haze, 0.55),
            Math.max(0.8, fog * 1.3)
          );

          if (darkBlend > 0.2 && fog > 0.18) {
            const scx = (sb1.x + sb3.x) * 0.5;
            const scy = (sb1.y + sb3.y) * 0.5;
            const haloR = Math.max(10, Math.abs(sb1.y - sb2.y) * 0.85);
            const glow = ctx.createRadialGradient(scx, scy, 2, scx, scy, haloR);
            glow.addColorStop(0, rgba(baseSign, 0.26 * darkBlend * fog));
            glow.addColorStop(1, rgba(baseSign, 0));
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(scx, scy, haloR, 0, Math.PI * 2);
            ctx.fill();

            // Wet-asphalt specular reflection streak below billboard
            const refl = project(blk.side * 86, floorY, zFront);
            const reflGrad = ctx.createLinearGradient(refl.x, refl.y, refl.x, refl.y + 38 * fog);
            reflGrad.addColorStop(0, rgba(baseSign, 0.24 * darkBlend * fog));
            reflGrad.addColorStop(1, rgba(baseSign, 0));
            ctx.fillStyle = reflGrad;
            ctx.fillRect(refl.x - 10 * fog, refl.y, 20 * fog, 38 * fog);
          }
        }

        // Realistic Avenue Streetlamps with Soft Volumetric Glow & Wet-Street Reflection
        if (blk.hasLandmarkProp && !(blk.cityFloat >= 2.55 && blk.cityFloat < 3.45)) {
          const lampX = blk.side * 114;
          const lBot = project(lampX, floorY, zFront);
          const lTop = project(lampX, floorY - 64, zFront);
          const lArm = project(lampX - blk.side * 10, floorY - 64, zFront);
          const poleCol = rgba(lerpRgb(hexToRgb('#2d333b'), bPal.haze, hazeAmt), 0.85);

          ctx.beginPath();
          ctx.moveTo(lBot.x, lBot.y);
          ctx.lineTo(lTop.x, lTop.y);
          ctx.lineTo(lArm.x, lArm.y);
          ctx.strokeStyle = poleCol;
          ctx.lineWidth = Math.max(0.9, fog * 2.1);
          ctx.stroke();

          if (darkBlend > 0.12) {
            const haloR = Math.max(5, 22 * fog);
            const lg = ctx.createRadialGradient(lArm.x, lArm.y, 1, lArm.x, lArm.y, haloR);
            lg.addColorStop(0, rgba(bPal.lampGlow, 0.85 * darkBlend * fog));
            lg.addColorStop(0.35, rgba(bPal.lampGlow, 0.25 * darkBlend * fog));
            lg.addColorStop(1, rgba(bPal.lampGlow, 0));
            ctx.fillStyle = lg;
            ctx.beginPath();
            ctx.arc(lArm.x, lArm.y, haloR, 0, Math.PI * 2);
            ctx.fill();

            // Soft reflection streak on wet road near curb
            const rBase = project(blk.side * 96, floorY, zFront);
            const rg = ctx.createLinearGradient(rBase.x, rBase.y, rBase.x, rBase.y + 26 * fog);
            rg.addColorStop(0, rgba(bPal.lampGlow, 0.22 * darkBlend * fog));
            rg.addColorStop(1, rgba(bPal.lampGlow, 0));
            ctx.fillStyle = rg;
            ctx.fillRect(rBase.x - 5 * fog, rBase.y, 10 * fog, 26 * fog);
          } else {
            ctx.fillStyle = rgba(bPal.lampGlow, 0.72 * fog);
            ctx.beginPath();
            ctx.arc(lArm.x, lArm.y, Math.max(1.4, fog * 3), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // 5. Subtle Atmospheric Dust / Distant City Lights Drifting Overhead
      for (const s of sparks) {
        const relZ =
          (((s.zOffset - (camZ % DRAW_DIST) - timeSec * 12) % DRAW_DIST) + DRAW_DIST) %
          DRAW_DIST;
        if (relZ < 15) continue;
        const wz = camZ + relZ;
        const p = project(
          s.x + Math.sin(timeSec + s.phase) * 5,
          s.y + Math.cos(timeSec * 0.8 + s.phase) * 4,
          wz
        );
        const fog = 1 - relZ / DRAW_DIST;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.8, s.size * (focal / relZ) * 0.055), 0, Math.PI * 2);
        ctx.fillStyle = rgba(pal.particle, fog * (darkBlend > 0.3 ? 0.36 : 0.22));
        ctx.fill();
      }
    };

    if (prefersReducedMotion) {
      drawScene(0);
      const snapAndDraw = () => {
        camZ = targetZRef.current;
        darkBlend = targetDarkRef.current;
        roll = 0;
        drawScene(0);
      };
      onSnapRef.current = snapAndDraw;
      const onResizeStatic = () => {
        resize();
        drawScene(0);
      };
      window.addEventListener('resize', onResizeStatic);
      return () => {
        onSnapRef.current = null;
        window.removeEventListener('resize', onResizeStatic);
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', onPointerMove);
      };
    }

    const startMs = performance.now();
    const tick = (nowMs: number) => {
      if (!document.hidden) {
        drawScene((nowMs - startMs) / 1000);
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      onSnapRef.current = null;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full"
    />
  );
}
