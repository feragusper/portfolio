import type { Text } from "./types";

export type ChapterId = "pibe" | "lider" | "nomada" | "padre";

/** The four ages of the story. */
export type Chapter = { id: ChapterId; from: string; to?: string; name: Text };

export const CHAPTERS: Chapter[] = [
  { id: "pibe", from: "2007", to: "2012", name: { es: "El pibe", en: "The kid" } },
  { id: "lider", from: "2012", to: "2018", name: { es: "El líder", en: "The lead" } },
  { id: "nomada", from: "2018", to: "2025", name: { es: "El nómada", en: "The nomad" } },
  { id: "padre", from: "2025", name: { es: "El padre", en: "The dad" } },
];

export const getChapter = (id: ChapterId): Chapter => CHAPTERS.find((c) => c.id === id)!;
