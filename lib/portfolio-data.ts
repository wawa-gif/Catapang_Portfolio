export type SectionId = 'home' | 'projects' | 'about' | 'experience' | 'contact';

export interface SectionMeta {
  id: SectionId;
  index: string;
  label: string;
  caption: string;
  edgeWord: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  technologies: string[];
  motif: 'atlas' | 'notes' | 'northline';
  repoUrl?: string;
  demoUrl?: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  organization: string;
  role: string;
  bullets: string[];
  technologies: string[];
}

export const SECTIONS: SectionMeta[] = [
  {
    id: 'home',
    index: '01',
    label: 'HOME',
    caption: 'Character Introduction & Overview',
    edgeWord: 'MAIN',
  },
  {
    id: 'projects',
    index: '02',
    label: 'PROJECTS',
    caption: 'Mission & Equipment Selection',
    edgeWord: 'WORKS',
  },
  {
    id: 'about',
    index: '03',
    label: 'ABOUT',
    caption: 'Profile Status & Capabilities',
    edgeWord: 'STATUS',
  },
  {
    id: 'experience',
    index: '04',
    label: 'EXPERIENCE',
    caption: 'Progression Log & Internships',
    edgeWord: 'HISTORY',
  },
  {
    id: 'contact',
    index: '05',
    label: 'CONTACT',
    caption: 'Communication & Network Link',
    edgeWord: 'SYSTEM',
  },
];

export const PORTFOLIO_IDENTITY = {
  monogram: 'N.C.',
  firstName: 'NATHAN',
  lastName: 'CATAPANG',
  fullName: 'Nathan Catapang',
  title: 'Creative Developer / Philippines',
  headline: 'Designing calm, editorial digital experiences with precise engineering.',
  intro:
    'I build immersive websites that feel like curated archives—layered, thoughtful, and quietly bold.',
  availability: 'Available for select projects',
  currentFocusBadge: 'Current focus: Developing Myself',
  focusStatement: 'Thoughtful systems, editorial rhythm, and lasting visual clarity.',
  location: 'Remote / Philippines',
  experienceSummary: 'C, JavaScript, HTML, SQL, and more',
  aboutHeading: 'An archive of crafted digital sensations.',
  aboutParagraphs: [
    'I approach each site as an editorial system with rhythm, pacing, and deliberate motion. The goal is to make interactions feel calm, memorable, and deeply intentional.',
    'From the architecture to the details, I design with a strong sense of hierarchy and a premium visual language that feels timeless rather than trendy.',
  ],
  skillCategories: [
    {
      category: 'Languages',
      items: ['C', 'JavaScript'],
    },
    {
      category: 'Web & Data',
      items: ['HTML', 'SQL'],
    },
    {
      category: 'Design & Craft',
      items: ['Digital Systems', 'Editorial Rhythm', 'Deliberate Motion', 'Visual Hierarchy'],
    },
  ] as SkillCategory[],
  contactHeading: "Let's build something lasting.",
  email: 'nathanjamescatapang022@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/nathan-james-catapang-b9027b306/',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'archive-atlas',
    number: '01',
    title: 'Archive Atlas',
    category: 'Digital Systems',
    year: '2025',
    summary:
      'A tactile interface for preserving and exploring cultural archives through layered storytelling.',
    technologies: ['C', 'JavaScript', 'HTML', 'SQL'],
    motif: 'atlas',
  },
  {
    id: 'studio-notes',
    number: '02',
    title: 'Studio Notes',
    category: 'Editorial Platform',
    year: '2024',
    summary:
      'A reading experience that turns long-form content into immersive, magazine-like journeys.',
    technologies: ['C', 'JavaScript', 'HTML', 'SQL'],
    motif: 'notes',
  },
  {
    id: 'northline',
    number: '03',
    title: 'Northline',
    category: 'Brand Experience',
    year: '2023',
    summary:
      'A minimal yet expressive product launch site with calm motion and strong editorial rhythm.',
    technologies: ['C', 'JavaScript', 'HTML', 'SQL'],
    motif: 'northline',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'diliman-preparatory-school',
    index: '01',
    organization: 'Diliman Preparatory School',
    role: 'Student Intern',
    bullets: [
      'Managed computer laboratory inventory and equipment.',
      'Installed and configured Wi-Fi and Windows software.',
      'Developed a basic application.',
      'Assisted in managing the institution’s network.',
    ],
    technologies: ['Lab Inventory', 'Windows & Wi-Fi', 'Application Dev', 'Networking'],
  },
  {
    id: 'philhealth-iii-a',
    index: '02',
    organization: 'PhilHealth Provincial Office III-A',
    role: 'Student Intern',
    bullets: [
      'Organized and encoded documents and requests in the system.',
      'Assisted with laptop and equipment specifications.',
      'Delivered and processed essential documents.',
      'Supported various office operations.',
      'Gained experience with SQL.',
    ],
    technologies: ['System Encoding', 'Hardware Specs', 'Office Operations', 'SQL'],
  },
];
