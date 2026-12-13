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
        isDark ? 'bg-[#080612]' : 'bg-[#e8eef9]'
      }`}
    >
      {/* Real-Time Interactive 3D Walkable Corridor Across All 5 Worlds */}
      <PersonaPath3D activeEra={activeEra} isDark={isDark} />

      {/* Profile Subtle CRT Scanlines (stronger in Alternate Realm Dark Mode) */}
      <div
        className={`p1-crt absolute inset-0 transition-opacity duration-500 ${
          activeEra === 'p1' ? (isDark ? 'opacity-100' : 'opacity-20') : 'opacity-0'
        }`}
      />

      {/* About Dark Hour Emerald Atmosphere Vignette */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          activeEra === 'p3' && isDark ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(24, 242, 162, 0.08) 0%, rgba(2, 12, 9, 0.55) 78%)',
        }}
      />

      {/* Experience Subtle TV Static Scanlines (intensified in Midnight TV Dark Mode) */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          activeEra === 'p4' ? (isDark ? 'opacity-45' : 'opacity-15') : 'opacity-0'
        }`}
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, rgba(10, 10, 12, 0.3) 0px, rgba(10, 10, 12, 0.3) 1px, transparent 1px, transparent 5px)',
        }}
      />

      {/* Contact Subtle Comic Halftone Edge Vignette */}
      <div
        className={`p5-halftone absolute inset-0 transition-opacity duration-500 ${
          activeEra === 'p5' ? (isDark ? 'opacity-45' : 'opacity-20') : 'opacity-0'
        }`}
      />
    </div>
  );
}
