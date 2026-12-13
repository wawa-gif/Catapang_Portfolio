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
  roleBadge: 'Creative Developer / Philippines',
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
