import type { Stop } from "./stop";

export type PadreStop = "baby" | "market" | "robots" | "mate";

export const PADRE_STOPS: Stop<PadreStop>[] = [
  {
    id: "baby",
    label: { es: "Málaga", en: "Málaga" },
    line: {
      es: "Hogar en Málaga, trabajo estable y un jefe nuevo que aún no habla, pero ya manda.",
      en: "A home in Málaga, a steady job and a new boss who can't talk but runs the place.",
    },
  },
  {
    id: "market",
    label: { es: "REWE", en: "REWE" },
    title: { es: "REWE digital", en: "REWE digital" },
    line: {
      es: "Android para un gigante de los supermercados alemanes. ¿Ordenamos la estantería?",
      en: "Android for one of Germany's biggest grocers. That shelf needs tidying.",
    },
    card: {
      source: { job: "rewe" },
      when: { es: "Desde abril de 2025", en: "Since April 2025" },
      role: { es: "Senior Android, desde Málaga", en: "Senior Android, from Málaga" },
      body: {
        es: "Herramientas internas y soluciones para clientes, codo a codo con diseño, producto y backend.",
        en: "Internal tools and customer-facing apps, side by side with design, product and backend.",
      },
    },
  },
  {
    id: "robots",
    label: { es: "IA", en: "AI" },
    title: { es: "Mis nuevos compañeros", en: "My new teammates" },
    line: {
      es: "Los robots escriben y prueban. La última palabra sigue siendo mía.",
      en: "The robots write and test. The last word is still mine.",
    },
    card: {
      source: { job: "rewe" },
      when: { es: "Todos los días", en: "Every day" },
      role: { es: "Grupo de arquitectura mobile", en: "Mobile architecture group" },
      tags: ["Claude", "GitHub Copilot", "Codex", "MCP"],
      body: {
        es: "Ayudo a que los equipos mobile adopten bien la IA. También hice mi propio servidor MCP, para darle herramientas a medida.",
        en: "I help the mobile teams adopt AI well. I also built my own MCP server, to give it custom tools.",
      },
    },
  },
  {
    id: "mate",
    label: { es: "Hoy", en: "Today" },
    title: { es: "¿Un mate?", en: "Got a minute?" },
    line: {
      es: "Hasta aquí la historia. Si quieres seguir conversando, yo preparo el mate.",
      en: "That's the story so far. If you want to keep talking, I'll make the mate.",
    },
  },
];
