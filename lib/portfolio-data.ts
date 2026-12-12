export interface ProjectItem {
  id: string;
  arcanaNumber: string;
  arcanaName: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  focusNotes: string[];
  tags: string[];
}

export interface SocialStat {
  label: string;
  value: number;
  detail: string;
}

export interface ExperienceItem {
  linkCode: string;
  rankLabel: string;
  rankSegments: number;
  organization: string;
  role: string;
  bullets: string[];
}

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const portfolioIdentity = {
  monogram: 'N.C.',
  firstName: 'NATHAN',
  lastName: 'CATAPANG',
  fullName: 'Nathan Catapang',
  roleBadge: 'CREATIVE DEVELOPER // PHILIPPINES',
  headline: 'Designing calm, editorial digital experiences with precise engineering.',
  intro:
    'I build immersive websites that feel like curated archives—layered, thoughtful, and quietly bold.',
  availabilityPills: [
    'Available for select projects',
    'Current focus: Developing Myself',
  ],
  dossierFocus: 'Thoughtful systems, editorial rhythm, and lasting visual clarity.',
  location: 'Remote / Philippines',
  experienceSummary: 'C, JavaScript, HTML, SQL, and more',
  coreArsenal: ['C', 'JavaScript', 'HTML', 'SQL'],
  aboutHeading: 'An archive of crafted digital sensations.',
  aboutParagraphs: [
    'I approach each site as an editorial system with rhythm, pacing, and deliberate motion. The goal is to make interactions feel calm, memorable, and deeply intentional.',
    'From the architecture to the details, I design with a strong sense of hierarchy and a premium visual language that feels timeless rather than trendy.',
  ],
  contactHeading: "Let's build something lasting.",
  email: 'nathanjamescatapang022@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/nathan-james-catapang-b9027b306/',
};

export const navItems: NavItem[] = [
  { label: 'HOME', href: '#home', id: 'home' },
  { label: 'PROJECTS', href: '#projects', id: 'projects' },
  { label: 'STATUS', href: '#about', id: 'about' },
  { label: 'LINKS', href: '#experience', id: 'experience' },
  { label: 'CONTACT', href: '#contact', id: 'contact' },
];

export const projects: ProjectItem[] = [
  {
    id: 'archive-atlas',
    arcanaNumber: 'I',
    arcanaName: 'THE MAGICIAN',
    title: 'Archive Atlas',
    category: 'Digital Systems',
    year: '2025',
    summary:
      'A tactile interface for preserving and exploring cultural archives through layered storytelling.',
    focusNotes: [
      'Tactile archival interface built around structured cultural discovery.',
      'Layered storytelling pacing with deliberate visual hierarchy.',
      'Structured data & front-end architecture across C, JavaScript, HTML, and SQL.',
    ],
    tags: ['C', 'JavaScript', 'HTML', 'SQL'],
  },
  {
    id: 'studio-notes',
    arcanaNumber: 'II',
    arcanaName: 'THE PRIESTESS',
    title: 'Studio Notes',
    category: 'Editorial Platform',
    year: '2024',
    summary:
      'A reading experience that turns long-form content into immersive, magazine-like journeys.',
    focusNotes: [
      'Editorial reading cadence crafted for long-form digital narratives.',
      'Magazine-inspired composition balancing typography and negative space.',
      'Responsive web foundation combining HTML, JavaScript, SQL, and C.',
    ],
    tags: ['C', 'JavaScript', 'HTML', 'SQL'],
  },
  {
    id: 'northline',
    arcanaNumber: 'XVII',
    arcanaName: 'THE STAR',
    title: 'Northline',
    category: 'Brand Experience',
    year: '2023',
    summary:
      'A minimal yet expressive product launch site with calm motion and strong editorial rhythm.',
    focusNotes: [
      'Minimal product launch architecture with restrained, expressive motion.',
      'Strong editorial rhythm guiding visitor focus from headline to action.',
      'Built on core engineering fundamentals in C, JavaScript, HTML, and SQL.',
    ],
    tags: ['C', 'JavaScript', 'HTML', 'SQL'],
  },
];

export const socialStats: SocialStat[] = [
  {
    label: 'SYSTEMS',
    value: 88,
    detail: 'Structured engineering, database foundations, and clean architecture.',
  },
  {
    label: 'AESTHETICS',
    value: 92,
    detail: 'Editorial hierarchy, typographic clarity, and timeless composition.',
  },
  {
    label: 'MOTION',
    value: 85,
    detail: 'Calm, deliberate pacing and tactile interactive transitions.',
  },
];

export const experiences: ExperienceItem[] = [
  {
    linkCode: 'LINK 01',
    rankLabel: 'RANK MAX',
    rankSegments: 10,
    organization: 'Diliman Preparatory School',
    role: 'Student Intern',
    bullets: [
      'Managed computer laboratory inventory and equipment.',
      'Installed and configured Wi-Fi and Windows software.',
      'Developed a basic application.',
      'Assisted in managing the institution’s network.',
    ],
  },
  {
    linkCode: 'LINK 02',
    rankLabel: 'RANK MAX',
    rankSegments: 10,
    organization: 'PhilHealth Provincial Office III-A',
    role: 'Student Intern',
    bullets: [
      'Organized and encoded documents and requests in the system.',
      'Assisted with laptop and equipment specifications.',
      'Delivered and processed essential documents.',
      'Supported various office operations.',
      'Gained experience with SQL.',
    ],
  },
];

export interface MoonPhaseInfo {
  phaseName: string;
  illumination: number;
  cycleProgress: number; // 0 to 1
  daysToFullMoon: number;
}

const SYNODIC_MONTH = 29.53058867;
// Known New Moon reference: 2000-01-06 18:14 UTC
const NEW_MOON_EPOCH_MS = Date.UTC(2000, 0, 6, 18, 14, 0);

export function getMoonPhaseInfo(date: Date): MoonPhaseInfo {
  const daysSinceEpoch = (date.getTime() - NEW_MOON_EPOCH_MS) / 86_400_000;
  const lunarAge = ((daysSinceEpoch % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  const cycleProgress = lunarAge / SYNODIC_MONTH;
  const illumination = 0.5 * (1 - Math.cos(2 * Math.PI * cycleProgress));

  const fullMoonAge = SYNODIC_MONTH / 2;
  let daysToFull = fullMoonAge - lunarAge;
  if (daysToFull < -0.5) {
    daysToFull += SYNODIC_MONTH;
  }
  const daysToFullMoon = Math.max(0, Math.round(daysToFull));

  let phaseName = 'NEW MOON';
  if (cycleProgress < 0.03 || cycleProgress >= 0.97) {
    phaseName = 'NEW MOON';
  } else if (cycleProgress < 0.22) {
    phaseName = 'WAXING CRESCENT';
  } else if (cycleProgress < 0.28) {
    phaseName = 'FIRST QUARTER';
  } else if (cycleProgress < 0.47) {
    phaseName = 'WAXING GIBBOUS';
  } else if (cycleProgress < 0.53) {
    phaseName = 'FULL MOON';
  } else if (cycleProgress < 0.72) {
    phaseName = 'WANING GIBBOUS';
  } else if (cycleProgress < 0.78) {
    phaseName = 'LAST QUARTER';
  } else {
    phaseName = 'WANING CRESCENT';
  }

  return {
    phaseName,
    illumination,
    cycleProgress,
    daysToFullMoon,
  };
}

export function getTimeOfDayLabel(date: Date): string {
  const hour = date.getHours();
  if (hour >= 5 && hour < 12) return 'MORNING';
  if (hour >= 12 && hour < 17) return 'AFTERNOON';
  if (hour >= 17 && hour < 22) return 'EVENING';
  return 'LATE NIGHT';
}
