'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowDown, FiArrowUp } from 'react-icons/fi';
import { EraId, PERSONA_ERAS } from '@/lib/portfolio-data';

export function PathWaypointGate({
  fromNumeral,
  targetEraId,
  activeEra,
  onWalkToEra,
}: {
  fromNumeral: string;
  targetEraId: EraId;
  activeEra: EraId;
  onWalkToEra: (era: EraId) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const targetMeta = PERSONA_ERAS.find((e) => e.id === targetEraId) ?? PERSONA_ERAS[1];
  const isYellow = activeEra === 'p4';

  return (
    <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 sm:px-6 lg:px-10">
      <div className={`h-px flex-1 ${isYellow ? 'bg-[#0a0a0c]/30' : 'bg-white/25'}`} />

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => onWalkToEra(targetEraId)}
          className={`group flex items-center gap-3 border px-4 py-2 font-mono text-[0.68rem] font-bold uppercase tracking-[0.22em] transition-all hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
            isYellow
              ? 'border-[#0a0a0c] bg-[#0a0a0c] text-[#ffe600] hover:bg-white hover:text-[#0a0a0c]'
              : 'border-white/40 bg-black/45 text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-[#08080a]'
          }`}
        >
          <span>
            STEP {fromNumeral} → {targetMeta.numeral} // ENTER {targetMeta.locationName}
          </span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 3, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center"
          >
            <FiArrowDown size={13} />
          </motion.span>
        </button>

        <button
          type="button"
          onClick={() => onWalkToEra('p1')}
          className={`inline-flex items-center gap-1 border px-3 py-2 font-mono text-[0.65rem] font-bold uppercase tracking-widest transition hover:-translate-y-0.5 ${
            isYellow
              ? 'border-[#0a0a0c]/50 bg-white/75 text-[#0a0a0c] hover:bg-white'
              : 'border-white/25 bg-black/35 text-white/80 hover:border-white hover:text-white'
          }`}
        >
          <FiArrowUp size={12} />
          <span>MENU</span>
        </button>
      </div>

      <div className={`h-px flex-1 ${isYellow ? 'bg-[#0a0a0c]/30' : 'bg-white/25'}`} />
    </div>
  );
}
