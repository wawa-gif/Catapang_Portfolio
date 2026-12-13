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

const MILESTONE_GATES = PERSONA_ERAS.map((era, idx) => ({
  z: idx * 120 + 22,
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
  floor: RGB;
  rail: RGB;
  accent: RGB;
  frame: RGB;
  particle: RGB;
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

const LIGHT_PALETTES: WorldPalette[] = [
  // P1 Real World — Cool Daylight Slate & Emerald-Teal
  {
    skyTop: hexToRgb('#dce6f5'),
    skyBottom: hexToRgb('#edf2fc'),
    floor: hexToRgb('#cfd9eb'),
    rail: hexToRgb('#0d9488'),
    accent: hexToRgb('#3b4b7a'),
    frame: hexToRgb('#1e293b'),
    particle: hexToRgb('#0d9488'),
  },
  // P2 Sumaru Day — Warm Parchment, Burgundy & Antique Gold
  {
    skyTop: hexToRgb('#f8f1e1'),
    skyBottom: hexToRgb('#f1e4c9'),
    floor: hexToRgb('#e3cfa8'),
    rail: hexToRgb('#b45309'),
    accent: hexToRgb('#9f1239'),
    frame: hexToRgb('#4a1427'),
    particle: hexToRgb('#b45309'),
  },
  // P3 After School — Radiant Cobalt & Crisp White
  {
    skyTop: hexToRgb('#1d4ed8'),
    skyBottom: hexToRgb('#0a24a8'),
    floor: hexToRgb('#092399'),
    rail: hexToRgb('#38e8ff'),
    accent: hexToRgb('#bae6fd'),
    frame: hexToRgb('#ffffff'),
    particle: hexToRgb('#bae6fd'),
  },
  // P4 Sunny Day — Canary Yellow & Ink Black
  {
    skyTop: hexToRgb('#f0c400'),
    skyBottom: hexToRgb('#ffe600'),
    floor: hexToRgb('#e2b400'),
    rail: hexToRgb('#0a0a0c'),
    accent: hexToRgb('#ffffff'),
    frame: hexToRgb('#0a0a0c'),
    particle: hexToRgb('#0a0a0c'),
  },
  // P5 Shibuya Day — High-Contrast Editorial Off-White & Crimson
  {
    skyTop: hexToRgb('#eae4da'),
    skyBottom: hexToRgb('#f7f4ed'),
    floor: hexToRgb('#dcd5ca'),
    rail: hexToRgb('#e60012'),
    accent: hexToRgb('#111116'),
    frame: hexToRgb('#141418'),
    particle: hexToRgb('#e60012'),
  },
];

const DARK_PALETTES: WorldPalette[] = [
  // P1 Alternate Realm — Cyber-Occult Obsidian & Phosphor Teal
  {
    skyTop: hexToRgb('#0b0818'),
    skyBottom: hexToRgb('#171230'),
    floor: hexToRgb('#100c24'),
    rail: hexToRgb('#38f2c8'),
    accent: hexToRgb('#9aa8d6'),
    frame: hexToRgb('#38f2c8'),
    particle: hexToRgb('#38f2c8'),
  },
  // P2 Velvet Abyss — Burgundy Noir, Crimson & Gold
  {
    skyTop: hexToRgb('#140610'),
    skyBottom: hexToRgb('#240c1d'),
    floor: hexToRgb('#1a0816'),
    rail: hexToRgb('#e6b84c'),
    accent: hexToRgb('#c41e3a'),
    frame: hexToRgb('#e6b84c'),
    particle: hexToRgb('#ffd25a'),
  },
  // P3 Dark Hour (00:00) — Eerie Midnight Emerald & Cold Cyan
  {
    skyTop: hexToRgb('#020a08'),
    skyBottom: hexToRgb('#041a13'),
    floor: hexToRgb('#02120d'),
    rail: hexToRgb('#18f2a2'),
    accent: hexToRgb('#2ceeff'),
    frame: hexToRgb('#18f2a2'),
    particle: hexToRgb('#6efcd0'),
  },
  // P4 Midnight TV — Foggy Pitch-Navy Static & Glowing Yellow
  {
    skyTop: hexToRgb('#07090f'),
    skyBottom: hexToRgb('#0e131e'),
    floor: hexToRgb('#080b12'),
    rail: hexToRgb('#ffe600'),
    accent: hexToRgb('#64748b'),
    frame: hexToRgb('#ffe600'),
    particle: hexToRgb('#ffe600'),
  },
  // P5 Metaverse — Phantom Thieves Crimson & Pitch Black
  {
    skyTop: hexToRgb('#6b0009'),
    skyBottom: hexToRgb('#c40014'),
    floor: hexToRgb('#4a0006'),
    rail: hexToRgb('#ffffff'),
    accent: hexToRgb('#08080a'),
    frame: hexToRgb('#ffffff'),
    particle: hexToRgb('#ffffff'),
  },
];

function lerpPalette(a: WorldPalette, b: WorldPalette, t: number): WorldPalette {
  return {
    skyTop: lerpRgb(a.skyTop, b.skyTop, t),
    skyBottom: lerpRgb(a.skyBottom, b.skyBottom, t),
    floor: lerpRgb(a.floor, b.floor, t),
    rail: lerpRgb(a.rail, b.rail, t),
    accent: lerpRgb(a.accent, b.accent, t),
    frame: lerpRgb(a.frame, b.frame, t),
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
    const DRAW_DIST = 235;
    const PORTAL_STEP = 26;
    const TILE_STEP = 16;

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

    const sparks = Array.from({ length: 48 }, (_, i) => ({
      x: (((i * 67 + 19) % 200) - 100) * 1.45,
      y: (((i * 43 + 11) % 160) - 85) * 1.0,
      zOffset: (i / 48) * DRAW_DIST,
      size: 1.4 + (i % 4) * 0.9,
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
      darkBlend += prefersReducedMotion || Math.abs(darkDiff) < 0.005 ? darkDiff : darkDiff * 0.14;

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
      const vpY = height * 0.46 - pitch + bobY;
      const focalBoost = prefersReducedMotion ? 0 : Math.min(vel * 6.5, 48);
      const focal = Math.min(width, height) * 0.72 + focalBoost;

      const camX = pathX(camZ);
      const camY = pathY(camZ);
      const camDX = pathDX(camZ);
      const camDY = pathDY(camZ);
      const curvature = pathDDX(camZ);

      const targetRoll = prefersReducedMotion
        ? 0
        : Math.max(-0.075, Math.min(0.075, curvature * step * 1.8));
      roll += (targetRoll - roll) * (prefersReducedMotion ? 1 : 0.14);
      const cosRoll = Math.cos(roll);
      const sinRoll = Math.sin(roll);

      const project = (wx: number, wy: number, wz: number) => {
        const dz = wz - camZ;
        const scale = focal / dz;
        const relX = wx + (pathX(wz) - camX - camDX * dz);
        const relY = wy + (pathY(wz) - camY - camDY * dz);
        const sx = relX * scale;
        const sy = relY * scale;
        return {
          x: vpX + sx * cosRoll - sy * sinRoll,
          y: vpY + sx * sinRoll + sy * cosRoll,
          scale,
          dz,
        };
      };

      const farZ = camZ + DRAW_DIST;
      const farCenter = project(0, 0, farZ);
      const portalX = farCenter.x;
      const portalY = farCenter.y;

      // 1. Sky / Void Backdrop Gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, rgba(pal.skyTop, 1));
      skyGrad.addColorStop(0.55, rgba(pal.skyBottom, 1));
      skyGrad.addColorStop(1, rgba(pal.floor, 1));
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Horizon Vanishing-Point Portal Glow anchored to the curve ahead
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
      portalGlow.addColorStop(0.35, rgba(pal.accent, 0.14));
      portalGlow.addColorStop(1, rgba(pal.skyBottom, 0));
      ctx.fillStyle = portalGlow;
      ctx.fillRect(0, 0, width, height);

      // 2b. Persona 3 Dark Hour Midnight 12-Tick Clock Ring when Dark Mode is active around Section 03
      if (darkBlend > 0.08 && eraFloat > 1.35 && eraFloat < 2.65) {
        const proximity = 1 - Math.min(1, Math.abs(eraFloat - 2.0) / 0.65);
        const clockAlpha = darkBlend * proximity * 0.32;
        if (clockAlpha > 0.01) {
          const ringR = Math.min(width, height) * 0.22;
          ctx.save();
          ctx.beginPath();
          ctx.arc(portalX, portalY, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = rgba(hexToRgb('#18f2a2'), clockAlpha);
          ctx.lineWidth = 2;
          ctx.stroke();

          for (let h = 0; h < 12; h++) {
            const ang = (h / 12) * Math.PI * 2 - Math.PI / 2;
            const rIn = h === 0 ? ringR * 0.82 : ringR * 0.88;
            ctx.beginPath();
            ctx.moveTo(portalX + Math.cos(ang) * rIn, portalY + Math.sin(ang) * rIn);
            ctx.lineTo(portalX + Math.cos(ang) * ringR, portalY + Math.sin(ang) * ringR);
            ctx.strokeStyle = rgba(hexToRgb(h === 0 ? '#2ceeff' : '#18f2a2'), clockAlpha * 1.4);
            ctx.lineWidth = h === 0 ? 3 : 1.5;
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      // 3. Curved 3D Floor Plane & Spline Walkway Rails (wy = +92)
      const floorY = 92;
      const nearZ = camZ + 2.5;
      const FLOOR_SEGMENTS = 28;
      const floorZs: number[] = [];
      for (let i = 0; i <= FLOOR_SEGMENTS; i++) {
        const u = i / FLOOR_SEGMENTS;
        floorZs.push(nearZ + (farZ - nearZ) * u * u);
      }

      ctx.beginPath();
      for (let i = 0; i < floorZs.length; i++) {
        const pt = project(-360, floorY, floorZs[i]);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      for (let i = floorZs.length - 1; i >= 0; i--) {
        const pt = project(360, floorY, floorZs[i]);
        ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
      ctx.fillStyle = rgba(pal.floor, 0.92);
      ctx.fill();

      // Perspective Longitudinal Curved Floor Rails
      const railXs = [-160, -105, -52, 0, 52, 105, 160];
      for (const rx of railXs) {
        const isMainRail = Math.abs(rx) === 105;
        ctx.beginPath();
        for (let i = 0; i < floorZs.length; i++) {
          const pt = project(rx, floorY, floorZs[i]);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = isMainRail ? rgba(pal.rail, 0.72) : rgba(pal.accent, 0.24);
        ctx.lineWidth = isMainRail ? 2.6 : 1.1;
        ctx.stroke();
      }

      // Cross Floor Grid Lines & Forward Walkway Chevrons
      const firstTile = Math.ceil((camZ + 4) / TILE_STEP) * TILE_STEP;
      for (let tz = firstTile; tz < farZ; tz += TILE_STEP) {
        const fog = 1 - (tz - camZ) / DRAW_DIST;
        if (fog <= 0) continue;

        const leftPt = project(-175, floorY, tz);
        const rightPt = project(175, floorY, tz);
        ctx.beginPath();
        ctx.moveTo(leftPt.x, leftPt.y);
        ctx.lineTo(rightPt.x, rightPt.y);
        ctx.strokeStyle = rgba(pal.accent, fog * 0.25);
        ctx.lineWidth = Math.max(0.8, fog * 1.6);
        ctx.stroke();

        // Center-path directional floor chevron pointing forward
        const chevBackL = project(-30, floorY, tz - 3.5);
        const chevTip = project(0, floorY, tz + 4.5);
        const chevBackR = project(30, floorY, tz - 3.5);
        ctx.beginPath();
        ctx.moveTo(chevBackL.x, chevBackL.y);
        ctx.lineTo(chevTip.x, chevTip.y);
        ctx.lineTo(chevBackR.x, chevBackR.y);
        ctx.strokeStyle = rgba(pal.rail, fog * 0.55);
        ctx.lineWidth = Math.max(1, fog * 2.2);
        ctx.stroke();
      }

      // 4. Painter's-Algorithm Far-to-Near 3D Corridor Arches & Era Props
      const firstPortal = Math.floor((camZ + DRAW_DIST) / PORTAL_STEP) * PORTAL_STEP;
      for (let pz = firstPortal; pz > camZ + 4; pz -= PORTAL_STEP) {
        const dz = pz - camZ;
        const fog = Math.max(0, Math.min(1, 1 - dz / DRAW_DIST));
        if (fog <= 0.02) continue;

        const portalEra = (pz / MAX_Z) * 4;
        const pPal = samplePalette(portalEra, darkBlend);

        // Tilted Palace frame angle in Persona 5 section
        const p5Tilt = portalEra > 3.2 ? ((pz / PORTAL_STEP) % 2 === 0 ? 10 : -10) : 0;

        const tl = project(-122 + p5Tilt, -96, pz);
        const tr = project(122 + p5Tilt, -96, pz);
        const br = project(122, floorY, pz);
        const bl = project(-122, floorY, pz);

        // Outer Structural Corridor Frame
        ctx.beginPath();
        ctx.moveTo(bl.x, bl.y);
        ctx.lineTo(tl.x, tl.y);
        ctx.lineTo(tr.x, tr.y);
        ctx.lineTo(br.x, br.y);
        ctx.strokeStyle = rgba(pPal.frame, fog * 0.78);
        ctx.lineWidth = Math.max(1.2, fog * 4.5);
        ctx.stroke();

        // Inner Highlight Trim (Double-gate P1/P2, Cyan glow P3, Black/White P4/P5)
        const itl = project(-112 + p5Tilt, -86, pz);
        const itr = project(112 + p5Tilt, -86, pz);
        const ibr = project(112, floorY, pz);
        const ibl = project(-112, floorY, pz);

        ctx.beginPath();
        ctx.moveTo(ibl.x, ibl.y);
        ctx.lineTo(itl.x, itl.y);
        ctx.lineTo(itr.x, itr.y);
        ctx.lineTo(ibr.x, ibr.y);
        ctx.strokeStyle = rgba(
          portalEra > 3.2 && darkBlend > 0.35 ? hexToRgb('#ff2438') : pPal.rail,
          fog * (portalEra > 3.2 && darkBlend > 0.35 ? 0.68 : 0.45)
        );
        ctx.lineWidth = Math.max(0.8, fog * 2.0);
        ctx.stroke();

        // Section-Specific 3D Side Wall Props
        if (portalEra >= 2.55 && portalEra <= 3.55) {
          // Floating 3D TV Screens flanking the path (eerie Midnight TV glow in Dark Mode)
          const tvSide = (Math.round(pz / PORTAL_STEP) % 2 === 0 ? -1 : 1) * 144;
          const tvTopL = project(tvSide - 22, -28, pz);
          const tvTopR = project(tvSide + 22, -28, pz);
          const tvBotR = project(tvSide + 22, 16, pz);
          const tvBotL = project(tvSide - 22, 16, pz);

          ctx.beginPath();
          ctx.moveTo(tvTopL.x, tvTopL.y);
          ctx.lineTo(tvTopR.x, tvTopR.y);
          ctx.lineTo(tvBotR.x, tvBotR.y);
          ctx.lineTo(tvBotL.x, tvBotL.y);
          ctx.closePath();
          ctx.fillStyle =
            darkBlend > 0.25
              ? rgba(hexToRgb('#ffe600'), fog * 0.26 * darkBlend)
              : rgba(pPal.frame, fog * 0.85);
          ctx.fill();
          ctx.strokeStyle = rgba(darkBlend > 0.25 ? pPal.rail : pPal.accent, fog * 0.78);
          ctx.lineWidth = Math.max(1, fog * 2);
          ctx.stroke();
        } else if (portalEra >= 1.55 && portalEra < 2.55) {
          // Tall Side Light Pylons
          for (const side of [-112, 112]) {
            const topP = project(side, -65, pz);
            const botP = project(side, floorY - 12, pz);
            ctx.beginPath();
            ctx.moveTo(topP.x, topP.y);
            ctx.lineTo(botP.x, botP.y);
            ctx.strokeStyle = rgba(pPal.rail, fog * 0.65);
            ctx.lineWidth = Math.max(1.5, fog * 5);
            ctx.stroke();
          }
        }
      }

      // 4b. Glowing Section Milestone Gateways along Z
      for (const gate of MILESTONE_GATES) {
        const dz = gate.z - camZ;
        if (dz <= 4 || dz >= DRAW_DIST) continue;
        const fog = Math.max(0, Math.min(1, 1 - dz / DRAW_DIST));
        const rgb = lerpRgb(hexToRgb(gate.dayHex), hexToRgb(gate.darkHex), darkBlend);

        const gbl = project(-132, floorY, gate.z);
        const gtl = project(-132, -106, gate.z);
        const gtr = project(132, -106, gate.z);
        const gbr = project(132, floorY, gate.z);

        ctx.beginPath();
        ctx.moveTo(gbl.x, gbl.y);
        ctx.lineTo(gtl.x, gtl.y);
        ctx.lineTo(gtr.x, gtr.y);
        ctx.lineTo(gbr.x, gbr.y);
        ctx.strokeStyle = rgba(rgb, fog * 0.88);
        ctx.lineWidth = Math.max(1.8, fog * 5.2);
        ctx.stroke();

        // Top Portal Diamond Marker & Numeral
        const badgeCenter = project(0, -106, gate.z);
        const r = Math.max(4, (focal / dz) * 6.5);
        ctx.beginPath();
        ctx.moveTo(badgeCenter.x, badgeCenter.y - r);
        ctx.lineTo(badgeCenter.x + r, badgeCenter.y);
        ctx.lineTo(badgeCenter.x, badgeCenter.y + r);
        ctx.lineTo(badgeCenter.x - r, badgeCenter.y);
        ctx.closePath();
        ctx.fillStyle = rgba(rgb, fog * 0.9);
        ctx.fill();
      }

      // 5. 3D Depth Particles Drifting Through Space
      for (const s of sparks) {
        const relZ = (((s.zOffset - (camZ % DRAW_DIST) - timeSec * 14) % DRAW_DIST) + DRAW_DIST) % DRAW_DIST;
        if (relZ < 5) continue;
        const wz = camZ + relZ;
        const p = project(
          s.x + Math.sin(timeSec + s.phase) * 6,
          s.y + Math.cos(timeSec * 0.8 + s.phase) * 5,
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
