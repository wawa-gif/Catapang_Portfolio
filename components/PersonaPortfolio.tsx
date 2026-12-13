'use client';

import { useEffect, useState } from 'react';
import { EraId, PERSONA_ERAS } from '@/lib/portfolio-data';
import Era1Hero from './Era1Hero';
import Era2Projects from './Era2Projects';
import Era3About from './Era3About';
import Era4Experience from './Era4Experience';
import Era5Contact from './Era5Contact';
import PersonaBackdrop from './PersonaBackdrop';
import PersonaHeader from './PersonaHeader';

function EraTransitionDivider({
  fromNumeral,
  toNumeral,
  toLabel,
  lightText = true,
}: {
  fromNumeral: string;
  toNumeral: string;
  toLabel: string;
  lightText?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2 sm:px-6 lg:px-10"
    >
      <div
        className={`h-px flex-1 ${lightText ? 'bg-white/25' : 'bg-[#0a0a0c]/30'}`}
      />
      <span
        className={`font-mono text-[0.68rem] font-bold uppercase tracking-[0.28em] ${
          lightText ? 'text-white/75' : 'text-[#0a0a0c]/80'
        }`}
      >
        ERA {fromNumeral} → ERA {toNumeral} // {toLabel}
      </span>
      <div
        className={`h-px flex-1 ${lightText ? 'bg-white/25' : 'bg-[#0a0a0c]/30'}`}
      />
    </div>
  );
}

export default function PersonaPortfolio() {
  const [activeEra, setActiveEra] = useState<EraId>('p1');

  useEffect(() => {
    const updateActiveEra = () => {
      const viewportMid = window.innerHeight * 0.45;
      let matched: EraId = 'p1';

      for (const era of PERSONA_ERAS) {
        const el = document.getElementById(era.sectionId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMid && rect.bottom >= viewportMid * 0.4) {
          matched = era.id;
        }
      }

      setActiveEra(matched);
    };

    updateActiveEra();
    window.addEventListener('scroll', updateActiveEra, { passive: true });
    window.addEventListener('resize', updateActiveEra, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveEra);
      window.removeEventListener('resize', updateActiveEra);
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <PersonaBackdrop activeEra={activeEra} />
      <PersonaHeader activeEra={activeEra} />

      {/* Right-Edge Vertical Era Progress Rail */}
      <aside
        aria-label="Persona Era Progress"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        {PERSONA_ERAS.map((era) => {
          const isActive = era.id === activeEra;
          const isYellowBg = activeEra === 'p4';
          return (
            <a
              key={era.id}
              href={`#${era.sectionId}`}
              className="group flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              title={`${era.gameLabel} — ${era.navLabel}`}
            >
              <span
                className={`font-mono text-[0.65rem] font-bold uppercase tracking-widest transition-opacity ${
                  isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-90'
                } ${isYellowBg ? 'text-[#0a0a0c]' : 'text-white'}`}
              >
                {era.numeral}
              </span>
              <span
                className={`h-3 w-3 rotate-45 border-2 transition-all ${
                  isActive ? 'scale-125' : 'scale-90 opacity-65 group-hover:opacity-100'
                } ${isYellowBg ? 'border-[#0a0a0c]' : 'border-white'}`}
                style={{
                  backgroundColor: isActive ? era.accentHex : 'transparent',
                }}
              />
            </a>
          );
        })}
      </aside>

      <main className="relative z-10">
        <Era1Hero />
        <EraTransitionDivider fromNumeral="I" toNumeral="II" toLabel="PERSONA 2" />
        <Era2Projects />
        <EraTransitionDivider fromNumeral="II" toNumeral="III" toLabel="PERSONA 3 RELOAD" />
        <Era3About />
        <EraTransitionDivider
          fromNumeral="III"
          toNumeral="IV"
          toLabel="PERSONA 4 GOLDEN"
          lightText={activeEra !== 'p4'}
        />
        <Era4Experience />
        <EraTransitionDivider
          fromNumeral="IV"
          toNumeral="V"
          toLabel="PERSONA 5 ROYAL"
          lightText={activeEra !== 'p4'}
        />
        <Era5Contact />
      </main>
    </div>
  );
}
