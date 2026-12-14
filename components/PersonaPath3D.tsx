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
  dayHex: era.dayAccentHex,
  darkHex: era.darkAccentHex,
}));

interface RGB {
  r: number;
  g: number;
  b: number;
}

interface WorldPalette {
  skyTop: RGB;
  skyBottom: RGB;
  road: RGB;
  sidewalk: RGB;
  building: RGB;
  buildingSide: RGB;
  windowLit: RGB;
  rail: RGB;
  accent: RGB;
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
  hasLandmarkProp: boolean;
  hasOverheadSpan: boolean;
  signVariant: number;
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

// 5 Iconic Persona Cities — Daylight Mode
const LIGHT_PALETTES: WorldPalette[] = [
  // P1 Mikage-cho — Cool Daylight Concrete & SEBEC Emerald-Teal
  {
    skyTop: hexToRgb('#d7e3f4'),
    skyBottom: hexToRgb('#edf2fb'),
    road: hexToRgb('#475569'),
    sidewalk: hexToRgb('#cbd5e1'),
    building: hexToRgb('#94a3b8'),
    buildingSide: hexToRgb('#64748b'),
    windowLit: hexToRgb('#0d9488'),
    rail: hexToRgb('#0d9488'),
    accent: hexToRgb('#1e293b'),
    particle: hexToRgb('#0d9488'),
  },
  // P2 Sumaru City — Warm Sandstone Avenues, Burgundy & Antique Gold
  {
    skyTop: hexToRgb('#f7efd9'),
    skyBottom: hexToRgb('#f2e3c4'),
    road: hexToRgb('#4b3832'),
    sidewalk: hexToRgb('#dec8a2'),
    building: hexToRgb('#c8aa7e'),
    buildingSide: hexToRgb('#8a6044'),
    windowLit: hexToRgb('#9f1239'),
    rail: hexToRgb('#b45309'),
    accent: hexToRgb('#4a1427'),
    particle: hexToRgb('#b45309'),
  },
  // P3 Tatsumi Port Island — Crisp Waterfront Cobalt Sky & White Steel Towers
  {
    skyTop: hexToRgb('#1d4ed8'),
    skyBottom: hexToRgb('#3b82f6'),
    road: hexToRgb('#1e293b'),
    sidewalk: hexToRgb('#93c5fd'),
    building: hexToRgb('#1e40af'),
    buildingSide: hexToRgb('#172554'),
    windowLit: hexToRgb('#38e8ff'),
    rail: hexToRgb('#38e8ff'),
    accent: hexToRgb('#e0f2fe'),
    particle: hexToRgb('#bae6fd'),
  },
  // P4 Inaba Shopping District — Sunny Rural Yellow, Asphalt & Black Ink
  {
    skyTop: hexToRgb('#f5c900'),
    skyBottom: hexToRgb('#ffe600'),
    road: hexToRgb('#3f3f46'),
    sidewalk: hexToRgb('#fde047'),
    building: hexToRgb('#fef9c3'),
    buildingSide: hexToRgb('#ca8a04'),
    windowLit: hexToRgb('#d97706'),
    rail: hexToRgb('#0a0a0c'),
    accent: hexToRgb('#0a0a0c'),
    particle: hexToRgb('#0a0a0c'),
  },
  // P5 Shibuya Day — Editorial Off-White Tokyo Concrete & Crimson Graphics
  {
    skyTop: hexToRgb('#e6dfd3'),
    skyBottom: hexToRgb('#f6f3ec'),
    road: hexToRgb('#27272a'),
    sidewalk: hexToRgb('#d6cfc4'),
    building: hexToRgb('#a8a29e'),
    buildingSide: hexToRgb('#57534e'),
    windowLit: hexToRgb('#e60012'),
    rail: hexToRgb('#e60012'),
    accent: hexToRgb('#111116'),
    particle: hexToRgb('#e60012'),
  },
];

// 5 Iconic Persona Cities — Dark Mode (Otherworld)
const DARK_PALETTES: WorldPalette[] = [
  // P1 Alternate Mikage-cho — Cyber-Occult Night & Phosphor Teal Windows
  {
    skyTop: hexToRgb('#090714'),
    skyBottom: hexToRgb('#16102e'),
    road: hexToRgb('#120e24'),
    sidewalk: hexToRgb('#1f1a38'),
    building: hexToRgb('#15112c'),
    buildingSide: hexToRgb('#0c091a'),
    windowLit: hexToRgb('#38f2c8'),
    rail: hexToRgb('#38f2c8'),
    accent: hexToRgb('#9aa8d6'),
    particle: hexToRgb('#38f2c8'),
  },
  // P2 Velvet Sumaru Night — Obsidian Plum Towers, Crimson Neon & Gold
  {
    skyTop: hexToRgb('#130510'),
    skyBottom: hexToRgb('#240a1d'),
    road: hexToRgb('#180715'),
    sidewalk: hexToRgb('#2b0f24'),
    building: hexToRgb('#22091c'),
    buildingSide: hexToRgb('#120410'),
    windowLit: hexToRgb('#ffd25a'),
    rail: hexToRgb('#e6b84c'),
    accent: hexToRgb('#c41e3a'),
    particle: hexToRgb('#ffd25a'),
  },
  // P3 Tatsumi Port Island (Dark Hour 00:00) — Midnight Emerald Towers & Cyan Neon
  {
    skyTop: hexToRgb('#020a07'),
    skyBottom: hexToRgb('#041c14'),
    road: hexToRgb('#03120d'),
    sidewalk: hexToRgb('#06241a'),
    building: hexToRgb('#051b13'),
    buildingSide: hexToRgb('#020d09'),
    windowLit: hexToRgb('#18f2a2'),
    rail: hexToRgb('#18f2a2'),
    accent: hexToRgb('#2ceeff'),
    particle: hexToRgb('#6efcd0'),
  },
  // P4 Midnight TV Inaba — Rainy Black Static Street & Glowing Yellow Shop Windows
  {
    skyTop: hexToRgb('#06080e'),
    skyBottom: hexToRgb('#0f1522'),
    road: hexToRgb('#080b12'),
    sidewalk: hexToRgb('#131926'),
    building: hexToRgb('#111622'),
    buildingSide: hexToRgb('#090c14'),
    windowLit: hexToRgb('#ffe600'),
    rail: hexToRgb('#ffe600'),
    accent: hexToRgb('#64748b'),
    particle: hexToRgb('#ffe600'),
  },
  // P5 Shibuya Metaverse — Crimson Sky, Pitch-Black Skyscrapers & Neon White/Red Billboards
  {
    skyTop: hexToRgb('#590007'),
    skyBottom: hexToRgb('#ba0012'),
    road: hexToRgb('#0a080c'),
    sidewalk: hexToRgb('#2b0509'),
    building: hexToRgb('#12090d'),
    buildingSide: hexToRgb('#080508'),
    windowLit: hexToRgb('#ff2438'),
    rail: hexToRgb('#ffffff'),
    accent: hexToRgb('#ffffff'),
    particle: hexToRgb('#ffffff'),
  },
];

function lerpPalette(a: WorldPalette, b: WorldPalette, t: number): WorldPalette {
  return {
    skyTop: lerpRgb(a.skyTop, b.skyTop, t),
    skyBottom: lerpRgb(a.skyBottom, b.skyBottom, t),
    road: lerpRgb(a.road, b.road, t),
    sidewalk: lerpRgb(a.sidewalk, b.sidewalk, t),
    building: lerpRgb(a.building, b.building, t),
    buildingSide: lerpRgb(a.buildingSide, b.buildingSide, t),
    windowLit: lerpRgb(a.windowLit, b.windowLit, t),
    rail: lerpRgb(a.rail, b.rail, t),
    accent: lerpRgb(a.accent, b.accent, t),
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
  fill: string,
  stroke?: string,
  lineWidth = 1.2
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
    const DRAW_DIST = 245;
    const BLOCK_STEP = 22;
    const TILE_STEP = 16;

    // Precompute deterministic city blocks along Z = 8..740 on left & right sides
    const cityBlocks: CityBlock[] = [];
    for (let z = 8, row = 0; z <= 740; z += BLOCK_STEP, row++) {
      const cityFloat = Math.min(4, Math.max(0, (z / MAX_Z) * 4));
      for (const side of [-1, 1] as const) {
        const seed = row * 17 + (side === 1 ? 7 : 3);
        const hRand = ((seed * 37 + 13) % 100) / 100;
        const wRand = ((seed * 53 + 29) % 100) / 100;
        const sRand = ((seed * 71 + 11) % 100) / 100;

        // Zone height profiles boosted for dramatic low-angle looking-up perspective:
        let baseMin = 145;
        let baseMax = 240;
        if (cityFloat < 0.7) {
          baseMin = 145;
          baseMax = 240;
        } else if (cityFloat < 1.6) {
          baseMin = 185;
          baseMax = 305;
        } else if (cityFloat < 2.55) {
          baseMin = 220;
          baseMax = 355;
        } else if (cityFloat < 3.45) {
          baseMin = 105;
          baseMax = 175;
        } else {
          baseMin = 245;
          baseMax = 395;
        }

        const height = baseMin + hRand * (baseMax - baseMin);
        const width = 62 + wRand * 34;
        const setback = 132 + sRand * 28;
        const winCols = cityFloat >= 2.55 && cityFloat < 3.45 ? 3 : 4;
        const winRows = Math.max(4, Math.min(10, Math.round(height / 36)));

        cityBlocks.push({
          z,
          side,
          setback,
          width,
          depth: 15,
          height,
          cityFloat,
          winCols,
          winRows,
          litMask: (seed * 977 + row * 131) & 0xffff,
          hasLandmarkProp: row % 2 === (side === 1 ? 0 : 1),
          hasOverheadSpan: side === -1 && row % 2 === 0,
          signVariant: seed % 3,
        });
      }
    }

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

    const sparks = Array.from({ length: 44 }, (_, i) => ({
      x: (((i * 67 + 19) % 200) - 100) * 1.15,
      y: ((i * 43 + 11) % 248) - 230,
      zOffset: (i / 44) * DRAW_DIST,
      size: 1.3 + (i % 4) * 0.85,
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

    const drawHorizonSkyline = (
      horizonX: number,
      horizonY: number,
      pal: WorldPalette,
      eraFloat: number,
      dark: number
    ) => {
      const silColor = rgba(pal.buildingSide, 0.42);
      const trimColor = rgba(pal.rail, 0.32);

      // Subtle background mountain hills specifically for Inaba (eraFloat ~ 3)
      if (eraFloat > 2.25 && eraFloat < 3.65) {
        const wHill = 1 - Math.min(1, Math.abs(eraFloat - 3.0) / 0.75);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, horizonY + 80);
        ctx.quadraticCurveTo(width * 0.22, horizonY - 95 * wHill, width * 0.48, horizonY + 12);
        ctx.quadraticCurveTo(width * 0.76, horizonY - 115 * wHill, width, horizonY + 40);
        ctx.lineTo(width, horizonY + 110);
        ctx.closePath();
        ctx.fillStyle = rgba(pal.buildingSide, 0.28 * wHill);
        ctx.fill();
        ctx.restore();
      }

      // Procedural city horizon skyline band anchored smoothly around horizonX/horizonY
      const span = width * 1.15;
      const startX = horizonX - span * 0.5;
      const cols = 22;
      const colW = span / cols;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, horizonY + 120);
      for (let i = 0; i < cols; i++) {
        const x0 = startX + i * colW;
        const hash = ((i * 73 + 19) % 100) / 100;
        // Taller towers in Sumaru/Tatsumi/Shibuya, lower in Inaba
        const inabaDip = eraFloat > 2.4 && eraFloat < 3.4 ? 0.52 : 1.0;
        const shibuyaBoost = eraFloat > 3.3 ? 1.32 : 1.0;
        const bh = (28 + hash * 85) * inabaDip * shibuyaBoost;
        ctx.lineTo(x0, horizonY + 8 - bh);
        ctx.lineTo(x0 + colW * 0.92, horizonY + 8 - bh);
      }
      ctx.lineTo(width, horizonY + 120);
      ctx.closePath();
      ctx.fillStyle = silColor;
      ctx.fill();

      // Iconic distant skyline landmarks per Persona city
      // P2 Sumaru City Clock Tower spire (eraFloat 0.6..1.55)
      if (eraFloat >= 0.55 && eraFloat <= 1.65) {
        const weight = 1 - Math.min(1, Math.abs(eraFloat - 1.0) / 0.65);
        ctx.strokeStyle = rgba(pal.rail, 0.55 * weight);
        ctx.fillStyle = rgba(pal.building, 0.65 * weight);
        ctx.lineWidth = 2;
        const tw = 22;
        const th = 145;
        ctx.fillRect(horizonX - tw * 0.5, horizonY - th, tw, th + 20);
        ctx.beginPath();
        ctx.moveTo(horizonX - tw * 0.5, horizonY - th);
        ctx.lineTo(horizonX, horizonY - th - 42);
        ctx.lineTo(horizonX + tw * 0.5, horizonY - th);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.arc(horizonX, horizonY - th + 22, 6, 0, Math.PI * 2);
        ctx.stroke();
      }

      // P3 Tatsumi Port Island Moonlight Bridge pylons + Dark Hour 00:00 Clock Ring (eraFloat 1.4..2.65)
      if (eraFloat >= 1.4 && eraFloat <= 2.65) {
        const weight = 1 - Math.min(1, Math.abs(eraFloat - 2.0) / 0.65);
        ctx.strokeStyle = trimColor;
        ctx.lineWidth = 2;
        for (const offset of [-135, 135]) {
          const px = horizonX + offset;
          ctx.beginPath();
          ctx.moveTo(px - 18, horizonY + 12);
          ctx.lineTo(px, horizonY - 125 * weight);
          ctx.lineTo(px + 18, horizonY + 12);
          ctx.stroke();
        }

        // Luminous 00:00 Dark Hour 12-tick clock halo high in the night sky when Dark Mode is active
        if (dark > 0.08) {
          const clockAlpha = dark * weight * 0.36;
          const ringR = Math.min(width, height) * 0.24;
          const clockCenterY = horizonY - 68;
          ctx.beginPath();
          ctx.arc(horizonX, clockCenterY, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = rgba(hexToRgb('#18f2a2'), clockAlpha);
          ctx.lineWidth = 2;
          ctx.stroke();

          for (let h = 0; h < 12; h++) {
            const ang = (h / 12) * Math.PI * 2 - Math.PI / 2;
            const rIn = h === 0 ? ringR * 0.82 : ringR * 0.88;
            ctx.beginPath();
            ctx.moveTo(
              horizonX + Math.cos(ang) * rIn,
              clockCenterY + Math.sin(ang) * rIn
            );
            ctx.lineTo(
              horizonX + Math.cos(ang) * ringR,
              clockCenterY + Math.sin(ang) * ringR
            );
            ctx.strokeStyle = rgba(hexToRgb(h === 0 ? '#2ceeff' : '#18f2a2'), clockAlpha * 1.4);
            ctx.lineWidth = h === 0 ? 3 : 1.5;
            ctx.stroke();
          }
        }
      }

      // P5 Shibuya Curved Landmark Tower Silhouette (eraFloat > 3.3)
      if (eraFloat >= 3.3) {
        const weight = Math.min(1, (eraFloat - 3.3) / 0.7);
        const cx = horizonX + 76;
        ctx.fillStyle = rgba(pal.building, 0.55 * weight);
        ctx.fillRect(cx - 20, horizonY - 135, 40, 145);
        ctx.beginPath();
        ctx.arc(cx, horizonY - 135, 20, Math.PI, 0);
        ctx.fill();
        ctx.strokeStyle = rgba(pal.windowLit, 0.55 * weight);
        ctx.lineWidth = 2;
        ctx.strokeRect(cx - 12, horizonY - 115, 24, 58);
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

      // 1. Sky Gradient Backdrop (horizon sits lower to showcase towering architecture)
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, rgba(pal.skyTop, 1));
      skyGrad.addColorStop(0.68, rgba(pal.skyBottom, 1));
      skyGrad.addColorStop(1, rgba(pal.road, 1));
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Horizon City Glow & Distant Skyline Silhouette
      const glowRadius = Math.max(width, height) * 0.45;
      const portalGlow = ctx.createRadialGradient(
        portalX,
        portalY,
        6,
        portalX,
        portalY,
        glowRadius
      );
      portalGlow.addColorStop(0, rgba(pal.rail, 0.36));
      portalGlow.addColorStop(0.38, rgba(pal.windowLit, 0.14));
      portalGlow.addColorStop(1, rgba(pal.skyBottom, 0));
      ctx.fillStyle = portalGlow;
      ctx.fillRect(0, 0, width, height);

      drawHorizonSkyline(portalX, portalY, pal, eraFloat, darkBlend);

      // 3. Curved Low-Angle 3D City Street, Sidewalks & Center Road Markings (wy = +38)
      const floorY = 38;
      const nearZ = camZ + 14;
      const FLOOR_SEGMENTS = 28;
      const floorZs: number[] = [];
      for (let i = 0; i <= FLOOR_SEGMENTS; i++) {
        const u = i / FLOOR_SEGMENTS;
        floorZs.push(nearZ + (farZ - nearZ) * u * u);
      }

      // Outer Sidewalk Plane (-350..+350)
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
      ctx.fillStyle = rgba(pal.sidewalk, 0.94);
      ctx.fill();

      // Inner Asphalt Avenue (-108..+108)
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
      ctx.fillStyle = rgba(pal.road, 0.96);
      ctx.fill();

      // Street Curbs & Sidewalk Lines
      for (const rx of [-152, -108, 108, 152]) {
        const isCurb = Math.abs(rx) === 108;
        ctx.beginPath();
        for (let i = 0; i < floorZs.length; i++) {
          const pt = project(rx, floorY, floorZs[i]);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = isCurb ? rgba(pal.rail, 0.78) : rgba(pal.accent, 0.28);
        ctx.lineWidth = isCurb ? 2.6 : 1.1;
        ctx.stroke();
      }

      // Dashed Road Centerline & Sidewalk Slab Dividers
      const firstTile = Math.ceil((camZ + 14) / TILE_STEP) * TILE_STEP;
      for (let tz = firstTile; tz < farZ; tz += TILE_STEP) {
        const fog = 1 - (tz - camZ) / DRAW_DIST;
        if (fog <= 0.02) continue;

        // Sidewalk joint lines left & right
        for (const [sx0, sx1] of [
          [-260, -108],
          [108, 260],
        ]) {
          const a = project(sx0, floorY, tz);
          const b = project(sx1, floorY, tz);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = rgba(pal.accent, fog * 0.22);
          ctx.lineWidth = Math.max(0.8, fog * 1.4);
          ctx.stroke();
        }

        // Dashed center lane divider
        const dashStart = project(0, floorY, tz);
        const dashEnd = project(0, floorY, Math.min(farZ, tz + 7.5));
        ctx.beginPath();
        ctx.moveTo(dashStart.x, dashStart.y);
        ctx.lineTo(dashEnd.x, dashEnd.y);
        ctx.strokeStyle = rgba(pal.rail, fog * 0.72);
        ctx.lineWidth = Math.max(1.2, fog * 2.8);
        ctx.stroke();
      }

      // Destination Crosswalks (with extra wide Shibuya Scramble at P5)
      for (const cw of MILESTONE_CROSSWALKS) {
        const dz = cw.z - camZ;
        if (dz <= 14 || dz >= DRAW_DIST) continue;
        const fog = Math.max(0, Math.min(1, 1 - dz / DRAW_DIST));
        const stripeRgb = lerpRgb(hexToRgb(cw.dayHex), hexToRgb(cw.darkHex), darkBlend);
        const depthSpan = cw.isScramble ? 13 : 8;

        for (let lx = -92; lx <= 80; lx += 24) {
          const fl = project(lx, floorY, cw.z);
          const fr = project(lx + 12, floorY, cw.z);
          const br = project(lx + 12, floorY, cw.z + depthSpan);
          const bl = project(lx, floorY, cw.z + depthSpan);
          fillQuad(ctx, fl, fr, br, bl, rgba(stripeRgb, fog * 0.72));
        }
      }

      // 4. Far-to-Near 3D Extruded City Buildings, Lit Windows, Utility Lines & Neon Signage
      for (let i = cityBlocks.length - 1; i >= 0; i--) {
        const blk = cityBlocks[i];
        const dz = blk.z - camZ;
        if (dz <= 14 || dz > DRAW_DIST) continue;

        const fog = Math.max(0, Math.min(1, 1 - dz / DRAW_DIST));
        if (fog <= 0.02) continue;

        const bPal = samplePalette(blk.cityFloat, darkBlend);
        const zFront = blk.z;
        const zBack = blk.z + blk.depth;
        const innerX = blk.side * blk.setback;
        const outerX = blk.side * (blk.setback + blk.width);
        const topY = floorY - blk.height;

        // Overhead city transit / power lines soaring overhead across avenue
        if (blk.hasOverheadSpan) {
          if (blk.cityFloat >= 1.55 && blk.cityFloat < 2.55) {
            // Tatsumi Port Island overhead monorail beam high above street
            const mlBot = project(-132, -112, zFront);
            const mlTop = project(-132, -128, zFront);
            const mrTop = project(132, -128, zFront);
            const mrBot = project(132, -112, zFront);
            fillQuad(
              ctx,
              mlBot,
              mlTop,
              mrTop,
              mrBot,
              rgba(bPal.buildingSide, fog * 0.85),
              rgba(bPal.rail, fog * 0.6),
              Math.max(1, fog * 1.8)
            );
          } else if (blk.cityFloat >= 2.55 && blk.cityFloat < 3.45) {
            // Inaba sagging overhead power lines
            const wireMidY = -94;
            const wl = project(-124, -108, zFront);
            const wm = project(0, wireMidY, zFront);
            const wr = project(124, -108, zFront);
            ctx.beginPath();
            ctx.moveTo(wl.x, wl.y);
            ctx.quadraticCurveTo(wm.x, wm.y, wr.x, wr.y);
            ctx.strokeStyle = rgba(bPal.accent, fog * 0.52);
            ctx.lineWidth = Math.max(0.8, fog * 1.6);
            ctx.stroke();
          } else if (blk.cityFloat >= 3.45) {
            // Shibuya elevated rail viaduct girder high overhead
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
              rgba(bPal.buildingSide, fog * 0.9),
              rgba(bPal.windowLit, fog * 0.5),
              Math.max(1, fog * 2)
            );
          }
        }

        // Inner street-facing wall (facing avenue)
        const sFrontBot = project(innerX, floorY, zFront);
        const sFrontTop = project(innerX, topY, zFront);
        const sBackTop = project(innerX, topY, zBack);
        const sBackBot = project(innerX, floorY, zBack);

        fillQuad(
          ctx,
          sFrontBot,
          sFrontTop,
          sBackTop,
          sBackBot,
          rgba(bPal.buildingSide, fog * 0.94),
          rgba(bPal.accent, fog * 0.45),
          Math.max(0.8, fog * 1.5)
        );

        // Front-facing facade
        const fInBot = sFrontBot;
        const fInTop = sFrontTop;
        const fOutTop = project(outerX, topY, zFront);
        const fOutBot = project(outerX, floorY, zFront);

        fillQuad(
          ctx,
          fInBot,
          fInTop,
          fOutTop,
          fOutBot,
          rgba(bPal.building, fog * 0.94),
          rgba(bPal.rail, fog * 0.55),
          Math.max(0.9, fog * 1.8)
        );

        // Deterministic lit windows across front facade
        const winAlpha = darkBlend > 0.2 ? fog * (0.45 + 0.4 * darkBlend) : fog * 0.42;
        for (let r = 0; r < blk.winRows; r++) {
          const wyTop = topY + 12 + r * ((blk.height - 26) / blk.winRows);
          const wyBot = wyTop + 10;
          if (wyBot >= floorY - 8) continue;

          for (let c = 0; c < blk.winCols; c++) {
            const bit = (blk.litMask >> ((r * 3 + c) % 15)) & 1;
            const u0 = 0.14 + (c / blk.winCols) * 0.74;
            const u1 = u0 + 0.46 / blk.winCols;
            const wx0 = innerX + (outerX - innerX) * u0;
            const wx1 = innerX + (outerX - innerX) * u1;
            const wp1 = project(wx0, wyBot, zFront);
            const wp2 = project(wx0, wyTop, zFront);
            const wp3 = project(wx1, wyTop, zFront);
            const wp4 = project(wx1, wyBot, zFront);
            fillQuad(
              ctx,
              wp1,
              wp2,
              wp3,
              wp4,
              rgba(bit ? bPal.windowLit : bPal.buildingSide, bit ? winAlpha : fog * 0.35)
            );
          }
        }

        // City-specific architectural features
        if (blk.cityFloat < 0.7 && blk.hasLandmarkProp) {
          // Mikage-cho: Rooftop water tank
          const tankX = (innerX + outerX) * 0.5;
          const t1 = project(tankX - 10, topY, zFront);
          const t2 = project(tankX - 10, topY - 14, zFront);
          const t3 = project(tankX + 10, topY - 14, zFront);
          const t4 = project(tankX + 10, topY, zFront);
          fillQuad(
            ctx,
            t1,
            t2,
            t3,
            t4,
            rgba(bPal.buildingSide, fog * 0.9),
            rgba(bPal.rail, fog * 0.5)
          );
        } else if (blk.cityFloat >= 0.7 && blk.cityFloat < 1.55 && blk.hasLandmarkProp) {
          // Sumaru City: Stepped Art-Deco crown pediment
          const c1 = project(innerX + blk.side * 8, topY, zFront);
          const c2 = project(innerX + blk.side * 8, topY - 18, zFront);
          const c3 = project(outerX - blk.side * 8, topY - 18, zFront);
          const c4 = project(outerX - blk.side * 8, topY, zFront);
          fillQuad(
            ctx,
            c1,
            c2,
            c3,
            c4,
            rgba(bPal.building, fog * 0.95),
            rgba(bPal.rail, fog * 0.75)
          );
        } else if (blk.cityFloat >= 2.55 && blk.cityFloat < 3.45) {
          // Inaba: Pitched gabled roof + shopfront awning + roadside utility pole
          const ridgeX = (innerX + outerX) * 0.5;
          const peak = project(ridgeX, topY - 26, zFront);
          ctx.beginPath();
          ctx.moveTo(fInTop.x, fInTop.y);
          ctx.lineTo(peak.x, peak.y);
          ctx.lineTo(fOutTop.x, fOutTop.y);
          ctx.closePath();
          ctx.fillStyle = rgba(bPal.buildingSide, fog * 0.92);
          ctx.fill();
          ctx.strokeStyle = rgba(bPal.accent, fog * 0.6);
          ctx.lineWidth = Math.max(0.8, fog * 1.4);
          ctx.stroke();

          // Ground-floor awning trim
          const awL = project(innerX - blk.side * 6, floorY - 24, zFront);
          const awR = project(outerX, floorY - 24, zFront);
          const awB = project(outerX, floorY - 18, zFront);
          const awLB = project(innerX - blk.side * 6, floorY - 18, zFront);
          fillQuad(ctx, awL, awR, awB, awLB, rgba(bPal.rail, fog * 0.78));

          // Utility pole on curb
          if (blk.hasLandmarkProp) {
            const poleX = blk.side * 124;
            const pBot = project(poleX, floorY, zFront);
            const pTop = project(poleX, -118, zFront);
            ctx.beginPath();
            ctx.moveTo(pBot.x, pBot.y);
            ctx.lineTo(pTop.x, pTop.y);
            ctx.strokeStyle = rgba(bPal.accent, fog * 0.72);
            ctx.lineWidth = Math.max(1.2, fog * 3.4);
            ctx.stroke();
          }
        } else if (blk.cityFloat >= 3.45 && blk.hasLandmarkProp) {
          // Shibuya: Protruding vertical neon billboard overhanging sidewalk
          const signXIn = innerX - blk.side * 22;
          const signXOut = innerX - blk.side * 3;
          const sb1 = project(signXIn, floorY - 38, zFront);
          const sb2 = project(signXIn, topY + 28, zFront);
          const sb3 = project(signXOut, topY + 28, zFront);
          const sb4 = project(signXOut, floorY - 38, zFront);
          fillQuad(
            ctx,
            sb1,
            sb2,
            sb3,
            sb4,
            rgba(bPal.windowLit, fog * (darkBlend > 0.2 ? 0.88 : 0.78)),
            rgba(bPal.rail, fog * 0.9),
            Math.max(1, fog * 1.8)
          );
        }

        // Streetlamp / Waterfront Bollard on curb along avenues
        if (blk.hasLandmarkProp && !(blk.cityFloat >= 2.55 && blk.cityFloat < 3.45)) {
          const lampX = blk.side * 114;
          const lBot = project(lampX, floorY, zFront);
          const lTop = project(lampX, floorY - 64, zFront);
          ctx.beginPath();
          ctx.moveTo(lBot.x, lBot.y);
          ctx.lineTo(lTop.x, lTop.y);
          ctx.strokeStyle = rgba(bPal.accent, fog * 0.55);
          ctx.lineWidth = Math.max(1, fog * 2.2);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(lTop.x, lTop.y, Math.max(1.5, fog * 4.2), 0, Math.PI * 2);
          ctx.fillStyle = rgba(bPal.windowLit, fog * 0.9);
          ctx.fill();
        }
      }

      // 5. 3D Atmospheric City Sparks / Lights Drifting Overhead
      for (const s of sparks) {
        const relZ =
          (((s.zOffset - (camZ % DRAW_DIST) - timeSec * 14) % DRAW_DIST) + DRAW_DIST) %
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
        ctx.arc(p.x, p.y, Math.max(1, s.size * (focal / relZ) * 0.06), 0, Math.PI * 2);
        ctx.fillStyle = rgba(pal.particle, fog * 0.65);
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
