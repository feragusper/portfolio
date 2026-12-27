import type { Text } from "./types";

/** `cv` goes on the CVs and the site; `more` is extra detail for the site only. */
type SkillGroup = { label: Text; cv: string[]; more: string[] };

export const SKILLS = {
  core: {
    label: { en: "Android & Mobile", es: "Android y Móvil" },
    cv: ["Kotlin", "Android SDK", "Jetpack Compose", "Coroutines & Flow", "Hilt / Dagger", "Room", "Retrofit / OkHttp", "Ktor", "RxJava", "ExoPlayer", "React Native"],
    more: [],
  },
  arch: {
    label: { en: "Architecture & Practices", es: "Arquitectura y Prácticas" },
    cv: ["Clean Architecture", "MVP", "MVVM", "MVI", "TDD", "Code Review", "REST", "GraphQL", "Agile / Scrum"],
    more: ["OOP"],
  },
  test: {
    label: { en: "Testing", es: "Testing" },
    cv: ["JUnit", "Mockk", "Mockito", "Turbine", "Espresso", "Robolectric"],
    more: ["Spek"],
  },
  cicd: {
    label: { en: "CI/CD & Infrastructure", es: "CI/CD e Infraestructura" },
    cv: ["Git", "GitHub Actions", "GitLab CI/CD", "CircleCI", "Bitrise", "Jenkins", "Gradle", "Firebase", "Bugsnag", "Datadog"],
    more: ["Docker", "Kubernetes", "Helm", "Crashlytics"],
  },
  frontend: {
    label: { en: "Frontend & Multiplatform", es: "Frontend y Multiplataforma" },
    cv: [],
    more: ["TypeScript", "Next.js", "React", "Angular", "Compose Multiplatform", "HTML/CSS", "Tailwind CSS"],
  },
  ai: {
    label: { en: "AI & Productivity", es: "IA y Productividad" },
    cv: ["Claude", "Gemini / Google AI Studio", "GitHub Copilot", "MS Copilot", "Codex", "Lovable", "MCP Development"],
    more: ["Cursor", "Agentic Pipelines", "Suno", "Moises", "Udio"],
  },
  backend: {
    label: { en: "Backend & Data", es: "Backend y Datos" },
    cv: [],
    more: ["KMP (Kotlin Multiplatform)", "Spring Boot", "PostgreSQL", "Node.js", "PHP", "MySQL", "REST APIs", "GraphQL"],
  },
  tools: {
    label: { en: "Tools & Collaboration", es: "Herramientas y Colaboración" },
    cv: ["Jira", "Confluence", "Figma", "Zeplin", "Linear", "Trello", "Swagger"],
    more: ["GitHub", "Bitbucket", "InVision"],
  },
  earlier: {
    label: { en: "Earlier Stack", es: "Stack Anterior" },
    cv: ["Java", "PHP", "Symfony", "Laravel", "MySQL", "Node.js", "JavaScript", "Perl"],
    more: ["JNI"],
  },
} satisfies Record<string, SkillGroup>;
