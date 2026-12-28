import type { Text } from "./types";

export type ChapterId = "aprendiz" | "lider" | "nomada" | "experto";

/** The four stages of the career. `name` is the verb, `tag` says who I was. */
export type Chapter = { id: ChapterId; from: string; to?: string; name: Text; tag: Text };

export const CHAPTERS: Chapter[] = [
  { id: "aprendiz", from: "2007", to: "2012", name: { es: "Aprender", en: "Learn" }, tag: { es: "Los cimientos", en: "The foundations" } },
  { id: "lider", from: "2012", to: "2018", name: { es: "Liderar", en: "Lead" }, tag: { es: "Líder de equipos", en: "Team lead" } },
  { id: "nomada", from: "2018", to: "2025", name: { es: "Explorar", en: "Explore" }, tag: { es: "Nómada digital", en: "Digital nomad" } },
  { id: "experto", from: "2025", name: { es: "Orquestar", en: "Orchestrate" }, tag: { es: "Ingeniero con experiencia", en: "Seasoned engineer" } },
];

export const getChapter = (id: ChapterId): Chapter => CHAPTERS.find((c) => c.id === id)!;
