'use client';

import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { FiArrowDown } from 'react-icons/fi';
import { EraId, PERSONA_ERAS } from '@/lib/portfolio-data';

export function PathProgressSpine({
  activeEra,
  onWalkToEra,
}: {
  activeEra: EraId;
  onWalkToEra: (era: EraId) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const activeIndex = PERSONA_ERAS.findIndex((e) => e.id === activeEra);
  const activeMeta = PERSONA_ERAS[activeIndex] ?? PERSONA_ERAS[0];
  const isYellow = activeEra === 'p4';

  return (
    <aside
      aria-label="Journey Path Progress"
      className="fixed bottom-24 left-[14.25rem] top-24 z-30 hidden w-8 flex-col items-center justify-between py-2 xl:flex"
    >
      {/* Background Rail Line */}
      <div
        className={`relative h-full w-[2px] ${
          isYellow ? 'bg-[#0a0a0c]/20' : 'bg-white/20'
        }`}
      >
        <motion.div
          style={{
            scaleY: prefersReducedMotion ? scrollYProgress : smoothProgress,
            backgroundColor: activeMeta.accentHex,
          }}
          className="h-full w-full origin-top shadow-[0_0_10px_currentColor]"
        />
      </div>

      {/* 5 Clickable Waypoint Nodes */}
      <div className="pointer-events-auto absolute inset-y-0 flex flex-col items-center justify-between">
        {PERSONA_ERAS.map((era, idx) => {
          const isReached = idx <= activeIndex;
          const isCurrent = era.id === activeEra;
          return (
            <button
              key={era.id}
              type="button"
              onClick={() => onWalkToEra(era.id)}
              title={`Walk to ${era.gameLabel} — ${era.locationName}`}
              className="group relative flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <span
                className={`h-3.5 w-3.5 rotate-45 border-2 transition-all ${
                  isCurrent ? 'scale-125' : 'group-hover:scale-110'
                } ${isYellow ? 'border-[#0a0a0c]' : 'border-white'}`}
                style={{
                  backgroundColor: isReached ? era.accentHex : 'rgba(8, 8, 12, 0.7)',
                }}
              />
              <span
                className={`ml-2 font-mono text-[0.58rem] font-extrabold tracking-widest opacity-0 transition-opacity group-hover:opacity-100 ${
                  isYellow ? 'text-[#0a0a0c]' : 'text-white'
                }`}
              >
                {era.numeral}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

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
    <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-4 sm:px-6 lg:px-10">
      <div className={`h-px flex-1 ${isYellow ? 'bg-[#0a0a0c]/30' : 'bg-white/25'}`} />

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

      <div className={`h-px flex-1 ${isYellow ? 'bg-[#0a0a0c]/30' : 'bg-white/25'}`} />
    </div>
  );
}
