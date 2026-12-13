'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { P3_MOTION } from '@/lib/design-tokens';
import { SectionMeta } from '@/lib/portfolio-data';
import SelectionCursor from './SelectionCursor';

interface MenuItemProps {
  item: SectionMeta;
  index: number;
  total: number;
  isSelected: boolean;
  isHighlighted: boolean;
  onHover: () => void;
  onSelect: () => void;
}

const STAGGER_OFFSETS = ['ml-0', 'ml-4', 'ml-2', 'ml-5', 'ml-1'];

export default function MenuItem({
  item,
  index,
  total,
  isSelected,
  isHighlighted,
  onHover,
  onSelect,
}: MenuItemProps) {
  const prefersReducedMotion = useReducedMotion();
  const spawnDelay = (total - 1 - index) * P3_MOTION.staggerStep;

  return (
    <motion.a
      href={`#${item.id}`}
      onMouseEnter={onHover}
      onFocus={onHover}
      onClick={(e) => {
        e.preventDefault();
        onSelect();
      }}
      aria-current={isSelected ? 'page' : undefined}
      initial={prefersReducedMotion ? false : { opacity: 0, y: -22 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: isHighlighted ? 1.1 : 1,
      }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : {
              opacity: { duration: 0.28, delay: spawnDelay },
              y: { duration: 0.34, delay: spawnDelay, ease: P3_MOTION.easing },
              scale: { type: 'spring', stiffness: 460, damping: 24 },
            }
      }
      className={`group relative inline-flex items-center px-5 py-0.5 font-display text-[2rem] font-black italic uppercase leading-[0.98] tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D9FF] xl:text-[2.35rem] ${
        STAGGER_OFFSETS[index] ?? ''
      } ${isHighlighted ? 'z-20' : 'z-10'}`}
    >
      {isHighlighted && <SelectionCursor />}

      {isHighlighted ? (
        <span className="relative z-10 inline-block">
          <span className="block text-[#050505]">{item.label}</span>
          <span
            aria-hidden="true"
            className="p3-split-red pointer-events-none absolute inset-0 block text-[#FF304F]"
          >
            {item.label}
          </span>
        </span>
      ) : (
        <span className="p3-shimmer-text relative z-10 drop-shadow-[2px_3px_0_rgba(2,11,36,0.9)]">
          {item.label}
        </span>
      )}
    </motion.a>
  );
}
