'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { P3_MOTION } from '@/lib/design-tokens';
import { PROJECTS, ProjectItem, SectionId } from '@/lib/portfolio-data';
import ProjectDetail from './ProjectDetail';

function ProjectThumb({ motif }: { motif: ProjectItem['motif'] }) {
  return (
    <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" aria-hidden="true">
      {motif === 'atlas' && (
        <>
          <polygon points="18,3 33,18 18,33 3,18" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="18" cy="18" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </>
      )}
      {motif === 'notes' && (
        <>
          <rect x="7" y="5" width="22" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <line x1="12" y1="13" x2="24" y2="13" stroke="currentColor" strokeWidth="1.8" />
          <line x1="12" y1="19" x2="24" y2="19" stroke="currentColor" strokeWidth="1.8" />
          <line x1="12" y1="25" x2="19" y2="25" stroke="currentColor" strokeWidth="1.8" />
        </>
      )}
      {motif === 'northline' && (
        <>
          <polygon
            points="18,3 22,14 33,18 22,22 18,33 14,22 3,18 14,14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="18" cy="18" r="2.6" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

interface ProjectsSectionProps {
  onNavigate: (section: SectionId) => void;
  onSelectCue?: () => void;
}

export default function ProjectsSection({
  onNavigate,
  onSelectCue,
}: ProjectsSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(PROJECTS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const selectedProject =
    PROJECTS.find((p) => p.id === selectedId) ?? PROJECTS[0];

  // Escape resets detail focus back to mission 01 on desktop or collapses expanded card on mobile
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileExpandedId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="mx-auto w-full max-w-6xl py-4">
      {/* Header */}
      <div className="mb-8 border-b border-[#00D9FF]/35 pb-4">
        <span className="p3-slant-strip inline-block bg-[#FF304F] px-3.5 py-1 font-mono text-[0.7rem] font-bold uppercase tracking-[0.26em] text-white shadow-[3px_3px_0_#050505]">
          02 // MISSION ARCHIVE
        </span>
        <h2
          id="projects-heading"
          className="p3-title-shadow mt-2.5 font-display text-4xl font-black italic uppercase tracking-tight text-white sm:text-5xl"
        >
          FEATURED PROJECTS
        </h2>
      </div>

      {/* Desktop Master-Detail Mission Selection Layout (NO generic card grid) */}
      <div className="hidden items-start gap-7 lg:grid lg:grid-cols-[0.9fr_1.1fr]">
        {/* Master Mission List */}
        <div role="listbox" aria-label="Featured projects" className="flex flex-col gap-3">
          {PROJECTS.map((project, idx) => {
            const isSelected = project.id === selectedId;
            return (
              <motion.button
                key={project.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                initial={prefersReducedMotion ? false : { opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: P3_MOTION.easing }}
                onClick={() => {
                  onSelectCue?.();
                  setSelectedId(project.id);
                }}
                className={`p3-card-cut group relative flex w-full items-center justify-between gap-4 border-2 p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D9FF] ${
                  isSelected
                    ? 'border-[#FF304F] bg-[#FFFFFF] text-[#050505] shadow-[6px_6px_0_#FF304F]'
                    : 'border-[#00D9FF]/45 bg-[#061C54]/85 text-white shadow-[5px_5px_0_#050505] hover:border-[#00D9FF] hover:bg-[#0055FF]/70'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="project-active-indicator"
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-2 bg-[#FF304F]"
                  />
                )}

                <div className="flex items-center gap-3.5 pl-1">
                  <div className={isSelected ? 'text-[#FF304F]' : 'text-[#00D9FF]'}>
                    <ProjectThumb motif={project.motif} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[0.65rem] font-bold uppercase tracking-widest">
                      <span
                        className={
                          isSelected
                            ? 'bg-[#050505] px-1.5 py-0.5 text-white'
                            : 'bg-[#020B24] px-1.5 py-0.5 text-[#00D9FF]'
                        }
                      >
                        {project.number}
                      </span>
                      <span className={isSelected ? 'text-[#050505]/70' : 'text-[#8CEAFF]'}>
                        {project.category} · {project.year}
                      </span>
                    </div>

                    <h3 className="mt-1 font-display text-2xl font-black italic uppercase tracking-tight">
                      {project.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap gap-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className={`px-2 py-0.5 font-mono text-[0.62rem] font-bold uppercase ${
                            isSelected
                              ? 'bg-[#050505] text-white'
                              : 'border border-[#00D9FF]/40 bg-[#020B24]/80 text-[#8CEAFF]'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <span
                  className={`font-mono text-xs font-black uppercase ${
                    isSelected ? 'text-[#FF304F]' : 'text-[#00D9FF] opacity-60 group-hover:opacity-100'
                  }`}
                >
                  ▸
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Detail Preview Panel */}
        <ProjectDetail
          project={selectedProject}
          onContact={() => onNavigate('contact')}
        />
      </div>

      {/* Mobile & Tablet Touch-Friendly Expandable Project List */}
      <div className="flex flex-col gap-4 lg:hidden">
        {PROJECTS.map((project) => {
          const isOpen = mobileExpandedId === project.id;
          return (
            <div
              key={project.id}
              className="p3-card-cut border-2 border-[#00D9FF]/60 bg-[#020B24]/90 shadow-[5px_5px_0_#050505]"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => {
                  onSelectCue?.();
                  setMobileExpandedId(isOpen ? null : project.id);
                }}
                className="flex w-full items-center justify-between gap-3 p-4 text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="text-[#00D9FF]">
                    <ProjectThumb motif={project.motif} />
                  </div>
                  <div>
                    <p className="font-mono text-[0.65rem] font-bold uppercase tracking-widest text-[#8CEAFF]">
                      {project.number} // {project.category} · {project.year}
                    </p>
                    <h3 className="font-display text-2xl font-black italic uppercase text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>
                <FiChevronDown
                  size={20}
                  className={`shrink-0 text-[#00D9FF] transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-[#00D9FF]/35 p-3">
                  <ProjectDetail
                    project={project}
                    onContact={() => onNavigate('contact')}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
