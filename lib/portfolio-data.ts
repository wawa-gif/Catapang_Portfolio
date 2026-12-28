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
  status?: 'live' | 'repo' | 'upcoming';
  liveUrl?: string;
  repoUrl?: string;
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

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  honors?: string[];
}

export const portfolioIdentity = {
  monogram: 'N.C.',
  firstName: 'NATHAN',
  lastName: 'CATAPANG',
  fullName: 'Nathan Catapang',
  roleBadge: 'Computer Science Student & Developer / Quezon City, PH',
  portfolioUrl: 'https://wawa-gif.github.io/Catapang_Portfolio/',
  resumeUrl: '/Catapang_Portfolio/Nathan_James_Catapang_Resume.pdf',
  headline: 'Engineering high-impact web apps, real-time utilities, and immersive digital systems.',
  intro:
    'I build polished web applications, productivity utilities, and interactive systems with clean architecture and modern full-stack technologies.',
  availabilityPills: [
    'Available for select projects',
    'Current focus: Full-Stack Engineering & Distributed Systems',
  ],
  dossierFocus: 'TypeScript, React, Next.js, Node.js, real-time tooling, and robust systems architecture.',
  location: 'Quezon City, Philippines',
  experienceSummary: 'C, R, SQL, HTML5, CSS3, JavaScript, TypeScript, React, Next.js',
  coreArsenal: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Tailwind CSS', 'Python', 'SQL'],
  technicalSkills: [
    'C',
    'R',
    'SQL',
    'HTML5',
    'CSS3',
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'Tailwind CSS',
  ],
  professionalSkills: [
    'Problem Solving',
    'Analytical Thinking',
    'Critical Thinking',
    'Team Collaboration',
    'Communication',
    'Time Management',
  ],
  aboutHeading: 'Computer Science Student & Software Builder.',
  aboutParagraphs: [
    "I'm Nathan James Catapang, a Computer Science student studying Computer System Engineering at De La Salle University in Manila and based in Quezon City. I'm passionate about software engineering, interactive web apps, algorithms, and user-focused interfaces.",
    'Through academic coursework, OJT experience, and personal projects, I focus on problem-solving, debugging, and clean software design — turning ideas into reliable, engaging tools built with TypeScript, React, C, R, and SQL.',
  ],
  contactHeading: "Let's build something lasting.",
  email: 'nathanjamescatapang022@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/nathan-james-catapang-b9027b306/',
};

export const education: EducationItem[] = [
  {
    degree: "Computer System Engineering (Bachelor's)",
    institution: 'De La Salle University',
    location: 'Manila, Philippines',
    period: '2024 – Present',
  },
  {
    degree: 'High School Diploma',
    institution: 'Diliman Preparatory School',
    location: 'Quezon City, Philippines',
    period: '2018 – 2024',
    honors: ['High Honours Awardee (2019 – 2023)', 'Honors Awardee (2018 – 2019)'],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'someday',
    arcanaNumber: 'I',
    arcanaName: 'THE MAGICIAN',
    title: 'SomeDay',
    category: 'Savings & Purchase Planner',
    year: '2026',
    status: 'live',
    liveUrl: 'https://wawa-gif.github.io/SomeDay/',
    repoUrl: 'https://github.com/wawa-gif/SomeDay',
    summary:
      'A personal savings, allowance tracking, and predictive purchase-planning web app that turns financial goals into clear, attainable milestones.',
    focusNotes: [
      'Tracks personal savings targets, allowances, and planned purchases over time.',
      'Predictive timelines showing how current saving habits map to future goals.',
      'Built with Next.js, React, TypeScript, and Tailwind CSS.',
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'showoff',
    arcanaNumber: 'II',
    arcanaName: 'THE PRIESTESS',
    title: 'ShowOff',
    category: 'Trivia Roguelike Deckbuilder',
    year: '2026',
    status: 'live',
    liveUrl: 'https://wawa-gif.github.io/ShowOff/',
    repoUrl: 'https://github.com/wawa-gif/ShowOff',
    summary:
      'A trivia roguelike deckbuilder game blending quiz knowledge, strategic card synergies, and run-based progression.',
    focusNotes: [
      'Combines fast-paced trivia rounds with roguelike deckbuilding choices.',
      'Run-based progression with animated UI transitions and state management.',
      'Built with React, TypeScript, Vite, Tailwind CSS, Zustand, and Motion.',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'Zustand'],
  },
  {
    id: 'wrapup',
    arcanaNumber: 'III',
    arcanaName: 'THE EMPRESS',
    title: 'WrapUp',
    category: 'Social Gifting Experience',
    year: '2026',
    status: 'live',
    liveUrl: 'https://wrapup-eight.vercel.app',
    repoUrl: 'https://github.com/wawa-gif/Wrapup',
    summary:
      'A pixel-art Christmas narrative and social gifting web application for creating and sharing personalized digital gifts.',
    focusNotes: [
      'Interactive pixel-art narrative flow designed around thoughtful digital gifting.',
      'Social sharing experience deployed live on Vercel.',
      'Built with React, TypeScript, and Vite.',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'Vercel'],
  },
  {
    id: 'tempo',
    arcanaNumber: 'IV',
    arcanaName: 'THE EMPEROR',
    title: 'Tempo',
    category: 'Personal Calendar & Life Manager',
    year: '2026',
    status: 'live',
    liveUrl: 'https://wawa-gif.github.io/Tempo/',
    repoUrl: 'https://github.com/wawa-gif/Tempo',
    summary:
      'A local-first personal calendar and life management web application designed for planning schedules at your own pace.',
    focusNotes: [
      'Local-first calendar architecture keeping personal scheduling fast and private.',
      'Calm, structured interface built around managing daily events and routines.',
      'Built with TypeScript and React, deployed on GitHub Pages.',
    ],
    tags: ['TypeScript', 'React', 'Calendar', 'Local-First'],
  },
  {
    id: 'microbots',
    arcanaNumber: 'V',
    arcanaName: 'THE HIEROPHANT',
    title: 'SWARM / Microbots',
    category: '3D Gesture Simulation',
    year: '2026',
    status: 'repo',
    repoUrl: 'https://github.com/wawa-gif/Microbots',
    summary:
      'Gesture-controlled programmable matter simulation — an experimental 3D human-computer interaction system responding to live hand gestures.',
    focusNotes: [
      'Real-time hand tracking powered by MediaPipe Tasks Vision driving 3D swarm behavior.',
      'Custom WebGL/GLSL rendering built with Three.js, React, TypeScript, and Vite.',
      'Client-side state and persistence managed with Zustand and IndexedDB.',
    ],
    tags: ['Three.js', 'WebGL / GLSL', 'MediaPipe', 'TypeScript'],
  },
  {
    id: 'clocking',
    arcanaNumber: 'VI',
    arcanaName: 'THE LOVERS',
    title: 'Clocking',
    category: 'Study Application',
    year: 'Upcoming',
    status: 'upcoming',
    repoUrl: 'https://github.com/wawa-gif/Clocking',
    summary:
      'An upcoming study application focused on structured study sessions, focus tracking, and consistent academic routines (currently in early planning).',
    focusNotes: [
      'Planned study session workflows designed to support daily academic consistency.',
      'Repository initialized for upcoming development.',
      'Status: Early concept / to be built.',
    ],
    tags: ['In Progress', 'Study App', 'TypeScript'],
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
