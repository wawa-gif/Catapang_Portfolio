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

const MILESTONE_GATES = PERSONA_ERAS.map((era, idx) => ({
  z: idx * 120 + 22,
  numeral: era.numeral,
  hex: era.accentHex,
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

const WORLD_PALETTES: WorldPalette[] = [
  // Persona 1 (1996) — Cyber-Occult Obsidian & Phosphor Teal
  {
    skyTop: hexToRgb('#0b0818'),
    skyBottom: hexToRgb('#171230'),
    floor: hexToRgb('#100c24'),
    rail: hexToRgb('#38f2c8'),
    accent: hexToRgb('#9aa8d6'),
    frame: hexToRgb('#38f2c8'),
    particle: hexToRgb('#38f2c8'),
  },
  // Persona 2 (1999) — Burgundy Noir, Crimson & Gold
  {
    skyTop: hexToRgb('#140610'),
    skyBottom: hexToRgb('#240c1d'),
    floor: hexToRgb('#1a0816'),
    rail: hexToRgb('#e6b84c'),
    accent: hexToRgb('#c41e3a'),
    frame: hexToRgb('#e6b84c'),
    particle: hexToRgb('#ffd25a'),
  },
  // Persona 3 Reload — Royal Cobalt & Electric Cyan
  {
    skyTop: hexToRgb('#0932d8'),
    skyBottom: hexToRgb('#04158a'),
    floor: hexToRgb('#051ea3'),
    rail: hexToRgb('#2ceeff'),
    accent: hexToRgb('#8af8ff'),
    frame: hexToRgb('#ffffff'),
    particle: hexToRgb('#8af8ff'),
  },
  // Persona 4 Golden — Midnight Channel Yellow & Jet Black
  {
    skyTop: hexToRgb('#e6b800'),
    skyBottom: hexToRgb('#ffe600'),
    floor: hexToRgb('#d9ab00'),
    rail: hexToRgb('#0a0a0c'),
    accent: hexToRgb('#ffffff'),
    frame: hexToRgb('#0a0a0c'),
    particle: hexToRgb('#0a0a0c'),
  },
  // Persona 5 Royal — Phantom Thieves Crimson & Black
  {
    skyTop: hexToRgb('#80000b'),
    skyBottom: hexToRgb('#d90416'),
    floor: hexToRgb('#610008'),
    rail: hexToRgb('#ffffff'),
    accent: hexToRgb('#08080a'),
    frame: hexToRgb('#08080a'),
    particle: hexToRgb('#ffffff'),
  },
];

function samplePalette(eraFloat: number): WorldPalette {
  const clamped = Math.max(0, Math.min(WORLD_PALETTES.length - 1, eraFloat));
  const idx = Math.floor(clamped);
  const nextIdx = Math.min(WORLD_PALETTES.length - 1, idx + 1);
  const t = clamped - idx;
  const a = WORLD_PALETTES[idx];
  const b = WORLD_PALETTES[nextIdx];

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

export default function PersonaPath3D({ activeEra }: { activeEra: EraId }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetZRef = useRef<number>(ERA_Z[activeEra]);
  const onEraSnapRef = useRef<(() => void) | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    targetZRef.current = ERA_Z[activeEra];
    onEraSnapRef.current?.();
  }, [activeEra]);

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

      yaw += (targetYaw - yaw) * 0.08;
      pitch += (targetPitch - pitch) * 0.08;

      const bobY = prefersReducedMotion
        ? 0
        : Math.sin(distanceWalked * 0.44) * Math.min(vel * 0.85, 6.5);
      const bobX = prefersReducedMotion
        ? 0
        : Math.cos(distanceWalked * 0.22) * Math.min(vel * 0.42, 3.2);

      const eraFloat = (camZ / MAX_Z) * 4;
      const pal = samplePalette(eraFloat);

      const vpX = width * 0.5 - yaw - bobX;
      const vpY = height * 0.46 - pitch + bobY;
      const focalBoost = prefersReducedMotion ? 0 : Math.min(vel * 6.5, 48);
      const focal = Math.min(width, height) * 0.72 + focalBoost;

      const project = (wx: number, wy: number, wz: number) => {
        const dz = wz - camZ;
        const scale = focal / dz;
        return {
          x: vpX + wx * scale,
          y: vpY + wy * scale,
          scale,
          dz,
        };
      };

      // 1. Sky / Void Backdrop Gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, rgba(pal.skyTop, 1));
      skyGrad.addColorStop(0.55, rgba(pal.skyBottom, 1));
      skyGrad.addColorStop(1, rgba(pal.floor, 1));
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Horizon Vanishing-Point Portal Glow
      const glowRadius = Math.max(width, height) * 0.45;
      const portalGlow = ctx.createRadialGradient(vpX, vpY, 6, vpX, vpY, glowRadius);
      portalGlow.addColorStop(0, rgba(pal.rail, 0.36));
      portalGlow.addColorStop(0.35, rgba(pal.accent, 0.14));
      portalGlow.addColorStop(1, rgba(pal.skyBottom, 0));
      ctx.fillStyle = portalGlow;
      ctx.fillRect(0, 0, width, height);

      // 3. 3D Floor Plane & Converging Walkway Rails (wy = +92)
      const floorY = 92;
      const farZ = camZ + DRAW_DIST;
      const nearZ = camZ + 2.5;

      const flFar = project(-360, floorY, farZ);
      const frFar = project(360, floorY, farZ);
      const flNear = project(-360, floorY, nearZ);
      const frNear = project(360, floorY, nearZ);

      ctx.beginPath();
      ctx.moveTo(flFar.x, flFar.y);
      ctx.lineTo(frFar.x, frFar.y);
      ctx.lineTo(frNear.x, frNear.y);
      ctx.lineTo(flNear.x, flNear.y);
      ctx.closePath();
      ctx.fillStyle = rgba(pal.floor, 0.92);
      ctx.fill();

      // Perspective Longitudinal Floor Rails
      const railXs = [-160, -105, -52, 0, 52, 105, 160];
      for (const rx of railXs) {
        const pFar = project(rx, floorY, farZ);
        const pNear = project(rx, floorY, nearZ);
        const isMainRail = Math.abs(rx) === 105;
        ctx.beginPath();
        ctx.moveTo(pFar.x, pFar.y);
        ctx.lineTo(pNear.x, pNear.y);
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
        const pPal = samplePalette(portalEra);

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
        ctx.strokeStyle = rgba(pPal.rail, fog * 0.45);
        ctx.lineWidth = Math.max(0.8, fog * 2.0);
        ctx.stroke();

        // Era-Specific 3D Side Wall Props
        if (portalEra >= 2.55 && portalEra <= 3.55) {
          // Persona 4 Midnight Channel: Floating 3D TV Screens flanking the path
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
          ctx.fillStyle = rgba(pPal.frame, fog * 0.85);
          ctx.fill();
          ctx.strokeStyle = rgba(pPal.accent, fog * 0.7);
          ctx.lineWidth = Math.max(1, fog * 2);
          ctx.stroke();
        } else if (portalEra >= 1.55 && portalEra < 2.55) {
          // Persona 3 Tartarus: Glowing Side Light Pylons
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

      // 4b. Glowing Era Milestone Gateways along Z
      for (const gate of MILESTONE_GATES) {
        const dz = gate.z - camZ;
        if (dz <= 4 || dz >= DRAW_DIST) continue;
        const fog = Math.max(0, Math.min(1, 1 - dz / DRAW_DIST));
        const rgb = hexToRgb(gate.hex);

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
        drawScene(0);
      };
      onEraSnapRef.current = snapAndDraw;
      const onResizeStatic = () => {
        resize();
        drawScene(0);
      };
      window.addEventListener('resize', onResizeStatic);
      return () => {
        onEraSnapRef.current = null;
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
      onEraSnapRef.current = null;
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
