import type { Text } from "./types";

/** Grouped for the ATS CV, starting with what matters most today. Plain names, as job posts write them. */
export const SKILLS: { label: Text; items: string[] }[] = [
  { label: { es: "Lenguajes de programación", en: "Programming languages" }, items: ["Kotlin", "Java", "TypeScript", "JavaScript", "PHP", "SQL"] },
  { label: { es: "Inteligencia artificial", en: "Artificial intelligence" }, items: ["AI agents", "Model Context Protocol (MCP)", "Agent skills", "Claude", "GitHub Copilot", "Codex", "Gemini"] },
  { label: { es: "Arquitectura y prácticas", en: "Architecture and practices" }, items: ["Clean Architecture", "MVI", "MVVM", "Modularization", "Design systems", "REST APIs", "GraphQL", "TDD", "Code review", "Agile", "Scrum"] },
  { label: { es: "Backend y datos", en: "Backend and data" }, items: ["Spring Boot", "Ktor", "Node.js", "PostgreSQL", "MySQL", "Firebase"] },
  { label: { es: "Frontend y móvil", en: "Frontend and mobile" }, items: ["React", "Next.js", "Angular", "HTML", "CSS", "Android", "Jetpack Compose", "Coroutines", "Flow", "RxJava", "Kotlin Multiplatform", "Compose Multiplatform", "React Native"] },
  { label: { es: "Pruebas", en: "Testing" }, items: ["JUnit", "MockK", "Mockito", "Turbine", "Espresso", "Robolectric"] },
  { label: { es: "CI/CD e infraestructura", en: "CI/CD and infrastructure" }, items: ["Git", "GitHub Actions", "GitLab CI/CD", "CircleCI", "Bitrise", "Jenkins", "Docker", "Kubernetes", "Datadog"] },
];

/** The short list, for the illustrated CV. */
export const TOP_SKILLS = ["Kotlin", "Java", "TypeScript", "React", "Next.js", "Node.js", "Spring Boot", "GraphQL", "PostgreSQL", "Clean Architecture", "CI/CD", "Claude", "Copilot", "MCP"];
