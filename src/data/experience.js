/**
 * Experience entries strictly categorized so freelance work, job simulations,
 * hackathons, academic study, and independent engineering are never conflated.
 */

export const EXPERIENCE_GROUPS = [
  {
    id: 'freelance',
    title: 'Freelance Work',
    items: [
      {
        title: 'Freelance Web Developer',
        organization: 'Shine Group',
        period: 'Feb 2026 – Present',
        badge: 'Freelance',
        description:
          'Built and deployed a multi-division corporate web platform (Education, Ventures/solar calculator, and Security Services) using React, Vite, Tailwind CSS, Node.js, Express, and MongoDB, including a JWT-protected admin dashboard for inquiry management.',
        highlights: [
          'Separated public inquiry intake from RBAC-protected administrative endpoints.',
          'Implemented HttpOnly JWT cookies, helmet, strict CORS, and rate limiting.',
        ],
        link: 'https://github.com/LexonPro/shineGroup',
        linkLabel: 'View Repository',
      },
    ],
  },
  {
    id: 'education',
    title: 'Education',
    items: [
      {
        title: 'B.Tech in Data Science',
        organization: 'GL Bajaj Institute of Technology and Management, Greater Noida',
        period: '2024 – 2028 (Expected)',
        badge: 'Undergraduate',
        description:
          'Focusing on core computer science fundamentals, data structures and algorithms, database management systems, machine learning, and software engineering.',
        highlights: [
          'Built B.Tech academic mini-project Career Compass (Flask, SQLite, spaCy, scikit-learn).',
          'Active in coding practice, algorithmic contests, and inter-college hackathons.',
        ],
      },
    ],
  },
  {
    id: 'simulations',
    title: 'Job Simulations & Training',
    items: [
      {
        title: 'Data Analytics Job Simulation',
        organization: 'Deloitte (via Forage)',
        period: 'July 2026',
        badge: 'Simulation · Not Employment',
        description:
          'Completed practical self-paced simulation tasks in data analysis and forensic technology as part of the Deloitte Forage program.',
        highlights: [
          'Explicitly listed as a virtual job simulation rather than formal internship employment.',
        ],
        link: '/certificates/virtual internship at deloitte.pdf',
        linkLabel: 'View Certificate',
      },
    ],
  },
  {
    id: 'hackathons',
    title: 'Hackathons & Competitions',
    items: [
      {
        title: 'NITS Hacks 8.0 — Coding Track',
        organization: 'National Institute of Technology (NIT), Silchar',
        period: 'Participation',
        badge: 'Hackathon',
        description:
          'Participated in the Coding Track as part of Team Blue star, representing GL Bajaj Institute of Technology and Management.',
        link: '/certificates/nit hacks   nitsilchar.pdf',
        linkLabel: 'View Certificate',
      },
      {
        title: 'GLB Hackathon 4.0',
        organization: 'GL Bajaj Institute of Management and Research',
        period: 'Participation',
        badge: 'Hackathon',
        description:
          'Participated in GLB Hackathon 4.0 representing GL Bajaj Institute of Technology and Management, Greater Noida.',
        link: '/certificates/hackathon glb 4.0.pdf',
        linkLabel: 'View Certificate',
      },
    ],
  },
  {
    id: 'independent',
    title: 'Independent Development',
    items: [
      {
        title: 'Systems, ML & Full-Stack Builder',
        organization: 'Personal Engineering · github.com/LexonPro',
        period: '2025 – Present',
        badge: 'Independent',
        description:
          'Independently designing, building, and deploying software engineering and machine learning projects including DataRace (SQL concurrency analyzer), CropIQ (FastAPI crop advisory & leaf disease service), Nebula (local-first habit tracker), and SpendIQ (Flutter expense tracker).',
        link: 'https://github.com/LexonPro',
        linkLabel: 'Explore GitHub',
      },
    ],
  },
];
