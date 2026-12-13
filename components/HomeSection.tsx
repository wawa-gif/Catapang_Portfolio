'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiMail } from 'react-icons/fi';
import { P3_MOTION } from '@/lib/design-tokens';
import { PORTFOLIO_IDENTITY, SectionId } from '@/lib/portfolio-data';
import FloatingPortrait from './FloatingPortrait';

interface HomeSectionProps {
  onNavigate: (section: SectionId) => void;
}

export default function HomeSection({ onNavigate }: HomeSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="mx-auto flex w-full max-w-6xl flex-col justify-center py-4 lg:py-8"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        {/* Left: Oversized Character Intro & CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -22 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: P3_MOTION.easing }}
          className="flex flex-col items-start"
        >
          {/* Role Tag */}
          <div className="p3-slant-strip mb-5 inline-flex items-center gap-2.5 border border-[#050505] bg-[#FFFFFF] px-4 py-1.5 font-mono text-[0.7rem] font-bold uppercase tracking-[0.22em] text-[#050505] shadow-[4px_4px_0_#FF304F]">
            <span className="h-2 w-2 rotate-45 bg-[#FF304F]" />
            <span>{PORTFOLIO_IDENTITY.title}</span>
          </div>

          {/* Oversized Layered Typography */}
          <h1
            id="home-heading"
            className="font-display text-5xl font-black italic uppercase leading-[0.86] tracking-tight sm:text-6xl xl:text-[5.25rem]"
          >
            <span className="p3-red-shadow block text-[#FFFFFF]">
              {PORTFOLIO_IDENTITY.firstName}
            </span>
            <span className="p3-hollow-white mt-1 block drop-shadow-[4px_4px_0_#0055FF]">
              {PORTFOLIO_IDENTITY.lastName}
            </span>
          </h1>

          {/* Existing Headline & Intro */}
          <h2 className="mt-6 max-w-xl font-sans text-xl font-bold leading-snug text-white drop-shadow-[1px_2px_0_rgba(2,11,36,0.9)] sm:text-2xl">
            {PORTFOLIO_IDENTITY.headline}
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#8CEAFF] sm:text-lg">
            {PORTFOLIO_IDENTITY.intro}
          </p>

          {/* Angular Availability & Focus Strips */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            <span className="p3-slant-strip border border-[#00D9FF]/60 bg-[#061C54]/90 px-4 py-1.5 font-mono text-xs font-medium text-white shadow-[3px_3px_0_#050505]">
              {PORTFOLIO_IDENTITY.availability}
            </span>
            <span className="p3-slant-strip border border-[#8CEAFF]/40 bg-[#020B24]/90 px-4 py-1.5 font-mono text-xs font-medium text-[#8CEAFF] shadow-[3px_3px_0_#050505]">
              {PORTFOLIO_IDENTITY.currentFocusBadge}
            </span>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
              className="p3-wedge group inline-flex items-center gap-2.5 bg-[#FFFFFF] px-7 py-3 font-display text-lg font-black italic uppercase tracking-wider text-[#050505] shadow-[5px_5px_0_#FF304F] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D9FF]"
            >
              <span>EXPLORE PROJECTS</span>
              <FiArrowRight className="text-[#FF304F] transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="p3-slant-strip inline-flex items-center gap-2 border-2 border-[#00D9FF] bg-[#061C54]/90 px-6 py-3 font-display text-base font-extrabold italic uppercase tracking-wider text-white shadow-[4px_4px_0_#050505] transition hover:bg-[#0055FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D9FF]"
            >
              <FiMail size={16} className="text-[#00D9FF]" />
              <span>INITIATE CONTACT</span>
            </a>
          </div>
        </motion.div>

        {/* Right: Floating Portrait / Abstract Silhouette & Focus Dossier */}
        <div className="flex flex-col items-center gap-6 lg:items-end">
          <FloatingPortrait />

          <div className="p3-card-cut w-full max-w-[340px] border border-[#00D9FF]/50 bg-[#020B24]/90 p-4 shadow-[5px_5px_0_#050505]">
            <p className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.24em] text-[#00D9FF]">
              CURRENT FOCUS // {PORTFOLIO_IDENTITY.location}
            </p>
            <p className="mt-1.5 text-sm font-medium leading-relaxed text-white">
              {PORTFOLIO_IDENTITY.focusStatement}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
