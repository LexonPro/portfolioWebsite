/**
 * Project catalog separated from UI components.
 *
 * Verification status:
 * - Smart Crop Advisory System (CropIQ), DataRace, Career Compass, Shine Group,
 *   Nebula, SpendIQ, and CPU Scheduling Simulator were verified against public
 *   repositories at github.com/LexonPro (Dec 2026).
 * - Circular Match is prioritized #1 per request; its public repository was not
 *   found under github.com/LexonPro and is marked "Pending Verification" with
 *   safe configurable placeholders — no fabricated features or broken URLs.
 */

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'ml', label: 'ML & Data' },
  { id: 'systems', label: 'Systems & Backend' },
  { id: 'fullstack', label: 'Full-Stack & Mobile' },
];

export const FEATURED_PROJECTS = [
  {
    id: 'circular-match',
    priority: 1,
    flagship: true,
    title: 'Circular Match',
    subtitle: 'Flagship project — repository link & details pending confirmation',
    status: 'Pending Verification',
    statusTone: 'pending',
    category: 'fullstack',
    visualKey: 'circular-match',
    summary:
      'Prioritized flagship entry reserved for Circular Match. A public repository was not found under github.com/LexonPro during the audit, so no implementation details, stack claims, or live links have been invented.',
    problem:
      'Project problem statement pending verification from the repository documentation.',
    architecture:
      'Architecture details will be populated once the Circular Match repository URL or documentation is provided and reviewed.',
    tech: ['Pending Repo Verification'],
    implementedFeatures: [
      'Placeholder entry preserved at priority #1 in the portfolio showcase.',
      'Ready to populate with verified repository URL, live demo, architecture diagram, and measured outcomes.',
    ],
    plannedFeatures: [],
    challenges:
      'Awaiting direct repository access (private repo or separate organization/account) to verify technical challenges and trade-offs.',
    technicalDecisions:
      'Per engineering guidelines, unverified features, performance claims, and invented links are intentionally excluded.',
    results:
      'Update src/data/projects.js after confirming the repository URL and README.',
    futureImprovements: [
      'Link verified GitHub repository and optional live deployment.',
      'Add verified problem statement, architecture notes, and real screenshots.',
    ],
    githubUrl: null,
    demoUrl: null,
    repoVerified: false,
  },
  {
    id: 'cropiq',
    priority: 2,
    flagship: false,
    title: 'Smart Crop Advisory System (CropIQ)',
    subtitle: 'Agricultural recommendation API & leaf disease detection module',
    status: 'Completed · Deployed',
    statusTone: 'live',
    category: 'ml',
    visualKey: 'cropiq',
    summary:
      'FastAPI and scikit-learn platform that recommends suitable crops from soil NPK and weather inputs, paired with fertilizer/water advisory routes, market price endpoints, and an integrated PyTorch ResNet-18 leaf disease classification service.',
    problem:
      'Smallholder farmers often rely on manual heuristics when matching crops to soil composition and seasonal weather, or identifying common leaf diseases early.',
    architecture:
      'Decoupled static web frontend served on Vercel communicating with a FastAPI backend (`backend/app.py`). Tabular crop predictions use a serialized Random Forest classifier (`scikit-learn` + `joblib`); leaf-image uploads run through a hardened PyTorch ResNet-18 inference pipeline (`disease_detection.py`). Auth and history persist in SQLite with bcrypt hashing, JWT tokens, CORS allowlists, rate limiting, and login lockout controls.',
    tech: ['Python', 'FastAPI', 'scikit-learn', 'PyTorch', 'SQLite', 'JavaScript'],
    implementedFeatures: [
      'Random Forest crop recommendation (`POST /predict`) trained on N, P, K, temperature, humidity, pH, and rainfall.',
      'Additional FastAPI advisory endpoints: `/fertilizer`, `/water`, and `/market-prices`, plus `/health`.',
      'Integrated PlantVillage 38-class leaf disease inference (`POST /predict-disease`, `POST /api/disease/predict`) using PyTorch ResNet-18 with SHA-256 weight verification, 5 MB limit, and pixel-flood protection.',
      'User registration/login, prediction history (`/auth/me/predictions`), and role-gated admin endpoints with bcrypt, PyJWT, rate limiting, and account lockout.',
    ],
    plannedFeatures: [
      'Real-time weather API integration for automatic climate field population.',
      'Independent evaluation report documenting cross-validation metrics and field-image generalization beyond lab datasets.',
    ],
    challenges:
      'Hardening image uploads against decompression bombs and untrusted file payloads while keeping CPU inference responsive via FastAPI threadpool offloading.',
    technicalDecisions:
      'Used Random Forest (300 trees, max_depth=12, stratified split) for interpretable tabular baseline performance, and explicitly attributed the ResNet-18 PlantVillage reference architecture (Aditya Dorwal / PlantVillage CC BY-SA).',
    results:
      'Deployed live frontend with a structured, security-hardened FastAPI inference service. Unreproduced training accuracy figures are intentionally omitted until evaluated on a documented holdout benchmark.',
    futureImprovements: [
      'Publish reproducible cross-validation and per-class F1 metrics.',
      'Add automated weather lookup and multilingual regional UI support.',
    ],
    githubUrl: 'https://github.com/LexonPro/cropIQ',
    demoUrl: 'https://smart-crop-advisory-system-phi.vercel.app/',
    repoVerified: true,
  },
  {
    id: 'datarace',
    priority: 3,
    flagship: false,
    title: 'DataRace',
    subtitle: 'Database concurrency bug discovery & minimal reproduction engine',
    status: 'In Progress',
    statusTone: 'progress',
    category: 'systems',
    visualKey: 'datarace',
    summary:
      'Automated engine that traces application SQL transactions, builds Direct Serialization Graphs to detect Adya anomalies (G0 lost updates, G1c, G2 write skew), explores interleavings with bounded DPOR, replays them deterministically, and minimizes failing schedules with delta debugging.',
    problem:
      'Web applications running on default SQL isolation (such as PostgreSQL READ COMMITTED) can pass sequential tests while still suffering lost updates, double bookings, and write skew under concurrent traffic.',
    architecture:
      'Modular Python package composed of `tracer/` (SQL/SQLAlchemy hooks), `analyzer/` (DSG & Adya cycle detector), `scheduler/` (conflict-directed DPOR bounded to k ≤ 2 context switches), `replay/` (multi-thread barrier coordinator over SQLite/PostgreSQL), `invariants/`, and `reducer/` (ddmin trace minimizer). Includes a CLI, 10 canonical benchmarks, pytest suite, Docker setup, and a React 19 + Vite workbench UI deployed on Vercel.',
    tech: ['Python', 'SQLAlchemy', 'PostgreSQL', 'SQLite', 'pytest', 'React', 'Vite', 'Docker'],
    implementedFeatures: [
      'Non-invasive SQL operation extraction and Adya dependency edge analysis (ww, wr, rw cycles).',
      'Bounded conflict-directed DPOR schedule generation and deterministic multi-thread barrier replay.',
      'Delta debugging (ddmin) schedule reducer producing concise minimal counterexample traces.',
      '10 canonical benchmark scenarios (banking lost update, ticket double booking, coupon reuse, wallet write skew, overselling, deadlock, and more) plus pytest test suite and Docker Compose environment.',
      'Interactive React 19 + Vite workbench UI exported via `export_ui_data.py` and hosted live.',
    ],
    plannedFeatures: [
      'In progress: FastAPI + Pydantic backend API layer and live server-driven UI runs (not yet listed in requirements.txt).',
      'In progress: Expanded TypeScript frontend workbench and live PostgreSQL CI integration testing.',
    ],
    challenges:
      'Preventing combinatorial schedule explosion across interleaved operations while ensuring candidate counterexamples replay deterministically across real database threads.',
    technicalDecisions:
      'Focused on application-level transaction anomalies rather than database engine fault injection, using bounded context switches (k ≤ 2) and barrier gates to keep reproductions fast and inspectable.',
    results:
      'Working Python concurrency engine, benchmark suite, and live static workbench preview under active development.',
    futureImprovements: [
      'Ship authenticated FastAPI/Pydantic service for uploading custom SQLAlchemy test suites.',
      'Add GitHub Actions CI matrix running PostgreSQL-marked concurrency tests on every PR.',
    ],
    githubUrl: 'https://github.com/LexonPro/dataRace',
    demoUrl: 'https://datarace-liard.vercel.app/',
    repoVerified: true,
  },
  {
    id: 'career-compass',
    priority: 4,
    flagship: false,
    title: 'Career Compass',
    subtitle: 'ATS resume analyzer, skill-gap engine & internship tracker',
    status: 'Active Development',
    statusTone: 'progress',
    category: 'ml',
    visualKey: 'career-compass',
    summary:
      'Flask 3.1 and SQLite career platform combining PDF/DOCX resume parsing, spaCy + TF-IDF ATS scoring, skill-gap detection, personalized study roadmaps, a 9-stage Kanban application tracker, and multi-source opportunity aggregation with security hardening.',
    problem:
      'Engineering students often send generic resumes without knowing which keywords or skills are missing for target roles, and juggle internship applications across disconnected spreadsheets and job boards.',
    architecture:
      'Server-rendered Flask 3.1 application backed by SQLite (3 versioned migrations) and modular engines: `parser_engine.py` (PyMuPDF & python-docx with signature checks), `ats_engine.py` (spaCy NER + scikit-learn TF-IDF cosine similarity), `recommender.py`, `opportunity_aggregator.py`, and `auth.py` (scrypt hashing, RBAC, CSRF, SSRF DNS/IP guard, sliding-window rate limiting). Optional Gemini mentor (`google-generativeai`) degrades gracefully to a rule-based fallback.',
    tech: ['Python', 'Flask', 'SQLite', 'scikit-learn', 'spaCy', 'PyMuPDF', 'JavaScript'],
    implementedFeatures: [
      'Resume ingestion for PDF, DOCX, and TXT files (10 MB cap with file signature and zip-bomb guards).',
      'ATS compatibility scoring, custom JD keyword matching, skill-gap detection, and 6-track role classification.',
      'Authenticated 9-stage Kanban/table application tracker with status history, reminders, notes, and sanitized CSV export.',
      'Multi-source opportunity aggregator supporting public feeds (Greenhouse, Lever, Ashby, Remotive, Arbeitnow, Jobicy, Himalayas, Unstop) and curated external search links.',
      'Hardened auth layer: scrypt hashing, user/admin RBAC, per-session scan isolation, X-CSRF-Token + Origin checks, strict CSP, SSRF guard, and 14 unittest cases.',
    ],
    plannedFeatures: [
      'Active development: stabilizing live external opportunity feeds and refining employment-type/remote filtering.',
      'Optional partner API integrations (Adzuna, JSearch) and live Gemini API require user-supplied API keys.',
    ],
    challenges:
      'Defending external feed aggregation against SSRF and handling untrusted uploaded resume documents safely without sacrificing parsing quality.',
    technicalDecisions:
      'Chose SQLite with explicit versioned migrations for lightweight local setup and isolated temp-DB unit testing (`CAREER_COMPASS_DB`), plus a rule-based mentor fallback so core guidance works without external LLM keys.',
    results:
      'Feature-rich B.Tech mini-project actively refined in version control with automated unit test coverage. No public live deployment URL is configured yet.',
    futureImprovements: [
      'Deploy a public sandboxed demo with PostgreSQL backing and scheduled background feed sync.',
      'Document reproducible cross-validation metrics and confusion matrix for the 6-track classifier.',
    ],
    githubUrl: 'https://github.com/LexonPro/careerCompass',
    demoUrl: null,
    repoVerified: true,
  },
];

export const ADDITIONAL_PROJECTS = [
  {
    id: 'shine-group',
    title: 'Shine Group',
    subtitle: 'Freelance multi-division corporate platform',
    status: 'Freelance · Deployed',
    statusTone: 'live',
    category: 'fullstack',
    visualKey: 'shine-group',
    summary:
      'Production full-stack platform built for Shine Group covering Education, Ventures (solar calculator), and Security Services, paired with an HttpOnly-JWT, role-based admin panel.',
    problem:
      'The client needed a unified public presence for three distinct business divisions and a secure internal workflow to manage incoming inquiries.',
    architecture:
      'React 19 + Vite + Tailwind CSS frontend paired with a Node.js/Express REST API and MongoDB/Mongoose backend (`sanitizeFilter`, `strictQuery`). Hidden admin routes protected by HttpOnly JWT cookies, bcryptjs (cost 12), RBAC (`admin` / `superadmin`), helmet, strict CORS, CSRF checks, and rate limiting.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    implementedFeatures: [
      'Public pages for Shine Education, Shine Ventures (solar capacity/cost estimator), and Shine Security Services.',
      'Validated public inquiry endpoints and RBAC-protected admin portal with search, status updates, deletion, and export.',
      'Security controls: HttpOnly JWT cookies, session revocation via tokenVersion, account lockout, and helmet/CORS hardening.',
    ],
    plannedFeatures: [],
    challenges:
      'Designing a clean division navigation model alongside a hardened admin console without leaking private portal paths in public navigation.',
    technicalDecisions:
      'Separated public inquiry intake from authenticated management endpoints and stored auth tokens in HttpOnly cookies rather than localStorage.',
    results: 'Delivered as freelance work and deployed live on Vercel.',
    futureImprovements: [
      'Add automated end-to-end tests for inquiry submission and RBAC guards.',
    ],
    githubUrl: 'https://github.com/LexonPro/shineGroup',
    demoUrl: 'https://shine-group.vercel.app/',
    repoVerified: true,
  },
  {
    id: 'nebula',
    title: 'Nebula',
    subtitle: 'Local-first habit tracker with optional cloud sync',
    status: 'Completed · Deployed',
    statusTone: 'live',
    category: 'fullstack',
    visualKey: 'nebula',
    summary:
      'Spreadsheet-inspired monthly habit tracker combining fast offline local storage with optional email authentication and Supabase PostgreSQL cloud synchronization protected by Row Level Security.',
    problem:
      'Many habit apps lock basic tracking behind mandatory accounts or scatter progress across disconnected checklists instead of showing monthly consistency clearly.',
    architecture:
      'React 19 + TypeScript + Vite 8 + Tailwind CSS 4 + Zustand 5 client app operating local-first, with optional Supabase Auth and PostgreSQL tables secured via RLS policies.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Supabase', 'PostgreSQL'],
    implementedFeatures: [
      'Monthly grid layout with color-coded weekly bands and daily/weekly progress summaries.',
      'Local-first persistence with optional Supabase multi-device sync and RLS isolation.',
      'Persistent theme support and responsive layout.',
    ],
    plannedFeatures: [],
    challenges:
      'Keeping local-first state predictable when synchronizing optional authenticated sessions across devices.',
    technicalDecisions:
      'Used Zustand for lightweight typed state and Supabase Row Level Security so per-user isolation is enforced inside PostgreSQL.',
    results: 'Deployed live on Vercel at nebula-routine.vercel.app.',
    futureImprovements: [
      'Add CSV/JSON export and keyboard-first grid navigation.',
    ],
    githubUrl: 'https://github.com/LexonPro/nebula',
    demoUrl: 'https://nebula-routine.vercel.app/',
    repoVerified: true,
  },
  {
    id: 'spendiq',
    title: 'SpendIQ',
    subtitle: 'Flutter personal expense tracker with local SQLite storage',
    status: 'Completed · Deployed',
    statusTone: 'live',
    category: 'fullstack',
    visualKey: 'spendiq',
    summary:
      'Cross-platform Flutter and Dart expense tracking app featuring local SQLite persistence (`sqflite`), interactive spending charts, Excel/PDF export, and optional device biometric lock.',
    problem:
      'Tracking daily personal expenses reliably offline with clean category charts and portable report exports.',
    architecture:
      'Flutter application using Provider for state management, `sqflite` for on-device SQLite storage, `fl_chart` for visualizations, `excel`/`pdf`/`printing` for reports, and `local_auth` for biometric locking.',
    tech: ['Flutter', 'Dart', 'SQLite', 'Provider'],
    implementedFeatures: [
      'Local SQLite CRUD storage for expenses with offline-first performance.',
      'Visual analytics via `fl_chart` and spreadsheet/PDF report generation.',
      'Biometric authentication support using `local_auth` and receipt image selection.',
    ],
    plannedFeatures: [],
    challenges:
      'Managing multi-format export pipelines (PDF, Excel, sharing) consistently across platforms.',
    technicalDecisions:
      'Kept financial records strictly local on-device via SQLite instead of forcing external cloud storage.',
    results:
      'Corrected portfolio metadata from an outdated React/MongoDB description to match the real Flutter/Dart/SQLite repository.',
    futureImprovements: [
      'Add recurring expense rules and automated widget/unit test coverage.',
    ],
    githubUrl: 'https://github.com/LexonPro/SpendIQ',
    demoUrl: 'https://spend-iq-eight.vercel.app/',
    repoVerified: true,
  },
  {
    id: 'cpu-scheduler',
    title: 'CPU Scheduling Simulator',
    subtitle: 'Interactive OS process scheduling visualizer',
    status: 'Completed · Deployed',
    statusTone: 'live',
    category: 'systems',
    visualKey: 'cpu-scheduler',
    summary:
      'Lightweight single-page web simulator built with vanilla HTML/CSS/JavaScript to visualize CPU scheduling algorithms (such as FCFS, SJF, and Round Robin) using Gantt charts.',
    problem:
      'Understanding turnaround time, waiting time, and preemption trade-offs is easier interactively than tracing static textbook tables.',
    architecture:
      'Zero-dependency client-side single-file web application (`index.html`) deployed statically on Vercel.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    implementedFeatures: [
      'Interactive algorithm execution and Gantt chart visualization directly in the browser.',
      'Zero backend dependencies and instant static load.',
    ],
    plannedFeatures: [],
    challenges:
      'Keeping state transitions, timeline scaling, and computed waiting/turnaround metrics consistent across scheduling inputs.',
    technicalDecisions:
      'Built as a zero-dependency static HTML tool for instant loading and straightforward educational sharing.',
    results: 'Deployed live on Vercel at cpu-scheduler-theta.vercel.app.',
    futureImprovements: [
      'Add side-by-side multi-algorithm comparison mode and input presets.',
    ],
    githubUrl: 'https://github.com/LexonPro/cpu-Scheduler',
    demoUrl: 'https://cpu-scheduler-theta.vercel.app/',
    repoVerified: true,
  },
];
