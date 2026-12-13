'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import { projects } from '@/lib/portfolio-data';

function ArcanaGlyph({ id }: { id: string }) {
  if (id === 'archive-atlas') {
    return (
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
        <polygon points="20,4 36,20 20,36 4,20" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="20" cy="20" r="6" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <line x1="20" y1="4" x2="20" y2="36" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" />
      </svg>
    );
  }
  if (id === 'studio-notes') {
    return (
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect x="8" y="6" width="24" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <line x1="13" y1="14" x2="27" y2="14" stroke="currentColor" strokeWidth="1.8" />
        <line x1="13" y1="20" x2="27" y2="20" stroke="currentColor" strokeWidth="1.8" />
        <line x1="13" y1="26" x2="22" y2="26" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
      <polygon
        points="20,3 24.5,15.5 37,20 24.5,24.5 20,37 15.5,24.5 3,20 15.5,15.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="20" cy="20" r="3" fill="currentColor" />
    </svg>
  );
}

export default function P3Projects() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const selectedProject = selectedIndex !== null ? projects[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % projects.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev - 1 + projects.length) % projects.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  const cycleProject = (delta: number) => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + delta + projects.length) % projects.length
    );
  };

  return (
    <section id="projects" className="p3-section-shell relative">
      <div className="mx-auto w-full max-w-6xl">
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
            className="p3-clip-slant-both border border-[var(--p3-border)] bg-[var(--p3-surface)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.22em] text-white transition hover:border-[var(--p3-white)] hover:text-p3-accent"
          >
            REQUEST BRIEF →
          </a>
        </motion.div>

        {/* Persona Stock Style Cards: Dark Navy -> Crisp White with Crimson Top/Right Border on Hover */}
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              className="p3-clip-card group relative flex flex-col justify-between overflow-hidden border border-[var(--p3-border)] bg-[var(--p3-surface)] p-6 text-white shadow-[6px_6px_0_var(--p3-shadow)] backdrop-blur-md transition-all duration-200 hover:border-r-4 hover:border-t-4 hover:border-r-[var(--p3-crimson)] hover:border-t-[var(--p3-crimson)] hover:bg-[var(--p3-white)] hover:text-[var(--p3-black)] sm:p-7"
            >
              <div>
                {/* Solid Black Sub-Pill + Arcana Glyph (Persona Stock 39/96) */}
                <div className="flex items-start justify-between gap-3 border-b border-[var(--p3-border)] pb-4 group-hover:border-[var(--p3-black)]/20">
                  <div>
                    <span className="inline-block bg-[var(--p3-black)] px-2.5 py-0.5 font-mono text-[0.65rem] font-bold uppercase tracking-[0.22em] text-[var(--p3-accent)] group-hover:text-white">
                      {project.arcanaNumber} // {project.arcanaName}
                    </span>
                    <div className="mt-2 flex items-center gap-2 font-mono text-xs text-p3-muted group-hover:text-[var(--p3-black)]/75">
                      <span>{project.category}</span>
                      <span>·</span>
                      <span>{project.year}</span>
                    </div>
                  </div>
                  <div className="text-p3-accent group-hover:text-[var(--p3-crimson)]">
                    <ArcanaGlyph id={project.id} />
                  </div>
                </div>

                {/* Title & Summary */}
                <h3 className="mt-5 font-display text-3xl font-black italic uppercase tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-3 font-serif text-sm leading-relaxed text-p3-muted group-hover:text-[var(--p3-black)]/85">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[var(--p3-border)] bg-black/35 px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-white group-hover:border-[var(--p3-black)] group-hover:bg-[var(--p3-black)] group-hover:text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className="p3-wedge mt-5 flex w-full items-center justify-between bg-[var(--p3-primary)] px-5 py-2.5 font-display text-base font-extrabold italic uppercase tracking-wider text-white shadow-[3px_3px_0_var(--p3-black)] transition group-hover:bg-[var(--p3-crimson)] group-hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p3-accent)]"
                >
                  <span>INSPECT RECORD</span>
                  <FiArrowUpRight size={17} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Persona Lore Compendium Modal (Screen 42/96 with < PREV / NEXT > Shoulder Badges) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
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
              className="p3-panel p3-clip-card relative w-full max-w-xl border-r-4 border-t-4 border-r-[var(--p3-crimson)] border-t-[var(--p3-crimson)] p-6 sm:p-8"
            >
              {/* Shoulder Button Cycling Bar (< PREV // NEXT >) */}
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => cycleProject(-1)}
                    className="p3-shoulder-badge inline-flex items-center gap-1 px-3 py-1 font-mono text-[0.65rem] font-extrabold uppercase tracking-wider transition hover:bg-[var(--p3-crimson)] hover:text-white"
                  >
                    <FiChevronLeft size={14} className="text-[var(--p3-crimson)]" />
                    <span>PREV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => cycleProject(1)}
                    className="p3-shoulder-badge inline-flex items-center gap-1 px-3 py-1 font-mono text-[0.65rem] font-extrabold uppercase tracking-wider transition hover:bg-[var(--p3-crimson)] hover:text-white"
                  >
                    <span>NEXT</span>
                    <FiChevronRight size={14} className="text-[var(--p3-crimson)]" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close project details"
                  className="border border-[var(--p3-border)] bg-black/40 p-2 text-white transition hover:border-[var(--p3-white)] hover:text-p3-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--p3-accent)]"
                >
                  <FiX size={18} />
                </button>
              </div>

              <div className="border-b border-[var(--p3-border)] pb-4">
                <p className="inline-block bg-[var(--p3-black)] px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-[0.24em] text-p3-accent">
                  ARCANA {selectedProject.arcanaNumber} // {selectedProject.arcanaName}
                </p>
                <h3
                  id="p3-modal-title"
                  className="p3-outline-title mt-2 font-display text-4xl font-black italic uppercase text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-p3-accent">
                <span>{selectedProject.category}</span>
                <span>·</span>
                <span>YEAR {selectedProject.year}</span>
              </div>

              <p className="mt-4 font-serif text-base leading-relaxed text-white/95">
                {selectedProject.summary}
              </p>

              <div className="mt-5 border-t border-[var(--p3-border)] pt-4">
                <p className="font-mono text-[0.68rem] font-bold uppercase tracking-[0.24em] text-p3-accent">
                  ARCHITECTURAL LORE
                </p>
                <ul className="mt-3 space-y-2 font-serif text-sm text-p3-muted">
                  {selectedProject.focusNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2.5">
                      <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-[var(--p3-crimson)]" />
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
                      className="border border-[var(--p3-border)] bg-black/40 px-2.5 py-1 font-mono text-xs uppercase text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href="#contact"
                  onClick={() => setSelectedIndex(null)}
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
