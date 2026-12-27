import type { Text } from "./types";

export type ChapterId = "pibe" | "lider" | "nomada" | "padre";

/** The four ages of the story. `ready` flips when a chapter's scenes are built. */
export type Chapter = { id: ChapterId; from: string; to?: string; name: Text; ready: boolean };

export const CHAPTERS: Chapter[] = [
  { id: "pibe", from: "2007", to: "2012", name: { es: "El pibe", en: "The kid" }, ready: false },
  { id: "lider", from: "2012", to: "2018", name: { es: "El líder", en: "The lead" }, ready: false },
  { id: "nomada", from: "2018", to: "2025", name: { es: "El nómada", en: "The nomad" }, ready: true },
  { id: "padre", from: "2025", name: { es: "El padre", en: "The dad" }, ready: false },
];
