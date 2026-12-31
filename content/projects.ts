import type { Text } from "./types";

type ProjectLinks = {
  site?: string; // GitHub Pages landing
  live?: string; // deployed app
  code?: string; // public repo
  press?: string; // press coverage
};

export type PetProject = {
  name: string;
  tagline: Text;
  description: Text;
  tags: string[];
  links: ProjectLinks;
  isPrivate?: boolean;
  featured?: boolean;
};

export const TOOLBOX_URL = "https://feragusper-toolbox.vercel.app";
/** The bands Fernando played in and the music he makes. */
export const SOUNDBOX_URL = "https://feragusper-soundbox.vercel.app";

export const PROJECTS: PetProject[] = [
  {
    name: "SmokeAnalytics",
    featured: true,
    tagline: {
      en: "Awareness, not guilt.",
      es: "Conciencia, no culpa.",
    },
    description: {
      en: "A smoking journal that makes your patterns visible without turning the product into noise. Log with a single tap and get your pace, averages, goals and a map of where it happens — the same product running on Android, Web and Wear OS from one Kotlin Multiplatform codebase.",
      es: "Un diario de cigarrillos que hace visibles tus patrones sin convertir el producto en ruido. Registras con un toque y ves tu ritmo, promedios, objetivos y un mapa de dónde pasa — el mismo producto en Android, Web y Wear OS desde una única base Kotlin Multiplatform.",
    },
    tags: ["Kotlin Multiplatform", "Compose", "Wear OS", "Firebase"],
    links: {
      site: "https://feragusper.github.io/SmokeAnalytics/",
      code: "https://github.com/feragusper/SmokeAnalytics",
    },
  },
  {
    name: "Calendar Insights",
    tagline: {
      en: "See where your time actually goes.",
      es: "Descubre en qué se va tu tiempo.",
    },
    description: {
      en: "Syncs your Google Calendar, categorizes events with rules you control, and turns them into time-spent reports, period-over-period movers and a daily timeline — including time that never lands on a calendar.",
      es: "Sincroniza tu Google Calendar, categoriza eventos con reglas que tú controlas y los convierte en reportes de tiempo, comparativas período a período y un timeline diario — incluyendo el tiempo que nunca llega al calendario.",
    },
    tags: ["Next.js", "TypeScript", "Google Calendar", "Analytics"],
    links: {
      site: "https://feragusper.github.io/CalendarInsights/",
      live: "https://calendar-insights-mu.vercel.app",
      code: "https://github.com/feragusper/CalendarInsights",
    },
  },
  {
    name: "Labulog",
    tagline: {
      en: "Every application, under control.",
      es: "Cada postulación, bajo control.",
    },
    description: {
      en: "A job-application tracker with market intel: a granular pipeline, per-application timeline, funnel metrics, a Kanban board, and an anti ghost-job lookup that tells you whether you already applied to a posting and how it went.",
      es: "Un tracker de búsquedas laborales con inteligencia de mercado: pipeline granular, timeline por postulación, métricas de funnel, tablero Kanban y un lookup anti ghost-job que te dice si ya aplicaste a un aviso y cómo terminó.",
    },
    tags: ["FastAPI", "React", "TypeScript", "Job Hunting"],
    links: {
      site: "https://feragusper.github.io/labulog/",
      live: "https://labulog.onrender.com",
      code: "https://github.com/feragusper/labulog",
    },
  },
  {
    name: "Comidas Pérez Edelberg",
    tagline: {
      en: "The week's menu, sorted.",
      es: "El menú de la semana, resuelto.",
    },
    description: {
      en: "A private meal planner for a family of three: a weekly menu that respects each person's dietary rules, a pantry tracker, AI meal suggestions blending history with new ideas, and a shopping list with only what's missing.",
      es: "Un planificador de comidas privado para una familia de tres: un menú semanal que respeta las reglas de cada uno, control de despensa, sugerencias de IA que mezclan historial con ideas nuevas y una lista de compras con solo lo que falta.",
    },
    tags: ["React", "TypeScript", "Supabase", "AI"],
    links: {
      site: "https://feragusper.github.io/comidas-perez-edelberg/",
      code: "https://github.com/feragusper/comidas-perez-edelberg",
    },
  },
  {
    name: "Barrani",
    isPrivate: true,
    tagline: {
      en: "Household finance, in focus.",
      es: "Las finanzas del hogar, claras.",
    },
    description: {
      en: "Personal finance app to manage accounts, expenses, income and investments, with profitability tracking and forecasting so the whole household picture stays legible.",
      es: "App de finanzas personales para gestionar cuentas, gastos, ingresos e inversiones, con seguimiento de rentabilidad y proyección para mantener legible el panorama del hogar.",
    },
    tags: ["Next.js", "TypeScript", "Drizzle", "Finance"],
    links: {
      live: "https://barrani-black.vercel.app",
    },
  },
  {
    name: "TuneVid",
    tagline: {
      en: "Early COVID-19 screening by sound.",
      es: "Screening temprano de COVID-19 por sonido.",
    },
    description: {
      en: "A pandemic-era app for early COVID-19 detection: it measures acoustic impedance changes in the ear-nose-mouth channel, adds a cough and smell test, and flags who to prioritize for a PCR. Presented by UTN and covered by La Nación.",
      es: "Una app de la pandemia para detección temprana de COVID-19: mide cambios de impedancia acústica en el canal oído-nariz-boca, suma un test de tos y olfato, y prioriza a quién derivar a un PCR. Presentada por la UTN y cubierta por La Nación.",
    },
    tags: ["Android", "Health", "Signal Processing"],
    links: {
      code: "https://github.com/feragusper/TuneVid",
      press: "https://www.lanacion.com.ar/tecnologia/la-utn-presento-tunevid-app-deteccion-temprana-nid2506574/",
    },
  },
  {
    name: "Harmonia",
    isPrivate: true,
    tagline: {
      en: "Rehearsals and shows, organized.",
      es: "Ensayos y shows, organizados.",
    },
    description: {
      en: "A web product to organize rehearsals and shows for my piano-and-voice duo — setlists, songs, and upcoming performances in one place.",
      es: "Un producto web para organizar los ensayos y shows de mi dúo de piano y voz — setlists, canciones y próximas actuaciones en un solo lugar.",
    },
    tags: ["Next.js", "TypeScript", "Music"],
    links: {},
  },
  {
    name: "Shared Bookmarks",
    tagline: {
      en: "A bookmark folder for two.",
      es: "Una carpeta de favoritos para dos.",
    },
    description: {
      en: "A Manifest V3 Chrome extension that lets two people share a bookmark folder in real time, fully integrated with Chrome's native bookmark manager. Firebase backend over REST — no bundler, no SDK.",
      es: "Una extensión de Chrome (Manifest V3) que permite a dos personas compartir una carpeta de favoritos en tiempo real, integrada con el gestor nativo de Chrome. Backend Firebase por REST — sin bundler ni SDK.",
    },
    tags: ["Chrome Extension", "JavaScript", "Firebase"],
    links: {
      code: "https://github.com/feragusper/shared-bookmarks",
    },
  },
];
