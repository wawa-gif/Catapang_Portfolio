'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useCallback, useEffect, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiVolume2, FiVolumeX } from 'react-icons/fi';
import {
  getMoonPhaseInfo,
  getTimeOfDayLabel,
  portfolioIdentity,
} from '@/lib/portfolio-data';
import {
  playCancelSfx,
  playDarkHourSfx,
  playMoveSfx,
  playSelectSfx,
} from '@/lib/p3-sfx';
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
}

const MENU_ITEMS: MenuEntry[] = [
  { id: 'projects', label: 'PROJECTS', caption: 'Inspect Selected Works', offsetClass: 'ml-0' },
  { id: 'about', label: 'ABOUT', caption: 'Read Protagonist Philosophy', offsetClass: 'ml-5 sm:ml-7' },
  { id: 'skills', label: 'SKILLS', caption: 'View Craft Triad & Stack', offsetClass: 'ml-2 sm:ml-3' },
  { id: 'experience', label: 'EXPERIENCE', caption: 'Review Social Link Internships', offsetClass: 'ml-0' },
  { id: 'status', label: 'STATUS', caption: 'Open Tactical Dossier', offsetClass: 'ml-6 sm:ml-9' },
  { id: 'contact', label: 'CONTACT', caption: 'Send Direct Transmission', offsetClass: 'ml-3 sm:ml-4' },
  { id: 'dark-hour', label: 'DARK HOUR', caption: 'Shift to the 25th Hour', offsetClass: 'ml-7 sm:ml-10' },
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
  const [blotKey, setBlotKey] = useState(0);
  const [showOpeningSplash, setShowOpeningSplash] = useState(true);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
    setNow(new Date());
    const clockTimer = window.setInterval(() => setNow(new Date()), 60_000);
    const splashTimer = window.setTimeout(() => setShowOpeningSplash(false), 480);
    return () => {
      window.clearInterval(clockTimer);
      window.clearTimeout(splashTimer);
    };
  }, []);

  const isDarkHour = mounted && resolvedTheme === 'dark-hour';

  const triggerBlot = useCallback(() => {
    if (!prefersReducedMotion) {
      setBlotKey((prev) => prev + 1);
    }
  }, [prefersReducedMotion]);

  const toggleDarkHour = useCallback(() => {
    playDarkHourSfx(sfxEnabled);
    setTheme(isDarkHour ? 'velvet' : 'dark-hour');
  }, [isDarkHour, setTheme, sfxEnabled]);

  const openSubView = useCallback(
    (view: Exclude<PortfolioView, 'menu'>) => {
      playSelectSfx(sfxEnabled);
      triggerBlot();
      setFocusedMenuId(view);
      setActiveView(view);
    },
    [sfxEnabled, triggerBlot]
  );

  const returnToMenu = useCallback(() => {
    playCancelSfx(sfxEnabled);
    triggerBlot();
    setActiveView('menu');
  }, [sfxEnabled, triggerBlot]);

  const activateMenuItem = useCallback(
    (id: MenuItemId) => {
      if (id === 'dark-hour') {
        toggleDarkHour();
        return;
      }
      openSubView(id);
    },
    [openSubView, toggleDarkHour]
  );

  const moveFocus = useCallback(
    (id: MenuItemId) => {
      if (focusedMenuId !== id) {
        playMoveSfx(sfxEnabled);
        setFocusedMenuId(id);
      }
    },
    [focusedMenuId, sfxEnabled]
  );

  const cycleSubView = useCallback(
    (delta: number) => {
      if (activeView === 'menu') return;
      const idx = SUB_VIEWS.indexOf(activeView);
      const next = SUB_VIEWS[(idx + delta + SUB_VIEWS.length) % SUB_VIEWS.length];
      openSubView(next);
    },
    [activeView, openSubView]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeView === 'menu') {
        const idx = MENU_ITEMS.findIndex((item) => item.id === focusedMenuId);
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          const next = MENU_ITEMS[(idx + 1) % MENU_ITEMS.length];
          moveFocus(next.id);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = MENU_ITEMS[(idx - 1 + MENU_ITEMS.length) % MENU_ITEMS.length];
          moveFocus(prev.id);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          activateMenuItem(focusedMenuId);
        }
      } else if (e.key === 'Escape') {
        returnToMenu();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeView, activateMenuItem, focusedMenuId, moveFocus, returnToMenu]);

  const focusedIdx = Math.max(
    1,
    MENU_ITEMS.findIndex((item) => item.id === focusedMenuId) + 1
  );
  const focusedEntry = MENU_ITEMS[focusedIdx - 1] ?? MENU_ITEMS[0];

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
      <P3Backdrop activeView={activeView} focusedIndex={focusedIdx} />

      {/* Opening Pause Splash (inspired by Ultipuk pause_ui.gd 10-frame reveal) */}
      <AnimatePresence>
        {showOpeningSplash && !prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[var(--p3-bg-deep)]"
          >
            <motion.div
              initial={{ scale: 0.15, opacity: 1 }}
              animate={{ scale: 4.5, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="h-96 w-96 rounded-full border-[18px] border-[var(--p3-white)] bg-[var(--p3-accent)]/40"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dual-Circle Blot Menu Transition Overlay (Ultipuk blot_transition_progress) */}
      <AnimatePresence>
        {blotKey > 0 && !prefersReducedMotion && (
          <motion.div
            key={blotKey}
            aria-hidden="true"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: 'easeOut' }}
            className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
          >
            <motion.div
              initial={{ scale: 0.1, opacity: 0.92 }}
              animate={{ scale: 4.2, opacity: 0 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/3 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--p3-accent)]"
            />
            <motion.div
              initial={{ scale: 0.08, opacity: 0.95 }}
              animate={{ scale: 3.8, opacity: 0 }}
              transition={{ duration: 0.34, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-2/3 top-1/3 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--p3-white)]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top-Left Crisp White Wallet-Style Status Box */}
      <div className="fixed left-4 top-4 z-40 sm:left-12 sm:top-5 md:left-20">
        <button
          type="button"
          onClick={() => {
            if (activeView !== 'menu') returnToMenu();
          }}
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
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 flex min-h-screen items-center justify-center px-4 pb-24 pt-24 sm:px-8 md:justify-start md:pl-[35vw] lg:pl-[38vw]"
          >
            {/* Center-Stage Tilted Command Stack (-12°, bottom-to-top staggered spawn + twitch cursor) */}
            <nav
              aria-label="Persona 3 Reload Pause Menu"
              className="flex -rotate-[12deg] flex-col items-start -space-y-1.5 sm:-space-y-2"
            >
              {MENU_ITEMS.map((item, idx) => {
                const isFocused = focusedMenuId === item.id;
                const displayLabel =
                  item.id === 'dark-hour' && isDarkHour ? 'VELVET MODE' : item.label;
                const spawnDelay = (MENU_ITEMS.length - 1 - idx) * 0.04;

                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: -24 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: isFocused ? 1.12 : 1,
                    }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            opacity: { duration: 0.32, delay: spawnDelay },
                            y: { duration: 0.36, delay: spawnDelay, ease: [0.22, 1, 0.36, 1] },
                            scale: { type: 'spring', stiffness: 460, damping: 22 },
                          }
                    }
                    onMouseEnter={() => moveFocus(item.id)}
                    onFocus={() => moveFocus(item.id)}
                    onClick={() => activateMenuItem(item.id)}
                    className={`group relative inline-flex items-center px-6 py-0.5 text-left font-display text-[2.65rem] font-black italic uppercase leading-[0.94] tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p3-accent)] sm:text-[3.35rem] lg:text-[3.75rem] ${
                      item.offsetClass
                    } ${isFocused ? 'z-20' : 'z-10 hover:scale-105'}`}
                  >
                    {isFocused && (
                      <>
                        {/* Layer 1: Hot Pink Jagged Edge */}
                        <motion.span
                          layoutId="p3-skill-pink"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 520, damping: 32 }
                          }
                          className="p3-skill-pink pointer-events-none absolute -inset-x-4 -inset-y-1.5 translate-x-1 translate-y-1 bg-[var(--p3-magenta)]"
                        />
                        {/* Layer 2: Swept Crisp White Wedge with 1.2s P3R Twitch */}
                        <motion.span
                          layoutId="p3-skill-wedge"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 560, damping: 34 }
                          }
                          className="p3-skill-wedge p3-cursor-twitch pointer-events-none absolute -inset-x-3 -inset-y-1 bg-[var(--p3-white)]"
                        />
                      </>
                    )}

                    {/* Active Black + Diagonal Red Split Text vs Shimmering Water-Ripple Text */}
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
                      <span className="p3-ripple-text relative z-10 drop-shadow-[2px_3px_0_rgba(4,21,138,0.85)]">
                        {displayLabel}
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </nav>

            {/* Far-Right Stacked Core Stack / Vitals Badges */}
            <aside
              aria-label="Core stack vitals"
              className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-4 md:flex sm:right-6"
            >
              <div className="mb-1 flex items-center gap-2 bg-[var(--p3-black)]/70 px-3 py-1 backdrop-blur-sm">
                <span className="font-display text-sm font-black italic text-white">
                  {dateString} {weekdayString}
                </span>
                <span className="font-mono text-[0.62rem] font-bold text-[var(--p3-gold)]">
                  {moonInfo ? `${moonInfo.daysToFullMoon}D` : ''}
                </span>
                <span className="font-mono text-[0.6rem] text-p3-accent">{timeLabel}</span>
              </div>

              {STACK_VITALS.map((item, idx) => (
                <motion.button
                  key={item.code}
                  type="button"
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.08 + idx * 0.06 }}
                  onClick={() => openSubView('skills')}
                  title={`${item.label} — View Skills`}
                  className="group relative flex flex-col items-end transition-transform hover:-translate-x-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--p3-accent)]"
                >
                  <div className="relative flex items-center">
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--p3-white)] bg-[var(--p3-accent)] font-display text-xl font-black italic text-[var(--p3-black)] shadow-[3px_3px_0_var(--p3-black)] transition-colors group-hover:bg-[var(--p3-white)]">
                      {item.code}
                    </div>
                    <div className="-ml-3 h-6 w-7 -skew-x-12 border border-[var(--p3-border)] bg-[var(--p3-black)]/90 shadow-[2px_2px_0_var(--p3-black)]" />
                  </div>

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
                </motion.button>
              ))}
            </aside>
          </motion.main>
        ) : (
          <motion.main
            key={`p3-sub-${activeView}`}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 36, scale: 0.985 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 min-h-screen px-4 pb-32 pt-20 sm:px-6 md:pl-[33vw] lg:pl-[34vw] lg:pr-10"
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
                      onClick={() => openSubView(view)}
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
                onClick={returnToMenu}
                className="p3-wedge bg-[var(--p3-white)] px-5 py-1.5 font-mono text-xs font-extrabold uppercase tracking-wider text-[var(--p3-black)] shadow-[4px_4px_0_var(--p3-black)] transition hover:bg-[var(--p3-crimson)] hover:text-white"
              >
                ✕ BACK TO MENU
              </button>
            </div>

            {/* Active Sub-Screen Content */}
            {activeView === 'projects' && (
              <P3Projects compact onDiscuss={() => openSubView('contact')} />
            )}
            {activeView === 'about' && (
              <P3AboutStatus
                mode="about"
                onNavigate={(view) => openSubView(view)}
              />
            )}
            {activeView === 'skills' && <P3AboutStatus mode="skills" />}
            {activeView === 'experience' && <P3ExperienceLinks compact />}
            {activeView === 'status' && (
              <P3Hero compact onNavigate={(view) => openSubView(view)} />
            )}
            {activeView === 'contact' && <P3ContactFooter compact />}
          </motion.main>
        )}
      </AnimatePresence>

      {/* Bottom-Right P3R Command Guide (with solid dark backdrop on sub-screens to prevent overlap) */}
      <aside
        aria-label="Command prompt guide"
        className={`fixed bottom-3 right-3 z-30 flex flex-col items-end gap-1.5 sm:bottom-4 sm:right-5 ${
          activeView !== 'menu'
            ? 'p3-clip-slant-both border border-[var(--p3-border)] bg-[var(--p3-black)]/85 px-5 py-2.5 shadow-[4px_4px_0_var(--p3-black)] backdrop-blur-md'
            : ''
        }`}
      >
        <div className="min-w-[160px] border-b-2 border-[var(--p3-white)] pb-1 text-right">
          <p className="font-display text-xl font-extrabold italic leading-none tracking-wide text-white drop-shadow-[2px_2px_0_var(--p3-black)] sm:text-2xl">
            {currentCaption}
          </p>
          <p className="font-mono text-[0.65rem] text-p3-muted">
            {currentHeading} // Command
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 font-mono text-xs font-bold tracking-wider text-white drop-shadow-[1px_1px_0_var(--p3-black)]">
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
              onClick={returnToMenu}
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

          <button
            type="button"
            onClick={() => setSfxEnabled((prev) => !prev)}
            aria-label={sfxEnabled ? 'Mute UI sound effects' : 'Enable UI sound effects'}
            className="inline-flex items-center gap-1 border border-[var(--p3-border)] bg-black/55 px-2 py-0.5 text-[0.62rem] text-p3-muted transition hover:text-white"
          >
            {sfxEnabled ? <FiVolume2 size={12} /> : <FiVolumeX size={12} />}
            <span>{sfxEnabled ? 'SFX' : 'MUTE'}</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
