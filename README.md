# Portfolio — Fernando Pérez

Personal portfolio of Fernando Pérez, told as an illustrated story: one character, two doors (work and life), and a world you walk through by scrolling. Spanish and English, with CVs generated as PDFs.

🔗 **Live:** https://feragusper.vercel.app

---

## What it does

- **Two doors**: the home page leads to work (`/trabajo`) and life (`/vida`).
- **Work**: four chapters (apprentice, lead, nomad, dad) told as one scroll-driven walk with a toy at each stop. Between lead and nomad, the org chart flies off.
- **Life**: a house with six rooms, each with something to play with: piano, workshop (personal projects), grill, sports, travel map with a drawing sheet, and nursery. The piano is silent until the visitor turns the sound on.
- **In a hurry** (`/resumen`): the whole career on one screen, as a boarding pass, with contact links and the three CVs.
- **Languages in the URL**: every page exists under `/es` and `/en`. [`proxy.ts`](proxy.ts) redirects URLs without a language, using the saved choice first and then the browser's preference. `/projects` redirects to the workshop.
- **One content source**: [`content/`](content) feeds both the site and the CVs.
- **Reduced motion**: visitors who ask for less motion get the same stops stacked, without the moving world.

---

## Tech stack

| Area | Tech |
|------|------|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| UI | [React 19](https://react.dev) |
| Language | [TypeScript 5](https://www.typescriptlang.org) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) (via `@tailwindcss/postcss`) |
| Animation | [Framer Motion](https://www.framer.com/motion/) |
| PDF generation | [@react-pdf/renderer](https://react-pdf.org) |
| Linting | ESLint 9 + `eslint-config-next` |
| Hosting | [Vercel](https://vercel.com) |

> **Note:** this repo pins Next.js 16, which introduces breaking changes vs older majors. See [`AGENTS.md`](AGENTS.md) — consult `node_modules/next/dist/docs/` before changing framework code.

---

## Architecture

```
proxy.ts             Redirects to /es or /en
app/[lang]/          Root layout and pages (home, trabajo, vida, resumen)
app/global-not-found.tsx   404 page, in both languages
components/          Avatar, Home, Summary, TopBar, Analytics
components/story/    Work story: shared engine (Trip), flying board (Flip), one file per chapter
components/life/     The house (Life), shared room (Room), one file per room, piano sound (music)
content/             Profile, experience, products, projects, skills, stories, UI copy
lib/                 Language and motion hooks, routes and metadata, fonts, Umami
scripts/             generate-cv.tsx builds the PDF CVs from content/
                     generate-share.tsx draws the share images and icons with the avatar
public/cv/           Output PDFs (full / short / ATS)
public/share/        Output share images, one per language
```

---

## Getting started

Requires Node.js 18.18+ (Node 20+ recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

### Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the dev server (hot reload) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run generate-cv` | Regenerate the PDF CVs into `public/cv/` |
| `npm run generate-share` | Redraw share images and icons (needs Google Chrome and a network connection for the fonts) |

---

## Environment

No environment variables are required to run or build the site — it is fully static and content-driven. `metadataBase` (the canonical URL used for OG/Twitter) is `SITE_URL` in [`lib/routes.ts`](lib/routes.ts); update it there if the domain changes.

### Analytics (optional)

[Umami](https://umami.is) analytics is wired up but only activates when a website ID is present (see `.env.local.example`):

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | Umami website ID. If unset, no analytics script is rendered. |
| `NEXT_PUBLIC_UMAMI_SRC` | Optional script URL override for self-hosted Umami (defaults to Umami Cloud). |

Tracking lives in `components/Analytics.tsx` (script, scroll depth, `data-section` views) and `lib/umami.ts` (typed `track()` helper). Events: `scroll-depth`, `section-view`, `door`, `toy`, `postcard`, `project-link`, `cv-download`, `hurry`, `social-click`, `language-toggle`.

`.env*` files are gitignored, so any future secrets stay out of version control.

---

## CI/CD & Deploy

Deployed on **Vercel** (project linked via `.vercel/project.json`).

- **Push to `main`** → Vercel builds and deploys to production (`npm run build`).
- **Pull requests / other branches** → Vercel creates preview deployments automatically.

To deploy manually:

```bash
npx vercel        # preview deployment
npx vercel --prod # production deployment
```

Build output and `.vercel/` are gitignored.

---

## License

Personal project — all rights reserved.
