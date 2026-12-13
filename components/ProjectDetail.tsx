'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiExternalLink, FiGithub } from 'react-icons/fi';
import { P3_MOTION } from '@/lib/design-tokens';
import { ProjectItem } from '@/lib/portfolio-data';

function ProjectVisualPreview({ motif, title }: { motif: ProjectItem['motif']; title: string }) {
  return (
    <div className="relative h-44 w-full overflow-hidden border-b-2 border-[#00D9FF]/50 bg-gradient-to-br from-[#020B24] via-[#061C54] to-[#0055FF]/70 sm:h-52">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, #00D9FF 1px, transparent 1px), linear-gradient(to bottom, #00D9FF 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <svg
        viewBox="0 0 420 180"
        className="relative z-10 h-full w-full p-4"
        role="img"
        aria-label={`${title} geometric preview`}
      >
        {motif === 'atlas' && (
          <g fill="none" strokeWidth="2.2">
            <polygon points="210,16 320,90 210,164 100,90" stroke="#00D9FF" />
            <polygon points="210,36 290,90 210,144 130,90" stroke="#FFFFFF" strokeOpacity="0.85" />
            <circle cx="210" cy="90" r="24" stroke="#FF304F" strokeWidth="2.8" />
            <line x1="60" y1="90" x2="360" y2="90" stroke="#8CEAFF" strokeOpacity="0.45" strokeDasharray="6 6" />
          </g>
        )}
        {motif === 'notes' && (
          <g fill="none" strokeWidth="2.2">
            <rect x="95" y="22" width="140" height="136" stroke="#00D9FF" />
            <rect x="185" y="34" width="140" height="124" stroke="#FFFFFF" strokeOpacity="0.85" />
            <line x1="205" y1="62" x2="305" y2="62" stroke="#FF304F" strokeWidth="3" />
            <line x1="205" y1="86" x2="295" y2="86" stroke="#8CEAFF" />
            <line x1="205" y1="108" x2="278" y2="108" stroke="#8CEAFF" />
            <line x1="205" y1="130" x2="255" y2="130" stroke="#8CEAFF" />
          </g>
        )}
        {motif === 'northline' && (
          <g fill="none" strokeWidth="2.4">
            <polygon points="210,18 242,74 306,90 242,106 210,162 178,106 114,90 178,74" stroke="#00D9FF" />
            <polygon points="65,146 355,34 365,48 75,160" fill="#FF304F" fillOpacity="0.85" stroke="none" />
            <circle cx="210" cy="90" r="10" fill="#FFFFFF" stroke="none" />
          </g>
        )}
      </svg>

      <span className="p3-slant-strip absolute bottom-3 left-3 bg-[#050505]/90 px-3 py-1 font-mono text-[0.65rem] font-bold uppercase tracking-widest text-[#00D9FF]">
        ARCHIVE // PREVIEW
      </span>
    </div>
  );
}

interface ProjectDetailProps {
  project: ProjectItem;
  onContact: () => void;
}

export default function ProjectDetail({ project, onContact }: ProjectDetailProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.article
        key={project.id}
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : {
                opacity: 0,
                clipPath: 'polygon(12% 0%, 100% 0%, 100% 100%, 0% 100%)',
                x: 16,
              }
        }
        animate={
          prefersReducedMotion
            ? { opacity: 1 }
            : {
                opacity: 1,
                clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
                x: 0,
              }
        }
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
        transition={{ duration: 0.28, ease: P3_MOTION.easing }}
        className="p3-card-cut flex flex-col justify-between overflow-hidden border-2 border-[#00D9FF] bg-[#020B24]/92 shadow-[8px_8px_0_#050505]"
      >
        <div>
          <ProjectVisualPreview motif={project.motif} title={project.title} />

          <div className="p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#00D9FF]/35 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="bg-[#FF304F] px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-widest text-white">
                  PRJ-{project.number}
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8CEAFF]">
                  {project.category}
                </span>
              </div>
              <span className="font-mono text-xs font-bold text-[#00D9FF]">
                YEAR {project.year}
              </span>
            </div>

            <h3 className="mt-4 font-display text-3xl font-black italic uppercase tracking-tight text-white sm:text-4xl">
              {project.title}
            </h3>

            <p className="mt-3 text-base leading-relaxed text-[#8CEAFF]">
              {project.summary}
            </p>

            <div className="mt-6 border-t border-[#00D9FF]/30 pt-4">
              <p className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.24em] text-[#00D9FF]">
                TECHNOLOGIES USED
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="p3-slant-strip border border-[#00D9FF]/60 bg-[#061C54] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#00D9FF]/35 bg-[#061C54]/70 px-6 py-4">
          <div className="flex flex-wrap gap-2.5">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="p3-slant-strip inline-flex items-center gap-1.5 border border-white/60 bg-[#020B24] px-4 py-2 font-mono text-xs font-bold uppercase text-white transition hover:border-[#00D9FF] hover:text-[#00D9FF]"
              >
                <FiGithub size={14} />
                <span>REPOSITORY</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="p3-slant-strip inline-flex items-center gap-1.5 border border-[#00D9FF] bg-[#0055FF] px-4 py-2 font-mono text-xs font-bold uppercase text-white transition hover:bg-[#008CFF]"
              >
                <FiExternalLink size={14} />
                <span>LIVE DEMO</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onContact}
            className="p3-wedge group inline-flex items-center gap-2 bg-[#FFFFFF] px-6 py-2 font-display text-sm font-black italic uppercase tracking-wider text-[#050505] shadow-[4px_4px_0_#FF304F] transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9FF]"
          >
            <span>DISCUSS PROJECT</span>
            <FiArrowRight className="text-[#FF304F] transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </motion.article>
    </AnimatePresence>
  );
}
