'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { P3_MOTION } from '@/lib/design-tokens';

interface SelectionCursorProps {
  layoutId?: string;
}

export default function SelectionCursor({
  layoutId = 'p3-selection-cursor',
}: SelectionCursorProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Back Layer: Offset Crimson Accent Shard */}
      <motion.span
        layoutId={`${layoutId}-red`}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { type: 'spring', stiffness: 520, damping: 32 }
        }
        aria-hidden="true"
        className="p3-red-shard pointer-events-none absolute -inset-x-3 -inset-y-1 translate-x-1.5 translate-y-1 bg-[#FF304F]"
      />

      {/* Front Layer: Crisp Skewed White Wedge with Subtle Pulse */}
      <motion.span
        layoutId={`${layoutId}-white`}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: P3_MOTION.cursorSnapDuration, ease: P3_MOTION.easing }
        }
        aria-hidden="true"
        className="p3-wedge p3-cursor-pulse pointer-events-none absolute -inset-x-2 -inset-y-0.5 bg-[#FFFFFF]"
      />
    </>
  );
}
