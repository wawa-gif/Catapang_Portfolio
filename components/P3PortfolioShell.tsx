'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useCallback, useEffect, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import {
  getMoonPhaseInfo,
  getTimeOfDayLabel,
  portfolioIdentity,
} from '@/lib/portfolio-data';
import P3AboutStatus from './P3AboutStatus';
import P3Backdrop from './P3Backdrop';
import P3ContactFooter from './P3ContactFooter';
import P3ExperienceLinks from './P3ExperienceLinks';
import P3Hero from './P3Hero';
import P3Projects from './P3Projects';

export type PortfolioView =
  | 'menu'
  | 'projects'
  | 'about'
  | 'skills'
  | 'experience'
  | 'status'
  | 'contact';

type MenuItemId = Exclude<PortfolioView, 'menu'> | 'dark-hour';

interface MenuEntry {
  id: MenuItemId;
  label: string;
  caption: string;
  offsetClass: string;
  tone: 'cyan' | 'ice';
}

const MENU_ITEMS: MenuEntry[] = [
  {
    id: 'projects',
    label: 'PROJECTS',
    caption: 'Inspect Selected Works',
    offsetClass: 'ml-0',
    tone: 'cyan',
  },
  {
    id: 'about',
    label: 'ABOUT',
    caption: 'Read Protagonist Philosophy',
    offsetClass: 'ml-5 sm:ml-7',
    tone: 'ice',
  },
  {
    id: 'skills',
    label: 'SKILLS',
    caption: 'View Craft Triad & Stack',
    offsetClass: 'ml-2 sm:ml-3',
    tone: 'ice',
  },
  {
    id: 'experience',
    label: 'EXPERIENCE',
    caption: 'Review Social Link Internships',
    offsetClass: 'ml-0',
    tone: 'cyan',
  },
  {
    id: 'status',
    label: 'STATUS',
    caption: 'Open Tactical Dossier',
    offsetClass: 'ml-6 sm:ml-9',
    tone: 'cyan',
  },
  {
    id: 'contact',
    label: 'CONTACT',
    caption: 'Send Direct Transmission',
    offsetClass: 'ml-3 sm:ml-4',
    tone: 'ice',
  },
  {
    id: 'dark-hour',
    label: 'DARK HOUR',
    caption: 'Shift to the 25th Hour',
    offsetClass: 'ml-7 sm:ml-10',
    tone: 'cyan',
  },
];

const SUB_VIEWS: Exclude<PortfolioView, 'menu'>[] = [
  'projects',
  'about',
  'skills',
  'experience',
  'status',
  'contact',
];

const STACK_VITALS = [
  { code: 'C', label: 'Core Systems', hp: 88, sp: 84 },
  { code: 'JS', label: 'Interactive UI', hp: 94, sp: 90 },
  { code: 'HTML', label: 'Editorial Structure', hp: 96, sp: 86 },
  { code: 'SQL', label: 'Data Queries', hp: 85, sp: 82 },
];

export default function P3PortfolioShell() {
  const [activeView, setActiveView] = useState<PortfolioView>('menu');
  const [focusedMenuId, setFocusedMenuId] = useState<MenuItemId>('projects');
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const isDarkHour = mounted && resolvedTheme === 'dark-hour';

  const toggleDarkHour = useCallback(() => {
    setTheme(isDarkHour ? 'velvet' : 'dark-hour');
  }, [isDarkHour, setTheme]);

  const activateMenuItem = useCallback(
    (id: MenuItemId) => {
      if (id === 'dark-hour') {
        toggleDarkHour();
        return;
      }
      setFocusedMenuId(id);
      setActiveView(id);
    },
    [toggleDarkHour]
  );

  const cycleSubView = useCallback(
    (delta: number) => {
      if (activeView === 'menu') return;
      const idx = SUB_VIEWS.indexOf(activeView);
      const next = SUB_VIEWS[(idx + delta + SUB_VIEWS.length) % SUB_VIEWS.length];
      setActiveView(next);
      setFocusedMenuId(next);
    },
    [activeView]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeView === 'menu') {
        const idx = MENU_ITEMS.findIndex((item) => item.id === focusedMenuId);
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          const next = MENU_ITEMS[(idx + 1) % MENU_ITEMS.length];
          setFocusedMenuId(next.id);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = MENU_ITEMS[(idx - 1 + MENU_ITEMS.length) % MENU_ITEMS.length];
          setFocusedMenuId(prev.id);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          activateMenuItem(focusedMenuId);
        }
      } else if (e.key === 'Escape') {
        setActiveView('menu');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeView, activateMenuItem, focusedMenuId]);

  const focusedEntry =
    MENU_ITEMS.find((item) => item.id === focusedMenuId) ?? MENU_ITEMS[0];

  const currentCaption =
    activeView === 'menu'
      ? focusedEntry.id === 'dark-hour' && isDarkHour
        ? 'Return to Velvet Blue'
        : focusedEntry.caption
      : MENU_ITEMS.find((item) => item.id === activeView)?.caption ?? 'Command';

  const currentHeading =
    activeView === 'menu'
      ? focusedEntry.id === 'dark-hour' && isDarkHour
        ? 'Exit Dark Hour'
        : focusedEntry.label
      : activeView.toUpperCase();

  const currentDate = now ?? new Date(Date.UTC(2026, 0, 1, 12, 0, 0));
  const dateString = mounted
    ? `${currentDate.getMonth() + 1}/${currentDate.getDate()}`
    : '--/--';
  const weekdayString = mounted
    ? currentDate.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()
    : '---';
  const moonInfo = mounted ? getMoonPhaseInfo(currentDate) : null;
  const timeLabel = mounted
    ? isDarkHour
      ? '00:00 DARK HOUR'
      : getTimeOfDayLabel(currentDate)
    : 'STANDBY';

  return (
    <div className="relative min-h-screen overflow-x-hidden text-p3-ink">
      <P3Backdrop activeView={activeView} />

      {/* Top-Left Crisp White Wallet-Style Status Box (matching ¥ 8,413 box) */}
      <div className="fixed left-4 top-4 z-40 sm:left-12 sm:top-5 md:left-20">
        <button
          type="button"
          onClick={() => setActiveView('menu')}
          className="p3-white-box block px-3.5 py-1.5 text-left transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p3-accent)] sm:px-5 sm:py-2"
        >
          <p className="font-mono text-xs font-extrabold leading-none tracking-wider sm:text-base">
            {portfolioIdentity.fullName}
          </p>
          <p className="mt-1 font-mono text-[0.58rem] font-semibold tracking-wide opacity-80 sm:text-[0.65rem]">
            {activeView === 'menu' ? 'creative developer · PH' : '← return to main menu'}
          </p>
        </button>
      </div>

      {/* Main Pause Menu Hub vs Sub-Screen Stage */}
      <AnimatePresence mode="wait">
        {activeView === 'menu' ? (
          <motion.main
            key="p3-pause-menu"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 flex min-h-screen items-center justify-center px-4 pb-24 pt-24 sm:px-8 md:justify-start md:pl-[35vw] lg:pl-[38vw]"
          >
            {/* Center-Stage Tilted Command Stack (-12°, matching SKILL / ITEM / EQUIP...) */}
            <nav
              aria-label="Persona 3 Reload Pause Menu"
              className="flex -rotate-[12deg] flex-col items-start -space-y-1.5 sm:-space-y-2"
            >
              {MENU_ITEMS.map((item) => {
                const isFocused = focusedMenuId === item.id;
                const displayLabel =
                  item.id === 'dark-hour' && isDarkHour ? 'VELVET MODE' : item.label;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setFocusedMenuId(item.id)}
                    onFocus={() => setFocusedMenuId(item.id)}
                    onClick={() => activateMenuItem(item.id)}
                    className={`group relative inline-flex items-center px-6 py-0.5 text-left font-display text-[2.65rem] font-black italic uppercase leading-[0.94] tracking-tight transition-transform duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p3-accent)] sm:text-[3.35rem] lg:text-[3.75rem] ${
                      item.offsetClass
                    } ${isFocused ? 'z-20 scale-110' : 'z-10 hover:scale-105'}`}
                  >
                    {isFocused && (
                      <>
                        {/* Layer 1: Hot Pink Jagged Edge */}
                        <motion.span
                          layoutId="p3-skill-pink"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 460, damping: 32 }
                          }
                          className="p3-skill-pink pointer-events-none absolute -inset-x-4 -inset-y-1.5 translate-x-1 translate-y-1 bg-[var(--p3-magenta)]"
                        />
                        {/* Layer 2: Swept Crisp White Wedge */}
                        <motion.span
                          layoutId="p3-skill-wedge"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 480, damping: 34 }
                          }
                          className="p3-skill-wedge pointer-events-none absolute -inset-x-3 -inset-y-1 bg-[var(--p3-white)]"
                        />
                      </>
                    )}

                    {/* Active Black + Diagonal Red Split Text vs Cyan/Ice Inactive Text */}
                    {isFocused ? (
                      <span className="relative z-10 inline-block">
                        <span className="block text-[var(--p3-black)]">{displayLabel}</span>
                        <span
                          aria-hidden="true"
                          className="p3-split-red pointer-events-none absolute inset-0 block text-[var(--p3-crimson)]"
                        >
                          {displayLabel}
                        </span>
                      </span>
                    ) : (
                      <span
                        className={`relative z-10 transition-colors ${
                          item.tone === 'cyan'
                            ? 'text-[var(--p3-accent)]'
                            : 'text-[var(--p3-ice)]'
                        } drop-shadow-[2px_3px_0_rgba(4,21,138,0.85)] group-hover:text-white`}
                      >
                        {displayLabel}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Far-Right Stacked Core Stack / Vitals Badges (matching 4 party portraits on right) */}
            <aside
              aria-label="Core stack vitals"
              className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-4 md:flex sm:right-6"
            >
              {/* Compact Date & Moon Tag */}
              <div className="mb-1 flex items-center gap-2 bg-[var(--p3-black)]/65 px-3 py-1 backdrop-blur-sm">
                <span className="font-display text-sm font-black italic text-white">
                  {dateString} {weekdayString}
                </span>
                <span className="font-mono text-[0.62rem] font-bold text-[var(--p3-gold)]">
                  {moonInfo ? `${moonInfo.daysToFullMoon}D` : ''}
                </span>
                <span className="font-mono text-[0.6rem] text-p3-accent">{timeLabel}</span>
              </div>

              {STACK_VITALS.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => activateMenuItem('skills')}
                  title={`${item.label} — View Skills`}
                  className="group relative flex flex-col items-end transition-transform hover:-translate-x-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--p3-accent)]"
                >
                  <div className="relative flex items-center">
                    {/* Circular Tech Crest */}
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--p3-white)] bg-[var(--p3-accent)] font-display text-xl font-black italic text-[var(--p3-black)] shadow-[3px_3px_0_var(--p3-black)] transition-colors group-hover:bg-[var(--p3-white)]">
                      {item.code}
                    </div>
                    {/* Angled Dark Wing behind crest */}
                    <div className="-ml-3 h-6 w-7 -skew-x-12 border border-[var(--p3-border)] bg-[var(--p3-black)]/90 shadow-[2px_2px_0_var(--p3-black)]" />
                  </div>

                  {/* Slanted HP (Cyan) & SP (Gold) Dual Bars */}
                  <div className="-mt-1.5 flex w-20 -rotate-6 flex-col gap-0.5 bg-[var(--p3-white)] p-1 shadow-[3px_3px_0_var(--p3-black)]">
                    <div className="h-1.5 w-full bg-[var(--p3-black)]/85">
                      <div
                        className="h-full bg-[var(--p3-accent)]"
                        style={{ width: `${item.hp}%` }}
                      />
                    </div>
                    <div className="h-1.5 w-full bg-[var(--p3-black)]/85">
                      <div
                        className="h-full bg-[var(--p3-gold)]"
                        style={{ width: `${item.sp}%` }}
                      />
                    </div>
                  </div>
                </button>
              ))}
            </aside>
          </motion.main>
        ) : (
          <motion.main
            key={`p3-sub-${activeView}`}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 min-h-screen px-4 pb-24 pt-20 sm:px-6 md:pl-[33vw] lg:pl-[34vw] lg:pr-10"
          >
            {/* Sub-Screen Shoulder Bar (< PREV // NEXT > // BACK TO MENU) */}
            <div className="mx-auto mb-6 flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 border-b border-[var(--p3-border)] pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => cycleSubView(-1)}
                  className="p3-shoulder-badge inline-flex items-center gap-1 px-3 py-1 font-mono text-[0.68rem] font-extrabold uppercase tracking-wider transition hover:bg-[var(--p3-crimson)] hover:text-white"
                >
                  <FiChevronLeft size={14} className="text-[var(--p3-crimson)]" />
                  <span>PREV</span>
                </button>

                <button
                  type="button"
                  onClick={() => cycleSubView(1)}
                  className="p3-shoulder-badge inline-flex items-center gap-1 px-3 py-1 font-mono text-[0.68rem] font-extrabold uppercase tracking-wider transition hover:bg-[var(--p3-crimson)] hover:text-white"
                >
                  <span>NEXT</span>
                  <FiChevronRight size={14} className="text-[var(--p3-crimson)]" />
                </button>

                <div className="ml-1 hidden flex-wrap gap-1 xl:flex">
                  {SUB_VIEWS.map((view) => (
                    <button
                      key={view}
                      type="button"
                      onClick={() => {
                        setActiveView(view);
                        setFocusedMenuId(view);
                      }}
                      className={`p3-clip-slant-both px-3 py-1 font-display text-xs font-extrabold italic uppercase tracking-wider transition ${
                        activeView === view
                          ? 'bg-[var(--p3-white)] text-[var(--p3-crimson)]'
                          : 'bg-[var(--p3-black)]/55 text-p3-muted hover:text-white'
                      }`}
                    >
                      {view}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveView('menu')}
                className="p3-wedge bg-[var(--p3-white)] px-5 py-1.5 font-mono text-xs font-extrabold uppercase tracking-wider text-[var(--p3-black)] shadow-[4px_4px_0_var(--p3-black)] transition hover:bg-[var(--p3-crimson)] hover:text-white"
              >
                ✕ BACK TO MENU
              </button>
            </div>

            {/* Active Sub-Screen Content */}
            {activeView === 'projects' && (
              <P3Projects compact onDiscuss={() => setActiveView('contact')} />
            )}
            {activeView === 'about' && <P3AboutStatus mode="about" />}
            {activeView === 'skills' && <P3AboutStatus mode="skills" />}
            {activeView === 'experience' && <P3ExperienceLinks compact />}
            {activeView === 'status' && (
              <P3Hero
                compact
                onNavigate={(view) => {
                  setActiveView(view);
                  setFocusedMenuId(view);
                }}
              />
            )}
            {activeView === 'contact' && <P3ContactFooter compact />}
          </motion.main>
        )}
      </AnimatePresence>

      {/* Bottom-Right P3R Command Guide (exact match to Use a Skill / Command + (A) Confirm (B) Close) */}
      <aside
        aria-label="Command prompt guide"
        className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-1.5 sm:bottom-5 sm:right-6"
      >
        <div className="min-w-[160px] border-b-2 border-[var(--p3-white)] pb-1 text-right">
          <p className="font-display text-xl font-extrabold italic leading-none tracking-wide text-white drop-shadow-[2px_2px_0_var(--p3-black)] sm:text-2xl">
            {currentCaption}
          </p>
          <p className="font-mono text-[0.65rem] text-p3-muted">
            {currentHeading} // Command
          </p>
        </div>

        <div className="flex items-center gap-3.5 font-mono text-xs font-bold tracking-wider text-white drop-shadow-[1px_1px_0_var(--p3-black)]">
          {activeView === 'menu' ? (
            <button
              type="button"
              onClick={() => activateMenuItem(focusedMenuId)}
              className="inline-flex items-center gap-1.5 transition hover:text-p3-accent"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] border-[var(--p3-white)] bg-[var(--p3-black)] text-[0.65rem] font-black text-white">
                A
              </span>
              <span>Confirm</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setActiveView('menu')}
              className="inline-flex items-center gap-1.5 transition hover:text-p3-accent"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] border-[var(--p3-white)] bg-[var(--p3-black)] text-[0.65rem] font-black text-white">
                B
              </span>
              <span>Back</span>
            </button>
          )}

          <button
            type="button"
            onClick={toggleDarkHour}
            className="inline-flex items-center gap-1.5 transition hover:text-p3-accent"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] border-[var(--p3-white)] bg-[var(--p3-crimson)] text-[0.65rem] font-black text-white">
              {activeView === 'menu' ? 'B' : 'Y'}
            </span>
            <span>{isDarkHour ? 'Velvet Blue' : 'Dark Hour'}</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
