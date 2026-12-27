'use client';

import { EraId } from '@/lib/portfolio-data';
import PersonaPath3D from './PersonaPath3D';

export default function PersonaBackdrop({
  activeEra,
  isDark,
}: {
  activeEra: EraId;
  isDark: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-colors duration-500 ${
        isDark ? 'bg-[#080c14]' : 'bg-[#dbe6f4]'
      }`}
    >
      {/* Realistic Low-Angle Atmospheric 3D Cityscapes Across All 5 Worlds */}
      <PersonaPath3D activeEra={activeEra} isDark={isDark} />

      {/* Subtle atmospheric texture hints (kept restrained so realistic cities stay crisp) */}
      <div
        className={`p1-crt absolute inset-0 transition-opacity duration-500 ${
          activeEra === 'p1' && isDark ? 'opacity-25' : 'opacity-0'
        }`}
      />

      {/* About Dark Hour subtle emerald atmospheric vignette */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          activeEra === 'p3' && isDark ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(24, 242, 162, 0.06) 0%, rgba(2, 12, 9, 0.42) 82%)',
        }}
      />

      {/* Experience subtle nocturnal scanline hint */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          activeEra === 'p4' ? (isDark ? 'opacity-20' : 'opacity-0') : 'opacity-0'
        }`}
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, rgba(10, 12, 18, 0.25) 0px, rgba(10, 12, 18, 0.25) 1px, transparent 1px, transparent 5px)',
        }}
      />

      {/* Contact subtle cinematic edge vignette */}
      <div
        className={`p5-halftone absolute inset-0 transition-opacity duration-500 ${
          activeEra === 'p5' ? (isDark ? 'opacity-15' : 'opacity-5') : 'opacity-0'
        }`}
      />
    </div>
  );
}
