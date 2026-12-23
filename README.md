# Shikhar Maurya — Developer Portfolio

Personal developer portfolio for **Shikhar Maurya**, B.Tech in Data Science student at GL Bajaj Institute of Technology and Management (Class of 2028), Greater Noida, India.

Live site: [https://lexonpro.vercel.app](https://lexonpro.vercel.app)

## Highlights

- **Verified project showcase**: Descriptions, tech stacks, statuses, and links are audited against public repositories at [github.com/LexonPro](https://github.com/LexonPro). `DataRace` is explicitly badged **In Progress**; `Circular Match` is reserved at priority #1 pending repository verification.
- **Data-driven architecture**: All profile info, skills, projects, experience, and achievements live cleanly under `src/data/` rather than hardcoded inside UI components.
- **Honest live metrics**: GitHub (`api.github.com`) and LeetCode (`alfa-leetcode-api.onrender.com`) metrics use request timeouts, strict response validation, loading skeletons, and explicit unavailable states—never fabricated fallback numbers.
- **Security & privacy hardened**: Security headers and CSP configured in `vercel.json`, external URL sanitization, honeypot + validation + cooldown on the contact form, no personal phone number exposed, and zero secrets committed.
- **Accessible & responsive**: Semantic landmarks, skip-to-content link, keyboard-friendly modals (`Escape` + focus restoration), visible `:focus-visible` states, and `prefers-reduced-motion` support via Framer Motion `<MotionConfig reducedMotion="user">`.
- **Lean bundle**: Zero-byte architectural SVG project previews (replacing 6.4 MB of large raster images), WebP-optimized badge previews, lazy-loaded modals and activity section, and no artificial loading splash screen.

## Tech Stack

- **Framework**: React 19, Vite 8
- **Styling**: Tailwind CSS 3 with custom CSS design tokens
- **Motion**: Framer Motion 12 (`reducedMotion="user"`)
- **Icons**: `react-icons`
- **Activity Widget**: `react-github-calendar` (lazy-loaded with error boundary)
- **Linting**: Oxlint
- **Hosting**: Vercel (configured via `vercel.json`)

## Project Structure

```text
portfolioWebsite/
├── public/
│   ├── certificates/      # Verifiable PDFs and optimized WebP badges
│   ├── favicon.svg
│   ├── og-image.png       # 1200x630 Open Graph preview image
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/        # Reusable UI sections, modals, SVG visuals
│   ├── data/              # Structured portfolio content (profile, skills, projects, ...)
│   ├── utils/             # URL/input sanitization and fetch timeout helpers
│   ├── App.jsx
│   ├── index.css          # Design tokens and base styles
│   └── main.jsx
├── .env.example
├── index.html             # SEO, Open Graph, Twitter Card metadata
├── tailwind.config.js     # Semantic design token bindings
├── vercel.json            # SPA rewrites and HTTP security headers
└── vite.config.js         # Chunk splitting and build configuration
```

## Getting Started

```bash
# Install dependencies (npm or pnpm)
npm install
# or
pnpm install

# Optional: copy public environment variables
cp .env.example .env.local

# Start local dev server
npm run dev
```

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Builds the production bundle to `dist/` (source maps disabled) |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs Oxlint checks |

## Environment Variables

All `VITE_*` variables are **public** and embedded in the browser bundle. Never place private API keys or secrets here.

| Variable | Required | Purpose |
| :--- | :--- | :--- |
| `VITE_FORMSPREE_ENDPOINT` | No | Formspree HTTPS URL (e.g. `https://formspree.io/f/<id>`). When unset, the contact form honestly opens a pre-filled `mailto:` email draft. |
| `VITE_SITE_URL` | No | Canonical base URL override (defaults to `https://lexonpro.vercel.app`). |
| `VITE_LINKEDIN_URL` | No | LinkedIn profile URL override. |

## Deployment (Vercel)

This project ships with a ready-to-use `vercel.json` containing Vite SPA rewrites, immutable caching for `/assets/*`, and strict HTTP security headers (CSP, HSTS, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Content-Type-Options`).

1. Push the repository to GitHub (after reviewing changes locally).
2. In Vercel, import `LexonPro/portfolioWebsite` (or keep the existing project linked to `lexonpro.vercel.app`).
3. Confirm Framework Preset: **Vite**, Build Command: `vite build`, Output Directory: `dist`.
4. Optionally add `VITE_FORMSPREE_ENDPOINT` and `VITE_LINKEDIN_URL` under **Settings → Environment Variables**.
5. Trigger a production deployment and verify HTTP headers on `https://lexonpro.vercel.app`.

## Updating Content

- Edit `src/data/profile.js` to confirm LinkedIn URL, bio, or email.
- Edit `src/data/projects.js` to populate `Circular Match` once the repository is public/confirmed.
- Edit `src/data/experience.js` and `src/data/achievements.js` as new internships, projects, or certificates are completed.
