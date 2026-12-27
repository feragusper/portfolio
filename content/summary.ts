import type { JobId } from "./experience";
import type { Text } from "./types";

/** One line per job for the one-screen summary. Company and dates come from EXPERIENCE. */
export const SUMMARY_JOBS: Record<JobId, { role: Text; known?: string }> = {
  rewe: { role: { es: "Senior Android y grupo de arquitectura", en: "Senior Android and architecture group" } },
  latch: { role: { es: "Senior Android", en: "Senior Android" }, known: "Door" },
  thefork: { role: { es: "Senior Android", en: "Senior Android" } },
  intive: { role: { es: "Senior Android", en: "Senior Android" }, known: "Nubi" },
  coorva: { role: { es: "Senior Android", en: "Senior Android" }, known: "Smithsonian Channel" },
  cardumen: { role: { es: "Cofundador y líder técnico", en: "Co-founder and tech lead" } },
  mercadolibre: { role: { es: "Líder de proyecto mobile", en: "Mobile project leader" } },
  globallogic: { role: { es: "Líder técnico y gerente técnico", en: "Tech lead and technical manager" }, known: "Gulfstream" },
  teracode: { role: { es: "De junior PHP a líder técnico Android", en: "From PHP junior to Android tech lead" }, known: "SwiftKey" },
};

export const SUMMARY_FACTS: { big: string; text: Text }[] = [
  { big: "20+", text: { es: "años creando software", en: "years building software" } },
  { big: "Top 100", text: { es: "una de las primeras cien apps de Android", en: "one of the first hundred Android apps" } },
  { big: "20+", text: { es: "personas en el equipo de Gulfstream, como líder técnico", en: "people on the Gulfstream team, as tech lead" } },
];

export const SUMMARY_SKILLS = ["Kotlin", "Jetpack Compose", "Coroutines & Flow", "Clean Architecture", "MVI / MVVM", "Testing", "CI/CD", "GraphQL", "Claude, Copilot, Codex", "MCP"];
