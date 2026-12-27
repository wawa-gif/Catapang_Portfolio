export type EraId = 'p1' | 'p2' | 'p3' | 'p4' | 'p5';

export interface PersonaEraMeta {
  id: EraId;
  sectionId: string;
  indexLabel: string;
  sectionTag: string;
  numeral: string;
  gameLabel: string;
  subtitle: string;
  navLabel: string;
  year: string;
  accentHex: string;
  dayAccentHex: string;
  darkAccentHex: string;
  dayModeLabel: string;
  darkModeLabel: string;
  locationName: string;
  commandCaption: string;
}

export const PERSONA_ERAS: PersonaEraMeta[] = [
  {
    id: 'p1',
    sectionId: 'p1-home',
    indexLabel: '01',
    sectionTag: 'PROFILE',
    numeral: 'I',
    gameLabel: 'PERSONA 1',
    subtitle: 'Revelations · Cyber-Occult RPG',
    navLabel: 'Home',
    year: '1996',
    accentHex: '#38f2c8',
    dayAccentHex: '#0d9488',
    darkAccentHex: '#38f2c8',
    dayModeLabel: 'REAL WORLD',
    darkModeLabel: 'ALTERNATE REALM',
    locationName: 'ST. HERMELIN',
    commandCaption: 'Portfolio Overview',
  },
  {
    id: 'p2',
    sectionId: 'p2-projects',
    indexLabel: '02',
    sectionTag: 'FEATURED WORK',
    numeral: 'II',
    gameLabel: 'PERSONA 2',
    subtitle: 'Innocent Sin / Eternal Punishment',
    navLabel: 'Projects',
    year: '1999',
    accentHex: '#e6b84c',
    dayAccentHex: '#b45309',
    darkAccentHex: '#e6b84c',
    dayModeLabel: 'SUMARU DAY',
    darkModeLabel: 'VELVET ABYSS',
    locationName: 'SUMARU CITY',
    commandCaption: 'Explore Projects',
  },
  {
    id: 'p3',
    sectionId: 'p3-about',
    indexLabel: '03',
    sectionTag: 'ABOUT & CRAFT',
    numeral: 'III',
    gameLabel: 'PERSONA 3',
    subtitle: 'Reload · Velvet & Cobalt',
    navLabel: 'About',
    year: '2006 / 24',
    accentHex: '#2ceeff',
    dayAccentHex: '#0052cc',
    darkAccentHex: '#18f2a2',
    dayModeLabel: 'AFTER SCHOOL',
    darkModeLabel: 'DARK HOUR',
    locationName: 'TATSUMI PORT',
    commandCaption: 'Craft & Philosophy',
  },
  {
    id: 'p4',
    sectionId: 'p4-experience',
    indexLabel: '04',
    sectionTag: 'EXPERIENCE',
    numeral: 'IV',
    gameLabel: 'PERSONA 4',
    subtitle: 'Golden · Midnight Channel',
    navLabel: 'Experience',
    year: '2008',
    accentHex: '#ffe600',
    dayAccentHex: '#d97706',
    darkAccentHex: '#ffe600',
    dayModeLabel: 'SUNNY DAY',
    darkModeLabel: 'MIDNIGHT TV',
    locationName: 'INABA TV WORLD',
    commandCaption: 'Internships & Roles',
  },
  {
    id: 'p5',
    sectionId: 'p5-contact',
    indexLabel: '05',
    sectionTag: 'CONTACT',
    numeral: 'V',
    gameLabel: 'PERSONA 5',
    subtitle: 'Royal · Phantom Thieves',
    navLabel: 'Contact',
    year: '2016',
    accentHex: '#e60012',
    dayAccentHex: '#e60012',
    darkAccentHex: '#ff2438',
    dayModeLabel: 'SHIBUYA DAY',
    darkModeLabel: 'METAVERSE',
    locationName: 'SHIBUYA METAVERSE',
    commandCaption: 'Get in Touch',
  },
];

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

export const portfolioIdentity = {
  monogram: 'N.C.',
  firstName: 'NATHAN',
  lastName: 'CATAPANG',
  fullName: 'Nathan Catapang',
  roleBadge: 'Full-Stack Creative Developer / Philippines',
  headline: 'Engineering high-impact web apps, real-time utilities, and immersive digital systems.',
  intro:
    'I build polished web applications, productivity utilities, and interactive systems with clean architecture and modern full-stack technologies.',
  availabilityPills: [
    'Available for select projects',
    'Current focus: Full-Stack Engineering & Distributed Systems',
  ],
  dossierFocus: 'TypeScript, React, Next.js, Node.js, real-time tooling, and robust systems architecture.',
  location: 'Remote / Philippines',
  experienceSummary: 'TypeScript, React, Next.js, Node.js, Tailwind CSS, Python, C, SQL',
  coreArsenal: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Tailwind CSS', 'Python', 'SQL'],
  aboutHeading: 'An archive of crafted digital sensations & high-impact tools.',
  aboutParagraphs: [
    'I approach each application as an engineered ecosystem combining robust backend logic, responsive state management, and refined user experience.',
    'From real-time synchronization and productivity utilities to immersive interfaces, I build solutions that scale with precision and style.',
  ],
  contactHeading: "Let's build something lasting.",
  email: 'nathanjamescatapang022@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/nathan-james-catapang-b9027b306/',
};

export const projects: ProjectItem[] = [
  {
    id: 'tempo',
    arcanaNumber: 'I',
    arcanaName: 'THE MAGICIAN',
    title: 'Tempo',
    category: 'Productivity & Time Engine',
    year: '2026',
    summary:
      'A high-performance time management and rhythm tracking application designed for optimal workflow synchronization.',
    focusNotes: [
      'Precision time-tracking algorithms and interactive scheduling interfaces.',
      'Optimized state management for real-time cadence and task analytics.',
      'Sleek, responsive dashboard built with modern TypeScript, React, and Tailwind CSS.',
    ],
    tags: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    id: 'someday',
    arcanaNumber: 'II',
    arcanaName: 'THE PRIESTESS',
    title: 'SomeDay',
    category: 'Future Planning & Ambition System',
    year: '2026',
    summary:
      'A visionary goal-tracking and milestone planner that turns long-term ambitions into actionable daily progress.',
    focusNotes: [
      'Structured goal decomposition engine with dynamic progress visualization.',
      'Immersive timeline architecture ensuring seamless long-term planning.',
      'Robust state persistence and clean component design.',
    ],
    tags: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    id: 'showoff',
    arcanaNumber: 'III',
    arcanaName: 'THE EMPRESS',
    title: 'ShowOff',
    category: 'Creative Portfolio & Showcase Hub',
    year: '2026',
    summary:
      'An editorial-grade showcase platform designed for creators to exhibit high-impact digital work with stunning visual rhythm.',
    focusNotes: [
      'Dynamic gallery layouts with fluid micro-interactions and smooth transitions.',
      'Optimized media delivery and responsive design typography.',
      'Modular architecture for rapid project curation and branding.',
    ],
    tags: ['TypeScript', 'React', 'Next.js', 'Framer Motion'],
  },
  {
    id: 'microbots',
    arcanaNumber: 'IV',
    arcanaName: 'THE EMPEROR',
    title: 'Microbots',
    category: 'Automation & Agentic Utility',
    year: '2026',
    summary:
      'A lightweight automation toolkit and agent orchestration framework for executing specialized task pipelines.',
    focusNotes: [
      'Modular micro-service architecture for rapid background task dispatch.',
      'Robust error handling and telemetry logging across automated workflows.',
      'Clean developer ergonomics and extensible command registry.',
    ],
    tags: ['TypeScript', 'Node.js', 'Python', 'SQL'],
  },
  {
    id: 'wrapup',
    arcanaNumber: 'V',
    arcanaName: 'THE HIEROPHANT',
    title: 'Wrapup',
    category: 'Digest & Summary Engine',
    year: '2026',
    summary:
      'An intelligent distillation platform that compiles activity logs, project updates, and key insights into polished summaries.',
    focusNotes: [
      'Automated data ingestion and summarization pipelines.',
      'Clean editorial export formats for stakeholder updates and team syncs.',
      'High-performance backend processing with low latency.',
    ],
    tags: ['TypeScript', 'Node.js', 'React', 'Tailwind CSS'],
  },
  {
    id: 'clocking',
    arcanaNumber: 'VI',
    arcanaName: 'THE LOVERS',
    title: 'Clocking',
    category: 'Attendance & Workforce Analytics',
    year: '2026',
    summary:
      'A streamlined time-clock and attendance tracking system providing real-time analytics and workforce oversight.',
    focusNotes: [
      'Real-time shift logging and secure credential verification.',
      'Comprehensive reporting dashboard with SQL-backed data persistence.',
      'Intuitive interface designed for effortless daily operational use.',
    ],
    tags: ['TypeScript', 'React', 'Node.js', 'SQL'],
  },
];

export const socialStats: SocialStat[] = [
  {
    label: 'FULL-STACK',
    value: 94,
    detail: 'Advanced TypeScript, React, Next.js, Node.js, and robust database architecture.',
  },
  {
    label: 'AESTHETICS',
    value: 92,
    detail: 'Editorial hierarchy, Tailwind CSS styling, and timeless typographic composition.',
  },
  {
    label: 'SYSTEMS',
    value: 90,
    detail: 'Real-time utilities, agentic automation, and high-performance workflows.',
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
