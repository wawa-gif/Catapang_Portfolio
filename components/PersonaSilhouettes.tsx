'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { EraId } from '@/lib/portfolio-data';
import p1Naoya from '@/public/silhouettes/p1-naoya.png';
import p2Tatsuya from '@/public/silhouettes/p2-tatsuya.png';
import p3Makoto from '@/public/silhouettes/p3-makoto.png';
import p4Yu from '@/public/silhouettes/p4-yu.png';
import p5Joker from '@/public/silhouettes/p5-joker.png';

const CODENAMES: Record<EraId, string> = {
  p1: 'I // ST. HERMELIN',
  p2: 'II // SEVEN SISTERS',
  p3: 'III // GEKKOUKAN',
  p4: 'IV // YASOGAMI',
  p5: 'V // SHUJIN',
};

export default function PersonaSilhouettes({ activeEra }: { activeEra: EraId }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 z-0 hidden select-none overflow-hidden md:block">
      <AnimatePresence mode="wait">
        {activeEra === 'p1' && (
          <motion.div
            key="p1"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-0 right-4 flex h-[76vh] max-h-[700px] items-end opacity-35 lg:right-10 lg:opacity-45"
            style={{
              filter: 'drop-shadow(0 0 18px rgba(56, 242, 200, 0.25))',
              WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 14%, black 100%)',
              maskImage: 'linear-gradient(to top, transparent 0%, black 14%, black 100%)',
            }}
          >
            <img src={p1Naoya.src} alt="" className="h-full w-auto object-contain object-bottom" />
          </motion.div>
        )}

        {activeEra === 'p2' && (
          <motion.div
            key="p2"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-0 right-4 flex h-[76vh] max-h-[700px] items-end opacity-35 lg:right-10 lg:opacity-45"
            style={{
              filter: 'drop-shadow(0 0 20px rgba(196, 30, 58, 0.35))',
              WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 14%, black 100%)',
              maskImage: 'linear-gradient(to top, transparent 0%, black 14%, black 100%)',
            }}
          >
            <img src={p2Tatsuya.src} alt="" className="h-full w-auto object-contain object-bottom" />
          </motion.div>
        )}

        {activeEra === 'p3' && (
          <motion.div
            key="p3"
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 flex h-full items-stretch opacity-40 lg:opacity-65"
          >
            <img src={p3Makoto.src} alt="" className="h-full w-auto object-contain object-left" />
          </motion.div>
        )}

        {activeEra === 'p4' && (
          <motion.div
            key="p4"
            initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-0 right-0 flex h-[78vh] max-h-[720px] items-end opacity-55 lg:right-6 lg:opacity-80"
            style={{
              WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 12%, black 100%)',
              maskImage: 'linear-gradient(to top, transparent 0%, black 12%, black 100%)',
            }}
          >
            <img src={p4Yu.src} alt="" className="h-full w-auto object-contain object-bottom" />
          </motion.div>
        )}

        {activeEra === 'p5' && (
          <motion.div
            key="p5"
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-0 left-0 flex h-[74vh] max-h-[680px] items-end opacity-75 lg:left-6 lg:opacity-90"
            style={{
              filter: 'drop-shadow(6px 6px 0 rgba(8, 8, 10, 0.9))',
              WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 10%, black 100%)',
              maskImage: 'linear-gradient(to top, transparent 0%, black 10%, black 100%)',
            }}
          >
            <img src={p5Joker.src} alt="" className="h-full w-auto object-contain object-bottom" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Era Protagonist Codename Tag */}
      <span
        className={`absolute bottom-4 font-mono text-[0.65rem] font-bold uppercase tracking-[0.26em] opacity-60 ${
          activeEra === 'p3' || activeEra === 'p5' ? 'left-5' : 'right-5'
        } ${activeEra === 'p4' ? 'text-[#0a0a0c]' : 'text-white'}`}
      >
        {CODENAMES[activeEra]}
      </span>
    </div>
  );
}
