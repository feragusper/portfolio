# Portfolio — Fernando Pérez

Professional site of Fernando Pérez, senior software engineer: the products he worked on, what he brought to each one, and his full experience. Spanish and English, with CVs generated as PDFs.

🔗 **Live:** https://feragusper.vercel.app

---

## What it does

- **One page per language** (`/es`, `/en`): hero, case studies, strengths, experience, technologies, his own tools and contact.
- **One page per case** (`/es/swiftkey`): the project, his contribution, technologies and links to the product.
- **One device, many products**: on wide screens a single device stays in place and changes shape and screen as you scroll. Everything is gray except the part Fernando worked on. The screens are drawings, not screenshots.
- **One accent color**, a pastel green, used for his own work and for what responds to the pointer.
- **Languages in the URL**: [`proxy.ts`](proxy.ts) redirects URLs without a language, using the saved choice first and then the browser's preference.
- **Old addresses**: pages of earlier versions go to the matching section ([`lib/old-pages.ts`](lib/old-pages.ts)).
- **One content source**: [`content/`](content) feeds the site, the CVs and the cover letters.
- **Reduced motion**: visitors who ask for less motion get no transitions.

---

## Tech stack

| Area | Tech |
|------|------|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| UI | [React 19](https://react.dev) |
| Language | [TypeScript 5](https://www.typescriptlang.org) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) (via `@tailwindcss/postcss`) |
| Animation | CSS transitions |
| PDF generation | Headless Google Chrome |
| Linting | ESLint 9 + `eslint-config-next` |
| Hosting | [Vercel](https://vercel.com) |

> **Note:** this repo pins Next.js 16, which introduces breaking changes vs older majors. See [`AGENTS.md`](AGENTS.md) — consult `node_modules/next/dist/docs/` before changing framework code.

---

## Architecture

```
proxy.ts             Redirects to /es or /en
app/[lang]/          Root layout and the page
app/global-not-found.tsx   404 page, in both languages
components/          Home (the page), Screen (the drawn interfaces), Analytics
content/             work (the case studies), experience, projects, skills, profile, documents (letters), UI copy;
                     products is the full record of past products, kept as the source for work
lib/                 Routes and metadata, old addresses, font, Umami
scripts/             generate-cv.tsx prints the CVs and cover letters from content/
                     generate-share.tsx draws the share images and icons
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

Tracking lives in `components/Analytics.tsx` (script, scroll depth, `data-section` views) and `lib/umami.ts` (typed `track()` helper). Events: `scroll-depth`, `section-view`, `project-link`, `case-open`, `cv-download`, `social-click`, `language-toggle`.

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
