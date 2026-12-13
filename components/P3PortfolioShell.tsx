'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { navItems } from '@/lib/portfolio-data';
import P3AboutStatus from './P3AboutStatus';
import P3Backdrop from './P3Backdrop';
import P3CalendarHud from './P3CalendarHud';
import P3ContactFooter from './P3ContactFooter';
import P3ExperienceLinks from './P3ExperienceLinks';
import P3Hero from './P3Hero';
import P3Navigation from './P3Navigation';
import P3Projects from './P3Projects';

export type SectionId = 'home' | 'projects' | 'about' | 'experience' | 'contact';

const COMMAND_CAPTIONS: Record<SectionId, { title: string; sub: string }> = {
  home: { title: 'Main Menu', sub: 'Select a Command' },
  projects: { title: 'Compendium', sub: 'Inspect Selected Works' },
  about: { title: 'Status Screen', sub: 'Craft Triad & Philosophy' },
  experience: { title: 'Social Links', sub: 'Internships & Operations' },
  contact: { title: 'System Link', sub: 'Send Transmission' },
};

export default function P3PortfolioShell() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.3, 0.55] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const isDarkHour = mounted && resolvedTheme === 'dark-hour';
  const caption = COMMAND_CAPTIONS[activeSection] ?? COMMAND_CAPTIONS.home;

  return (
    <div className="relative min-h-screen overflow-x-hidden text-p3-ink">
      <P3Backdrop activeSection={activeSection} />
      <P3Navigation activeSection={activeSection} />
      <P3CalendarHud />

      <main className="relative z-10 lg:pl-56 xl:pl-72">
        <P3Hero />
        <P3Projects />
        <P3AboutStatus />
        <P3ExperienceLinks />
      </main>

      <div className="relative z-10 lg:pl-56 xl:pl-72">
        <P3ContactFooter />
      </div>

      {/* Bottom-Right P3R Guide Bar (Screen 38/96) */}
      <aside
        aria-label="Command prompt guide"
        className="fixed bottom-4 right-5 z-30 hidden flex-col items-end gap-1.5 lg:flex"
      >
        <div className="border-b-2 border-[var(--p3-white)] pb-1 text-right">
          <p className="font-display text-lg font-extrabold italic leading-none tracking-wide text-white drop-shadow-[2px_2px_0_var(--p3-black)]">
            {caption.title}
          </p>
          <p className="font-mono text-[0.65rem] text-p3-muted">Guide // {caption.sub}</p>
        </div>

        <div className="flex items-center gap-3 font-mono text-[0.68rem] font-bold tracking-wider text-white drop-shadow-[1px_1px_0_var(--p3-black)]">
          <a href="#projects" className="inline-flex items-center gap-1.5 hover:text-p3-accent">
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[var(--p3-black)] bg-white text-[0.6rem] font-black text-[var(--p3-black)]">
              A
            </span>
            <span>Projects</span>
          </a>
          <button
            type="button"
            onClick={() => setTheme(isDarkHour ? 'velvet' : 'dark-hour')}
            className="inline-flex items-center gap-1.5 hover:text-p3-accent"
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[var(--p3-black)] bg-[var(--p3-crimson)] text-[0.6rem] font-black text-white">
              B
            </span>
            <span>{isDarkHour ? 'Velvet Mode' : 'Dark Hour'}</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
