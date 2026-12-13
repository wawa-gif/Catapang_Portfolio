'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { PORTFOLIO_IDENTITY, SECTIONS, SectionId } from '@/lib/portfolio-data';
import MenuItem from './MenuItem';

interface PauseMenuProps {
  activeSection: SectionId;
  focusedSection: SectionId;
  onFocusSection: (id: SectionId) => void;
  onSelectSection: (id: SectionId) => void;
}

export default function PauseMenu({
  activeSection,
  focusedSection,
  onFocusSection,
  onSelectSection,
}: PauseMenuProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop Persistent Left Persona Command Menu */}
      <aside
        aria-label="Primary portfolio navigation"
        className="hidden shrink-0 flex-col items-start justify-between py-6 pl-6 pr-4 lg:flex lg:w-64 xl:w-72 xl:pl-20"
      >
        <div>
          {/* Crisp Identity Tag */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onSelectSection('home');
            }}
            className="mb-8 inline-block border-2 border-[#050505] bg-[#FFFFFF] px-4 py-2 text-[#050505] shadow-[4px_4px_0_#050505] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D9FF]"
          >
            <p className="font-mono text-xs font-bold uppercase tracking-wider">
              {PORTFOLIO_IDENTITY.fullName}
            </p>
            <p className="mt-0.5 font-mono text-[0.65rem] font-medium text-[#050505]/75">
              {PORTFOLIO_IDENTITY.title}
            </p>
          </a>

          {/* Tilted Stacked Menu */}
          <nav
            className="flex -rotate-[11deg] flex-col items-start gap-1"
            onMouseLeave={() => onFocusSection(activeSection)}
          >
            {SECTIONS.map((item, idx) => (
              <MenuItem
                key={item.id}
                item={item}
                index={idx}
                total={SECTIONS.length}
                isSelected={activeSection === item.id}
                isHighlighted={focusedSection === item.id}
                onHover={() => onFocusSection(item.id)}
                onSelect={() => onSelectSection(item.id)}
              />
            ))}
          </nav>
        </div>

        {/* Subtle Section Status Marker */}
        <div className="mt-8 border-l-2 border-[#00D9FF] pl-3 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-[#8CEAFF]/80">
          <p>{PORTFOLIO_IDENTITY.location}</p>
          <p className="mt-0.5 text-[#FFFFFF]/90">{PORTFOLIO_IDENTITY.availability}</p>
        </div>
      </aside>

      {/* Mobile / Tablet Compact Game-Style Header & Collapsible Menu */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-[#00D9FF]/35 bg-[#020B24]/92 px-4 py-3 backdrop-blur-md lg:hidden">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onSelectSection('home');
          }}
          className="border border-[#050505] bg-[#FFFFFF] px-3 py-1 font-display text-sm font-black italic uppercase tracking-wider text-[#050505] shadow-[3px_3px_0_#0055FF]"
        >
          {PORTFOLIO_IDENTITY.monogram}
        </a>

        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[0.68rem] font-bold uppercase tracking-widest text-[#8CEAFF]">
            {SECTIONS.find((s) => s.id === activeSection)?.index} //{' '}
            {SECTIONS.find((s) => s.id === activeSection)?.label}
          </span>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="p3-slant-strip inline-flex items-center gap-1.5 border border-[#00D9FF]/60 bg-[#061C54] px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9FF]"
          >
            {mobileOpen ? <FiX size={16} /> : <FiMenu size={16} />}
            <span>MENU</span>
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-x-0 top-[57px] z-50 border-b-2 border-[#00D9FF] bg-[#020B24]/98 px-6 py-6 shadow-2xl"
            >
              <nav className="flex -rotate-3 flex-col items-start gap-2" aria-label="Mobile navigation">
                {SECTIONS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setMobileOpen(false);
                        onSelectSection(item.id);
                      }}
                      className={`px-4 py-1 font-display text-2xl font-black italic uppercase tracking-tight transition ${
                        isActive
                          ? 'p3-wedge bg-[#FFFFFF] text-[#050505]'
                          : 'text-[#00D9FF] hover:text-white'
                      }`}
                    >
                      <span className="mr-2 font-mono text-xs opacity-70">{item.index}</span>
                      {item.label}
                    </a>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
