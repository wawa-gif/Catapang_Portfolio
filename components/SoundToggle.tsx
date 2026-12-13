'use client';

import { FiVolume2, FiVolumeX } from 'react-icons/fi';

interface SoundToggleProps {
  enabled: boolean;
  onToggle: () => void;
}

export default function SoundToggle({ enabled, onToggle }: SoundToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Mute UI sound effects' : 'Enable UI sound effects'}
      className={`p3-slant-strip inline-flex items-center gap-1.5 border px-3 py-1 font-mono text-[0.65rem] font-bold uppercase tracking-widest transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9FF] ${
        enabled
          ? 'border-[#00D9FF] bg-[#0055FF] text-white'
          : 'border-[#8CEAFF]/35 bg-[#020B24]/85 text-[#8CEAFF] hover:border-[#00D9FF] hover:text-white'
      }`}
    >
      {enabled ? <FiVolume2 size={13} /> : <FiVolumeX size={13} />}
      <span>{enabled ? 'SFX ON' : 'SFX OFF'}</span>
    </button>
  );
}
