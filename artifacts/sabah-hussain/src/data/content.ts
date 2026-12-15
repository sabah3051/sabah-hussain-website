import writingsData from "./writings.json";

export type Writing = {
  id: string;
  title: string;
  category: string;
  format: string;
  date: string;
  url: string;
  subtitle?: string;
  body: string[];
  footnotes?: string[];
};

export const SUBSTACK_URL = "https://substack.com/@sabahalkhair/posts";
export const GITHUB_URL = "https://github.com/sabah3051";
export const LINKEDIN_URL = "https://www.linkedin.com/in/sabahh2/";

export const CATEGORIES = ["All", "Essays", "Poetry", "Journals"];

export const WRITINGS: Writing[] = writingsData as Writing[];

export type Project = {
  id: string;
  n: string;
  title: string;
  org: string;
  place: string;
  years: string;
  role: string;
  summary: string;
  points: string[];
  tags: string[];
  url?: string;
  urlLabel?: string;
  repoUrl?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "folio",
    n: "01",
    title: "Folio — College Counselor, Caseworker & Essayist",
    org: "Personal Project",
    place: "Web Application",
    years: "2026",
    role: "Creator & Builder",
    summary:
      "A unified academic and casework hub designed to put scholarships, fellowships, internships, test prep, immigrant and refugee casework services, and essay mentoring in one place.",
    points: [
      "Curates scholarships, fellowships, internships, academic programs, and test preparation resources.",
      "Integrates refugee asylum and immigrant casework services alongside college counseling.",
      "Includes an interactive Essay Assistant to help students draft and refine personal statements.",
    ],
    tags: ["EdTech", "Casework", "Essay Assistant"],
    url: "https://statement-mentor.replit.app/",
    urlLabel: "Open Folio",
  },
  {
    id: "verses-quran",
    n: "02",
    title: "Verses — Quran Translations, Tafsir & Study",
    org: "Personal Project",
    place: "Web Application",
    years: "2026",
    role: "Creator & Builder",
    summary:
      "A 604-page interactive Mushaf reader in Uthmani Madani script built for deep verse-by-verse study, multi-language translation comparison, and tafsir.",
    points: [
      "Renders all 604 Mushaf pages in Uthmani Madani script with keyboard and page navigation.",
      "Supports 12+ translations across English, Urdu, French, Spanish, Indonesian, Turkish, German, Russian, Malay, and Bengali.",
      "Includes Arabic + Translation and Translation Only modes, optional Tajweed color highlighting, and tap-to-study verse lookup.",
    ],
    tags: ["Quran Study", "Translations", "Web App"],
    url: "https://verses-quran.replit.app/page/126",
    urlLabel: "Open Verses",
  },
  {
    id: "dhikr-tracker",
    n: "03",
    title: "Dhikr Tracker",
    org: "Personal Project",
    place: "Web Application",
    years: "2026",
    role: "Creator & Builder",
    summary:
      "A devotional web application for tracking daily recitations of Salawat, Istighfar, and Tasbih Fatima toward a 100,000 goal for each.",
    points: [
      "Tracks daily recitations of Salawat, Istighfar, and Tasbih Fatima toward 100,000 each.",
      "Built as a full-stack TypeScript web application with persistent progress tracking.",
      "Open-source project available on GitHub.",
    ],
    tags: ["TypeScript", "Web App", "Habit Tracking"],
    url: "https://dhikr-tracker.replit.app/",
    urlLabel: "Open Dhikr Tracker",
    repoUrl: "https://github.com/sabah3051/dhikr-tracker",
  },
  {
    id: "darzi",
    n: "04",
    title: "darzi — AI Textile Pairing Studio",
    org: "Personal Project",
    place: "Web Application",
    years: "2026",
    role: "Creator & Builder",
    summary:
      "An AI textile pairing studio for discovering complementary and contrasting fabric, color, and texture combinations.",
    points: [
      "Generates complementary, contrasting, or blended textile swatch pairings from any fabric, color, or texture prompt.",
      "Includes Refine and Random swatch draws to broaden stylistic combinations across weaves and palettes.",
      "Lets users pin favorite pairings and revisit previous studio draws.",
    ],
    tags: ["AI Studio", "Textiles", "TypeScript"],
    url: "https://fabric-palette-finder.replit.app/",
    urlLabel: "Open darzi",
    repoUrl: "https://github.com/sabah3051/darzi",
  },
];

export type Painting = {
  id: string;
  n: string;
  title: string;
  src: string;
  alt: string;
};

export const PAINTINGS: Painting[] = [
  {
    id: "painting-1",
    n: "01",
    title: "Painting I",
    src: `${import.meta.env.BASE_URL}paintings/painting-1.jpeg`,
    alt: "Textured rose and blush pink abstract painting on canvas by Sabah Hussain",
  },
  {
    id: "painting-2",
    n: "02",
    title: "Painting II",
    src: `${import.meta.env.BASE_URL}paintings/painting-2.jpeg`,
    alt: "Deep midnight blue textured abstract painting on canvas by Sabah Hussain",
  },
  {
    id: "painting-3",
    n: "03",
    title: "Painting III",
    src: `${import.meta.env.BASE_URL}paintings/painting-3.jpeg`,
    alt: "Emerald green textured abstract painting on canvas by Sabah Hussain",
  },
];

export const RESUME_URL = `${import.meta.env.BASE_URL}Sabah_Hussain_Resume.pdf`;
