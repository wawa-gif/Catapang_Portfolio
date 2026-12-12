import P3AboutStatus from '@/components/P3AboutStatus';
import P3Backdrop from '@/components/P3Backdrop';
import P3CalendarHud from '@/components/P3CalendarHud';
import P3ContactFooter from '@/components/P3ContactFooter';
import P3ExperienceLinks from '@/components/P3ExperienceLinks';
import P3Hero from '@/components/P3Hero';
import P3Navigation from '@/components/P3Navigation';
import P3Projects from '@/components/P3Projects';

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden text-p3-ink">
      <P3Backdrop />
      <P3Navigation />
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
