'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FiArrowUpRight, FiX } from 'react-icons/fi';
import { ProjectItem, projects } from '@/lib/portfolio-data';

function ArcanaGlyph({ id }: { id: string }) {
  if (id === 'archive-atlas') {
    return (
      <svg viewBox="0 0 40 40" className="h-9 w-9 text-p3-accent" aria-hidden="true">
        <polygon points="20,4 36,20 20,36 4,20" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="20" cy="20" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <line x1="20" y1="4" x2="20" y2="36" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" />
      </svg>
    );
  }
  if (id === 'studio-notes') {
    return (
      <svg viewBox="0 0 40 40" className="h-9 w-9 text-p3-accent" aria-hidden="true">
        <rect x="8" y="6" width="24" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <line x1="13" y1="14" x2="27" y2="14" stroke="currentColor" strokeWidth="1.6" />
        <line x1="13" y1="20" x2="27" y2="20" stroke="currentColor" strokeWidth="1.6" />
        <line x1="13" y1="26" x2="22" y2="26" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9 text-p3-accent" aria-hidden="true">
      <polygon
        points="20,3 24.5,15.5 37,20 24.5,24.5 20,37 15.5,24.5 3,20 15.5,15.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="20" cy="20" r="3" fill="currentColor" />
    </svg>
  );
}

export default function P3Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="p3-section-shell relative">
      <div className="mx-auto w-full max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--p3-border)] pb-5"
        >
          <div>
            <span className="p3-clip-slant-both inline-block bg-[var(--p3-crimson)] px-3.5 py-1 font-mono text-[0.7rem] font-bold uppercase tracking-[0.26em] text-white shadow-[3px_3px_0_var(--p3-black)]">
              01 // COMPENDIUM
            </span>
            <h2 className="p3-outline-title mt-3 font-display text-4xl font-black italic uppercase tracking-tight text-white sm:text-5xl">
              FEATURED PROJECTS
            </h2>
          </div>

          <a
            href="#contact"
            className="p3-clip-slant-both border border-[var(--p3-border)] bg-[var(--p3-surface)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.22em] text-p3-ink transition hover:border-[var(--p3-accent)] hover:text-p3-accent"
          >
            REQUEST BRIEF →
          </a>
        </motion.div>

        {/* Arcana Cards Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              className="p3-panel p3-clip-card group relative flex flex-col justify-between overflow-hidden p-6 transition-colors hover:border-[var(--p3-accent)] sm:p-7"
            >
              {/* Diagonal hover sweep */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-44 w-44 rotate-45 bg-[var(--p3-accent)]/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div>
                {/* Arcana Top Strip */}
                <div className="flex items-start justify-between gap-3 border-b border-[var(--p3-border)] pb-4">
                  <div>
                    <span className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.25em] text-p3-accent">
                      ARCANA {project.arcanaNumber} // {project.arcanaName}
                    </span>
                    <div className="mt-1 flex items-center gap-2 font-mono text-xs text-p3-muted">
                      <span>{project.category}</span>
                      <span>·</span>
                      <span>{project.year}</span>
                    </div>
                  </div>
                  <ArcanaGlyph id={project.id} />
                </div>

                {/* Title & Summary */}
                <h3 className="mt-5 font-display text-3xl font-black italic uppercase tracking-tight text-p3-ink transition-colors group-hover:text-p3-accent">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-p3-muted">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[var(--p3-border)] bg-black/25 px-2.5 py-0.5 font-mono text-[0.68rem] font-medium uppercase tracking-wider text-p3-ink/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="p3-wedge mt-5 flex w-full items-center justify-between bg-[var(--p3-primary)] px-5 py-2.5 font-display text-base font-extrabold italic uppercase tracking-wider text-white shadow-[3px_3px_0_var(--p3-black)] transition hover:bg-[var(--p3-white)] hover:text-[var(--p3-crimson)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p3-accent)]"
                >
                  <span>INSPECT RECORD</span>
                  <FiArrowUpRight size={17} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Compendium Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="p3-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="p3-panel p3-clip-card relative w-full max-w-xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--p3-border)] pb-4">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-p3-accent">
                    ARCANA {selectedProject.arcanaNumber} // {selectedProject.arcanaName}
                  </p>
                  <h3
                    id="p3-modal-title"
                    className="p3-text-shadow mt-1 font-display text-4xl font-black italic uppercase text-p3-ink"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="border border-[var(--p3-border)] bg-black/30 p-2 text-p3-ink transition hover:border-[var(--p3-accent)] hover:text-p3-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--p3-accent)]"
                >
                  <FiX size={18} />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-p3-muted">
                <span>{selectedProject.category}</span>
                <span>·</span>
                <span>YEAR {selectedProject.year}</span>
              </div>

              <p className="mt-4 text-base leading-relaxed text-p3-ink/95">
                {selectedProject.summary}
              </p>

              <div className="mt-5 border-t border-[var(--p3-border)] pt-4">
                <p className="font-mono text-[0.68rem] font-bold uppercase tracking-[0.24em] text-p3-accent">
                  ARCHITECTURAL FOCUS
                </p>
                <ul className="mt-3 space-y-2 text-sm text-p3-muted">
                  {selectedProject.focusNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-[var(--p3-accent)]" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--p3-border)] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[var(--p3-border)] bg-black/30 px-2.5 py-1 font-mono text-xs uppercase text-p3-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="p3-wedge bg-[var(--p3-white)] px-6 py-2 font-display text-base font-black italic uppercase tracking-wider text-[var(--p3-crimson)] shadow-[3px_3px_0_var(--p3-black)]"
                >
                  DISCUSS WORK →
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
