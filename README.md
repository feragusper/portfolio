# Portfolio — Fernando Pérez

Personal portfolio of Fernando Pérez, told as an illustrated story: one character, two doors (work and life), and a world you walk through by scrolling. Spanish and English, with CVs generated as PDFs.

🔗 **Live:** https://feragusper.vercel.app

---

## What it does

- **Two doors**: the home page leads to work (`/trabajo`) and life (`/vida`), with an envelope that goes straight to contact.
- **Work**: four stages (learn, lead, explore, orchestrate) told as one scroll-driven walk with a toy at each stop. The first stop of a stage sums it up and its projects hang from it as smaller stops. Between lead and explore, one press flips the org chart and carries on into the next stage.
- **Life**: a house with six rooms, each with something to play with: piano, workshop (personal projects), grill, sports, travel map with a drawing sheet, and nursery. The piano is silent until the visitor turns the sound on.
- **In a hurry** (`/resumen`): the visitor says how long they have (10 s, 30 s or 1 min) and gets only what fits.
- **Contact** (`/contacto`): email, links, two CVs (illustrated and ATS) and two cover letters, each in Spanish and English. It is also the last scene of the work story.
- **Languages in the URL**: every page exists under `/es` and `/en`. [`proxy.ts`](proxy.ts) redirects URLs without a language, using the saved choice first and then the browser's preference. `/projects` redirects to the workshop.
- **One content source**: [`content/`](content) feeds the site, the CVs and the cover letters.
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
| PDF generation | Headless Google Chrome |
| Linting | ESLint 9 + `eslint-config-next` |
| Hosting | [Vercel](https://vercel.com) |

> **Note:** this repo pins Next.js 16, which introduces breaking changes vs older majors. See [`AGENTS.md`](AGENTS.md) — consult `node_modules/next/dist/docs/` before changing framework code.

---

## Architecture

```
proxy.ts             Redirects to /es or /en
app/[lang]/          Root layout and pages (home, trabajo, vida, resumen, contacto)
app/global-not-found.tsx   404 page, in both languages
components/          Avatar, Home, Summary, Contact, Documents, Mate, TopBar, Analytics
components/story/    Work story: shared engine (Trip), flying board (Flip), one file per chapter
components/life/     The house (Life), shared room (Room), one file per room, piano sound (music)
content/             Profile, experience, documents (letters), products, projects, skills, stories, UI copy
lib/                 Language and motion hooks, routes and metadata, fonts, Umami
scripts/             generate-cv.tsx prints the CVs and cover letters from content/
                     generate-share.tsx draws the share images and icons with the avatar
public/cv/           Output PDFs, `fernando-perez-{cv,cv-ats,letter-engineer,letter-lead}-{es,en}.pdf`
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
| `npm run generate-cv` | Regenerate the CVs and cover letters into `public/cv/` (needs Google Chrome and a network connection for the fonts) |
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
