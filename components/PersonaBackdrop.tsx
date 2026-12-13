'use client';

import { EraId } from '@/lib/portfolio-data';
import PersonaPath3D from './PersonaPath3D';

export default function PersonaBackdrop({ activeEra }: { activeEra: EraId }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0b0818]"
    >
      {/* Real-Time Interactive 3D Walkable Corridor Across All 5 Persona Worlds */}
      <PersonaPath3D activeEra={activeEra} />

      {/* Era I Subtle CRT Scanlines */}
      <div
        className={`p1-crt absolute inset-0 transition-opacity duration-500 ${
          activeEra === 'p1' ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Era IV Subtle Midnight Channel TV Scanlines */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          activeEra === 'p4' ? 'opacity-25' : 'opacity-0'
        }`}
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, rgba(10, 10, 12, 0.25) 0px, rgba(10, 10, 12, 0.25) 1px, transparent 1px, transparent 5px)',
        }}
      />

      {/* Era V Subtle Halftone Comic Edge Vignette */}
      <div
        className={`p5-halftone absolute inset-0 transition-opacity duration-500 ${
          activeEra === 'p5' ? 'opacity-45' : 'opacity-0'
        }`}
      />
    </div>
  );
}
