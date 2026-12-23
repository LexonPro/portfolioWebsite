import { sanitizeExternalUrl, sanitizeFormEndpoint } from '../utils/security';

const linkedinUrl =
  sanitizeExternalUrl(import.meta.env.VITE_LINKEDIN_URL) ||
  'https://www.linkedin.com/in/lexonpro';

const siteUrl =
  sanitizeExternalUrl(import.meta.env.VITE_SITE_URL) ||
  'https://lexonpro.vercel.app';

const formspreeEndpoint = sanitizeFormEndpoint(
  import.meta.env.VITE_FORMSPREE_ENDPOINT
);

/**
 * Verified developer profile.
 * Note: Personal phone number is intentionally omitted for privacy.
 * LinkedIn URL uses the existing repo value and should be confirmed by Shikhar.
 */
export const PROFILE = {
  name: 'Shikhar Maurya',
  initials: 'SM',
  headline: 'Software engineering, backend systems and applied ML',
  roleSummary: 'B.Tech Data Science · GL Bajaj (2028)',
  location: 'Greater Noida, India',
  degree: 'B.Tech in Data Science',
  institution: 'GL Bajaj Institute of Technology and Management',
  graduationPeriod: '2024 – 2028',
  statusText: 'Open to software engineering and data science internships',
  email: 'shikharkumarmaurya@gmail.com',
  githubUsername: 'LexonPro',
  leetcodeUsername: 'LexonPro',
  siteUrl,
  formspreeEndpoint,
  links: {
    github: 'https://github.com/LexonPro',
    linkedin: linkedinUrl,
    leetcode: 'https://leetcode.com/u/LexonPro/',
  },
  aboutLead:
    'I am an undergraduate Data Science student at GL Bajaj Institute of Technology and Management in Greater Noida, graduating in 2028.',
  aboutParagraphs: [
    'My work sits at the intersection of software engineering and applied machine learning. I enjoy translating real engineering problems—such as SQL transaction race conditions, resume-to-role skill gaps, and agricultural crop recommendation—into working, testable applications.',
    'Alongside building full-stack and backend projects, I practice data structures and algorithms consistently in C++ and participate in hackathons to sharpen how I design under constraints. I am currently looking for technical internship opportunities in software engineering, backend development, or data science.',
  ],
  focusAreas: [
    {
      label: 'Backend & Systems',
      detail: 'REST APIs, relational data modeling, SQL concurrency analysis, and security-first authentication patterns.',
    },
    {
      label: 'Applied ML & NLP',
      detail: 'Tabular ML classification, TF-IDF matching pipelines, resume parsing, and reproducible model inference APIs.',
    },
    {
      label: 'Full-Stack Web',
      detail: 'Accessible React and TypeScript interfaces paired with FastAPI, Flask, or Node.js/Express backends.',
    },
    {
      label: 'DSA & Problem Solving',
      detail: 'Regular C++ problem solving and contest practice on LeetCode and Codeforces.',
    },
  ],
  heroSnapshot: [
    { key: 'degree', value: 'B.Tech Data Science (2028)' },
    { key: 'campus', value: 'GL Bajaj, Greater Noida' },
    { key: 'languages', value: 'Python · C++ · JS/TS · SQL' },
    { key: 'focus', value: 'Backend · ML · Full-Stack' },
    { key: 'availability', value: 'Technical Internships' },
  ],
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];
