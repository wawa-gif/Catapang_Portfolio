'use client';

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

export default function P3PortfolioShell() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');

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

  return (
    <div className="relative min-h-screen overflow-x-hidden text-p3-ink">
      <P3Backdrop activeSection={activeSection} />
      <P3Navigation activeSection={activeSection} />
      <P3CalendarHud />

      <main className="relative z-10">
        <P3Hero />
        <P3Projects />
        <P3AboutStatus />
        <P3ExperienceLinks />
      </main>

      <div className="relative z-10">
        <P3ContactFooter />
      </div>
    </div>
  );
}
