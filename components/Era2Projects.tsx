'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import {
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiExternalLink,
  FiGithub,
  FiX,
} from 'react-icons/fi';
import { EraId, projects } from '@/lib/portfolio-data';

export default function Era2Projects({
  onWalkToEra,
  isDark,
}: {
  onWalkToEra?: (era: EraId) => void;
  isDark: boolean;
}) {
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
    <section id="p2-projects" className="relative w-full px-4 py-4 sm:px-6 sm:py-6 lg:px-10">
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className={`mb-5 flex flex-wrap items-end justify-between gap-4 border-b pb-4 sm:mb-6 ${
            isDark ? 'border-[#e6b84c]/40' : 'border-[#9f1239]/30'
          }`}
        >
          <div>
            <span
              className={`inline-block border px-3.5 py-1 font-mono text-[0.7rem] font-bold uppercase tracking-[0.25em] ${
                isDark
                  ? 'border-[#e6b84c] bg-[#c41e3a] text-[#fff5e4]'
                  : 'border-[#4a1427] bg-[#9f1239] text-[#fffaf0]'
              }`}
            >
              02 // FEATURED WORK · {isDark ? 'VELVET ABYSS' : 'SUMARU DAY'}
            </span>
            <h2
              className={`mt-2.5 font-display text-4xl font-black uppercase tracking-wide sm:text-5xl ${
                isDark
                  ? 'text-[#fff5e4] drop-shadow-[3px_3px_0_#0a0308]'
                  : 'text-[#1f0b14] drop-shadow-[2px_2px_0_#ffffff]'
              }`}
            >
              FEATURED PROJECTS
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onWalkToEra?.('p5')}
            className={`p2-bevel border px-5 py-2 font-mono text-xs font-bold uppercase tracking-[0.2em] transition ${
              isDark
                ? 'border-[#e6b84c]/70 bg-[#1a0710]/90 text-[#e6b84c] hover:bg-[#e6b84c] hover:text-[#1a0710]'
                : 'border-[#4a1427] bg-[#fffaf0]/95 text-[#9f1239] hover:bg-[#9f1239] hover:text-[#fffaf0]'
            }`}
          >
            REQUEST BRIEF →
          </button>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`p2-bevel group flex flex-col justify-between border-2 p-5 transition-all duration-200 hover:-translate-y-1 ${
                isDark
                  ? 'border-[#e6b84c]/55 bg-gradient-to-b from-[#230b1a]/94 to-[#12081c]/94 text-[#fff5e4] shadow-[6px_6px_0_#08030a] hover:border-[#e6b84c]'
                  : 'border-[#9f1239]/50 bg-[#fffaf0]/95 text-[#1f0b14] shadow-[6px_6px_0_rgba(74,20,39,0.22)] hover:border-[#9f1239]'
              }`}
            >
              <div>
                <div
                  className={`flex items-start justify-between gap-3 border-b pb-3 ${
                    isDark ? 'border-[#e6b84c]/30' : 'border-[#9f1239]/25'
                  }`}
                >
                  <div>
                    <span
                      className={`inline-block px-2.5 py-0.5 font-mono text-[0.62rem] font-bold uppercase tracking-[0.18em] ${
                        isDark
                          ? 'bg-[#c41e3a] text-[#fff5e4]'
                          : 'bg-[#9f1239] text-[#fffaf0]'
                      }`}
                    >
                      0{idx + 1} // {project.category}
                    </span>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <p
                        className={`font-mono text-xs font-semibold ${
                          isDark ? 'text-[#e6b84c]' : 'text-[#b45309]'
                        }`}
                      >
                        {project.year}
                      </p>
                      {project.status === 'upcoming' && (
                        <span
                          className={`border px-1.5 py-0.5 font-mono text-[0.58rem] font-bold uppercase tracking-wider ${
                            isDark
                              ? 'border-[#e6b84c]/60 bg-[#e6b84c]/15 text-[#ffd25a]'
                              : 'border-[#b45309]/50 bg-[#fef3c7] text-[#92400e]'
                          }`}
                        >
                          IN PROGRESS
                        </span>
                      )}
                    </div>
                  </div>
                  <span
                    className={`font-display text-2xl font-black italic ${
                      isDark ? 'text-[#e6b84c]/80' : 'text-[#9f1239]/70'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>

                <h3
                  className={`mt-4 font-display text-2xl font-black uppercase tracking-wide sm:text-3xl ${
                    isDark
                      ? 'text-[#fff5e4] group-hover:text-[#e6b84c]'
                      : 'text-[#1f0b14] group-hover:text-[#9f1239]'
                  }`}
                >
                  {project.title}
                </h3>
                <p
                  className={`mt-2 font-serif text-sm leading-relaxed ${
                    isDark ? 'text-[#f0dec0]' : 'text-[#4a2b36]'
                  }`}
                >
                  {project.summary}
                </p>
              </div>

              <div className="mt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`border px-2 py-0.5 font-mono text-[0.64rem] uppercase ${
                        isDark
                          ? 'border-[#e6b84c]/40 bg-[#0d0514]/80 text-[#e6b84c]'
                          : 'border-[#b45309]/40 bg-[#f6ebd4] font-semibold text-[#78350f]'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {(project.liveUrl || project.repoUrl) && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[0.66rem] font-bold uppercase tracking-wider transition ${
                          isDark
                            ? 'border-[#e6b84c]/70 bg-[#e6b84c]/15 text-[#ffd25a] hover:bg-[#e6b84c] hover:text-[#1a0710]'
                            : 'border-[#9f1239]/60 bg-[#9f1239]/10 text-[#9f1239] hover:bg-[#9f1239] hover:text-white'
                        }`}
                      >
                        <FiExternalLink size={12} />
                        <span>LIVE APP</span>
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[0.66rem] font-bold uppercase tracking-wider transition ${
                          isDark
                            ? 'border-[#e6b84c]/45 bg-[#0d0514]/75 text-[#fff5e4] hover:border-[#e6b84c] hover:text-[#e6b84c]'
                            : 'border-[#4a1427]/35 bg-white/80 text-[#1f0b14] hover:border-[#4a1427] hover:bg-[#4a1427] hover:text-white'
                        }`}
                      >
                        <FiGithub size={12} />
                        <span>GITHUB</span>
                      </a>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`p2-bevel mt-3 flex w-full items-center justify-between border px-4 py-2 font-display text-base font-extrabold uppercase tracking-wider transition ${
                    isDark
                      ? 'border-[#e6b84c] bg-[#c41e3a] text-[#fff5e4] hover:bg-[#e6b84c] hover:text-[#1a0710]'
                      : 'border-[#4a1427] bg-[#9f1239] text-[#fffaf0] hover:bg-[#b45309] hover:text-white'
                  }`}
                >
                  <span>VIEW DETAILS</span>
                  <FiArrowUpRight size={17} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Detail Dialog Modal */}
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
            aria-labelledby="p2-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className={`p2-bevel w-full max-w-xl border-2 p-6 sm:p-8 ${
                isDark
                  ? 'border-[#e6b84c] bg-[#1a0815] text-[#fff5e4] shadow-[10px_10px_0_#070208]'
                  : 'border-[#4a1427] bg-[#fffaf0] text-[#1f0b14] shadow-[10px_10px_0_rgba(74,20,39,0.35)]'
              }`}
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => cycleProject(-1)}
                    className={`inline-flex items-center gap-1 border px-3 py-1 font-mono text-xs font-bold transition ${
                      isDark
                        ? 'border-[#e6b84c]/70 bg-[#2a0c1e] text-[#e6b84c] hover:bg-[#e6b84c] hover:text-[#1a0815]'
                        : 'border-[#9f1239]/50 bg-[#f7ebd4] text-[#9f1239] hover:bg-[#9f1239] hover:text-white'
                    }`}
                  >
                    <FiChevronLeft size={14} />
                    <span>PREV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => cycleProject(1)}
                    className={`inline-flex items-center gap-1 border px-3 py-1 font-mono text-xs font-bold transition ${
                      isDark
                        ? 'border-[#e6b84c]/70 bg-[#2a0c1e] text-[#e6b84c] hover:bg-[#e6b84c] hover:text-[#1a0815]'
                        : 'border-[#9f1239]/50 bg-[#f7ebd4] text-[#9f1239] hover:bg-[#9f1239] hover:text-white'
                    }`}
                  >
                    <span>NEXT</span>
                    <FiChevronRight size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close project details"
                  className={`border p-2 transition ${
                    isDark
                      ? 'border-[#e6b84c]/60 text-[#fff5e4] hover:border-[#e6b84c] hover:text-[#e6b84c]'
                      : 'border-[#9f1239]/40 text-[#1f0b14] hover:border-[#9f1239] hover:text-[#9f1239]'
                  }`}
                >
                  <FiX size={18} />
                </button>
              </div>

              <div
                className={`border-b pb-4 ${
                  isDark ? 'border-[#e6b84c]/35' : 'border-[#9f1239]/25'
                }`}
              >
                <span
                  className={`inline-block px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-widest ${
                    isDark ? 'bg-[#c41e3a] text-[#fff5e4]' : 'bg-[#9f1239] text-[#fffaf0]'
                  }`}
                >
                  PROJECT 0{(selectedIndex ?? 0) + 1} // {selectedProject.category}
                </span>
                <h3
                  id="p2-modal-title"
                  className="mt-2 font-display text-4xl font-black uppercase"
                >
                  {selectedProject.title}
                </h3>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <p
                    className={`font-mono text-xs font-semibold ${
                      isDark ? 'text-[#e6b84c]' : 'text-[#b45309]'
                    }`}
                  >
                    {selectedProject.category} · {selectedProject.year}
                  </p>
                  {selectedProject.status === 'upcoming' && (
                    <span
                      className={`border px-1.5 py-0.5 font-mono text-[0.6rem] font-bold uppercase tracking-wider ${
                        isDark
                          ? 'border-[#e6b84c]/60 bg-[#e6b84c]/15 text-[#ffd25a]'
                          : 'border-[#b45309]/50 bg-[#fef3c7] text-[#92400e]'
                      }`}
                    >
                      IN PROGRESS
                    </span>
                  )}
                </div>
              </div>

              <p
                className={`mt-4 font-serif text-base leading-relaxed ${
                  isDark ? 'text-[#f7ebd4]' : 'text-[#2c151d]'
                }`}
              >
                {selectedProject.summary}
              </p>

              <ul
                className={`mt-5 space-y-2 border-t pt-4 font-serif text-sm ${
                  isDark
                    ? 'border-[#e6b84c]/30 text-[#e8d5b3]'
                    : 'border-[#9f1239]/20 text-[#4a2b36]'
                }`}
              >
                {selectedProject.focusNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span
                      className={`mt-1.5 h-2 w-2 shrink-0 rotate-45 ${
                        isDark ? 'bg-[#e6b84c]' : 'bg-[#9f1239]'
                      }`}
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>

              <div
                className={`mt-6 flex flex-col gap-4 border-t pt-4 ${
                  isDark ? 'border-[#e6b84c]/30' : 'border-[#9f1239]/20'
                }`}
              >
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`border px-2.5 py-0.5 font-mono text-xs ${
                        isDark
                          ? 'border-[#e6b84c]/50 text-[#e6b84c]'
                          : 'border-[#b45309]/40 bg-[#f6ebd4] font-semibold text-[#78350f]'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`p2-bevel inline-flex items-center gap-1.5 border px-4 py-2 font-display text-sm font-black uppercase tracking-wider transition ${
                          isDark
                            ? 'border-[#e6b84c] bg-[#e6b84c] text-[#1a0815] hover:bg-[#ffd25a]'
                            : 'border-[#4a1427] bg-[#9f1239] text-[#fffaf0] hover:bg-[#b45309]'
                        }`}
                      >
                        <FiExternalLink size={14} />
                        <span>LAUNCH LIVE ↗</span>
                      </a>
                    )}
                    {selectedProject.repoUrl && (
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`p2-bevel inline-flex items-center gap-1.5 border px-4 py-2 font-display text-sm font-black uppercase tracking-wider transition ${
                          isDark
                            ? 'border-[#e6b84c]/60 bg-[#0d0514] text-[#fff5e4] hover:border-[#e6b84c] hover:text-[#e6b84c]'
                            : 'border-[#4a1427]/50 bg-white text-[#1f0b14] hover:bg-[#4a1427] hover:text-white'
                        }`}
                      >
                        <FiGithub size={14} />
                        <span>GITHUB ↗</span>
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedIndex(null);
                      onWalkToEra?.('p5');
                    }}
                    className={`font-mono text-xs font-bold uppercase tracking-wider underline-offset-4 hover:underline ${
                      isDark ? 'text-[#e6b84c]' : 'text-[#9f1239]'
                    }`}
                  >
                    DISCUSS WORK →
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
