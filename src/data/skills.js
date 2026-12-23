/**
 * Verified technical skills backed by public repositories under github.com/LexonPro.
 * Intentionally excludes arbitrary percentage bars or unverified technologies.
 */
export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages used across projects, coursework, and DSA practice.',
    items: ['Python', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'Dart'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Responsive web interfaces and cross-platform mobile UI.',
    items: ['React', 'Vite', 'Tailwind CSS', 'HTML5 & CSS3', 'Framer Motion', 'Flutter'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'API design, authentication, validation, and concurrency tooling.',
    items: ['FastAPI', 'Flask', 'Node.js', 'Express', 'REST APIs', 'SQLAlchemy'],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational and document stores used in shipped applications.',
    items: ['PostgreSQL', 'SQLite', 'MongoDB', 'Supabase (RLS)'],
  },
  {
    id: 'ml',
    title: 'Data Science & ML',
    description: 'Data analysis, classical ML, NLP pipelines, and model serving.',
    items: ['scikit-learn', 'Pandas', 'NumPy', 'spaCy', 'PyTorch', 'Jupyter Notebooks'],
  },
  {
    id: 'tools',
    title: 'Tools & Environments',
    description: 'Version control, testing, containerization, and deployment.',
    items: ['Git & GitHub', 'Docker', 'pytest', 'Vercel', 'Postman', 'Linux'],
  },
];
