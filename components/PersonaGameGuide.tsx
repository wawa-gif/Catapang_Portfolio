'use client';

import {
  FiArrowDown,
  FiArrowUp,
  FiMoon,
  FiSun,
  FiVolume2,
  FiVolumeX,
} from 'react-icons/fi';
import { EraId, PERSONA_ERAS } from '@/lib/portfolio-data';

const GUIDE_THEMES_LIGHT: Record<EraId, string> = {
  p1: 'border-2 border-[#1e293b] bg-[#f8faff]/94 text-[#0f172a] shadow-[4px_4px_0_rgba(15,23,42,0.28)]',
  p2: 'p2-bevel border border-[#4a1427] bg-[#fffaf0]/96 text-[#1f0b14] shadow-[4px_4px_0_rgba(74,20,39,0.28)]',
  p3: 'p3-clip-slant-both border border-[#2ceeff]/60 bg-[#04158a]/92 text-white shadow-[5px_5px_0_#040712]',
  p4: 'border-[3px] border-[#0a0a0c] bg-white/95 text-[#0a0a0c] shadow-[5px_5px_0_#0a0a0c]',
  p5: 'p5-jagged-btn border-2 border-[#08080a] bg-white/95 text-[#08080a] shadow-[5px_5px_0_#e60012]',
};

const GUIDE_THEMES_DARK: Record<EraId, string> = {
  p1: 'border-2 border-[#9aa8d6] bg-[#0d0a1a]/92 text-[#f4f7ff] shadow-[4px_4px_0_#04030c]',
  p2: 'p2-bevel border border-[#e6b84c]/75 bg-[#1a0710]/94 text-[#fff5e4] shadow-[4px_4px_0_#070208]',
  p3: 'p3-clip-slant-both border border-[#18f2a2]/75 bg-[#03120e]/95 text-[#e6fff5] shadow-[5px_5px_0_#020a07]',
  p4: 'border-[3px] border-[#ffe600] bg-[#0d111b]/95 text-[#ffe600] shadow-[5px_5px_0_#04060a]',
  p5: 'p5-jagged-btn border-2 border-white bg-[#08080a]/95 text-white shadow-[5px_5px_0_#e60012]',
};

export default function PersonaGameGuide({
  activeEra,
  hoveredEra,
  scrollPercent,
  sfxEnabled,
  onToggleSfx,
  onWalkToEra,
  isDark,
  onToggleDark,
}: {
  activeEra: EraId;
  hoveredEra: EraId | null;
  scrollPercent: number;
  sfxEnabled: boolean;
  onToggleSfx: () => void;
  onWalkToEra: (era: EraId) => void;
  isDark: boolean;
  onToggleDark: () => void;
}) {
  const activeIndex = PERSONA_ERAS.findIndex((e) => e.id === activeEra);
  const prevEra = PERSONA_ERAS[(activeIndex - 1 + PERSONA_ERAS.length) % PERSONA_ERAS.length];
  const nextEra = PERSONA_ERAS[(activeIndex + 1) % PERSONA_ERAS.length];
  const previewMeta =
    PERSONA_ERAS.find((e) => e.id === (hoveredEra ?? activeEra)) ?? PERSONA_ERAS[0];

  const themeClass = (isDark ? GUIDE_THEMES_DARK : GUIDE_THEMES_LIGHT)[activeEra];
  const modeLabel = isDark ? previewMeta.darkModeLabel : previewMeta.dayModeLabel;

  return (
    <aside
      aria-label="Path Controls and Game Guide"
      className={`fixed bottom-3 right-3 z-40 flex flex-col items-end gap-1.5 px-4 py-2.5 backdrop-blur-md transition-all duration-300 sm:bottom-5 sm:right-5 sm:px-5 ${themeClass}`}
    >
      <div className="flex w-full min-w-[225px] items-baseline justify-between gap-4 border-b border-current/25 pb-1">
        <div className="text-left">
          <p className="font-display text-lg font-black italic leading-none tracking-wide sm:text-xl">
            {previewMeta.commandCaption}
          </p>
          <p className="mt-0.5 font-mono text-[0.6rem] uppercase tracking-widest opacity-75">
            {modeLabel}
          </p>
        </div>
        <span className="font-mono text-xs font-black opacity-90">{scrollPercent}%</span>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-1.5 font-mono text-[0.65rem] font-bold uppercase tracking-wider">
        <button
          type="button"
          onClick={() => onWalkToEra(prevEra.id)}
          className="inline-flex items-center gap-1 border border-current/30 px-2 py-1 transition hover:opacity-75"
        >
          <FiArrowUp size={12} />
          <span>PREV</span>
        </button>

        <button
          type="button"
          onClick={() => onWalkToEra(nextEra.id)}
          className="inline-flex items-center gap-1 border border-current/30 px-2 py-1 transition hover:opacity-75"
        >
          <FiArrowDown size={12} />
          <span>WALK NEXT</span>
        </button>

        <button
          type="button"
          onClick={onToggleDark}
          aria-pressed={isDark}
          aria-label={isDark ? 'Switch to Daylight Mode' : 'Enable Dark Mode'}
          className="inline-flex items-center gap-1 border border-current/30 px-2 py-1 transition hover:opacity-75"
        >
          {isDark ? <FiSun size={12} /> : <FiMoon size={12} />}
          <span>{isDark ? 'LIGHT' : 'DARK'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleSfx}
          aria-label={sfxEnabled ? 'Mute UI sound effects' : 'Enable UI sound effects'}
          className="inline-flex items-center gap-1 border border-current/30 px-2 py-1 transition hover:opacity-75"
        >
          {sfxEnabled ? <FiVolume2 size={12} /> : <FiVolumeX size={12} />}
          <span>{sfxEnabled ? 'SFX' : 'MUTE'}</span>
        </button>
      </div>
    </aside>
  );
}
