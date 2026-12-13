'use client';

import { SECTIONS, SectionId } from '@/lib/portfolio-data';
import SoundToggle from './SoundToggle';

interface ControlBarProps {
  activeSection: SectionId;
  focusedSection: SectionId;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onConfirmFocus: () => void;
  onBackHome: () => void;
}

export default function ControlBar({
  activeSection,
  focusedSection,
  soundEnabled,
  onToggleSound,
  onConfirmFocus,
  onBackHome,
}: ControlBarProps) {
  const displayMeta =
    SECTIONS.find((s) => s.id === focusedSection) ??
    SECTIONS.find((s) => s.id === activeSection) ??
    SECTIONS[0];

  return (
    <footer
      aria-label="Menu control bar"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#00D9FF]/35 bg-[#020B24]/90 px-4 py-2.5 backdrop-blur-md sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
        {/* Left: Active Section Readout */}
        <div className="flex items-center gap-3">
          <span className="bg-[#FF304F] px-2 py-0.5 font-mono text-[0.68rem] font-bold uppercase tracking-widest text-white">
            {displayMeta.index}
          </span>
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-display text-sm font-black italic uppercase tracking-wider text-white sm:text-base">
              {displayMeta.label}
            </span>
            <span className="hidden font-mono text-xs text-[#8CEAFF] sm:inline">
              // {displayMeta.caption}
            </span>
          </div>
        </div>

        {/* Right: Controls & Sound Toggle */}
        <div className="flex flex-wrap items-center gap-3 font-mono text-[0.68rem] font-bold uppercase tracking-wider text-[#8CEAFF]">
          <button
            type="button"
            onClick={onConfirmFocus}
            className="hidden items-center gap-1.5 transition hover:text-white md:inline-flex"
          >
            <span className="border border-[#00D9FF] bg-[#061C54] px-1.5 py-0.5 text-[0.6rem] text-white">
              ↑↓ / ENTER
            </span>
            <span>SELECT</span>
          </button>

          {activeSection !== 'home' && (
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <span className="border border-[#FF304F] bg-[#FF304F]/20 px-1.5 py-0.5 text-[0.6rem] text-white">
                ESC
              </span>
              <span>HOME</span>
            </button>
          )}

          <SoundToggle enabled={soundEnabled} onToggle={onToggleSound} />
        </div>
      </div>
    </footer>
  );
}
