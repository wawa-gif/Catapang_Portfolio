'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ReactNode } from 'react';
import { P3_MOTION } from '@/lib/design-tokens';
import { SectionId } from '@/lib/portfolio-data';

interface SectionTransitionProps {
  sectionKey: SectionId;
  children: ReactNode;
}

export default function SectionTransition({
  sectionKey,
  children,
}: SectionTransitionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={sectionKey}
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : {
                opacity: 0,
                x: 24,
                clipPath: 'polygon(6% 0%, 100% 0%, 94% 100%, 0% 100%)',
              }
        }
        animate={
          prefersReducedMotion
            ? { opacity: 1 }
            : {
                opacity: 1,
                x: 0,
                clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
              }
        }
        exit={
          prefersReducedMotion
            ? { opacity: 0 }
            : {
                opacity: 0,
                x: -18,
                clipPath: 'polygon(0% 0%, 94% 0%, 100% 100%, 6% 100%)',
              }
        }
        transition={{
          duration: prefersReducedMotion ? 0.12 : P3_MOTION.sectionTransitionDuration,
          ease: P3_MOTION.easing,
        }}
        className="w-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
