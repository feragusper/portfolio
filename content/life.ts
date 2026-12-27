import type { Text } from "./types";

type Story = { title: Text; text: Text };

/** Personal side. Source copy for the rooms of the house. */
export const LIFE = {
  music: {
    title: {
      en: "Music",
      es: "Música",
    },
    text: {
      en: "Music has been part of my life for a long time. I studied classical piano and still love the discipline it demands. More recently I've been using Suno, Moises, and Udio to experiment with composition and production.",
      es: "La música es parte de mi vida desde hace mucho. Estudié piano clásico y sigo disfrutando de la disciplina que exige. Últimamente uso Suno, Moises y Udio para experimentar con composición y producción.",
    },
  },
  travel: {
    title: {
      en: "Travel",
      es: "Viajes",
    },
    text: {
      en: "Lived and worked in Spain, Argentina, and the US. Being somewhere else changes how you see problems.",
      es: "Viví y trabajé en España, Argentina y Estados Unidos. Estar en otro lugar cambia cómo ves los problemas.",
    },
  },
  cycling: {
    title: {
      en: "Cycling",
      es: "Ciclismo",
    },
    text: {
      en: "Long rides are where I clear my head. The rhythm of pedaling and the quiet of the road.",
      es: "Los paseos largos son donde despejo mi cabeza. El ritmo del pedaleo y la quietud del camino.",
    },
  },
  cooking: {
    title: {
      en: "Cooking",
      es: "Cocina",
    },
    text: {
      en: "Good food needs patience, good ingredients, and iteration. Same as code, honestly.",
      es: "La buena comida necesita paciencia, buenos ingredientes e iteración. Igual que el código, en serio.",
    },
  },
} satisfies Record<string, Story>;

/** How I work with AI. Source copy for the REWE chapter. */
export const AI = {
  built: {
    title: {
      en: "Built, not just used",
      es: "Construido, no solo usado",
    },
    text: {
      en: "Built a custom MCP (Model Context Protocol) server that extends AI assistants with domain-specific tools, enabling workflows that standard integrations don't support.",
      es: "Construí un servidor MCP (Model Context Protocol) propio que extiende asistentes de IA con herramientas de dominio específico, habilitando flujos que las integraciones estándar no soportan.",
    },
  },
  rewe: {
    title: {
      en: "AI Architecture at REWE",
      es: "Arquitectura de IA en REWE",
    },
    text: {
      en: "Part of the architecture group at REWE digital evaluating AI tools, setting standards, and helping engineers actually use them in day-to-day delivery.",
      es: "Parte del grupo de arquitectura en REWE digital evaluando herramientas de IA, definiendo estándares y ayudando a los ingenieros a usarlas en la entrega diaria.",
    },
  },
  creative: {
    title: {
      en: "Creative use too",
      es: "También creativo",
    },
    text: {
      en: "I use Suno, Moises, and Udio to compose, separate stems, and experiment with production. Same curiosity, different medium.",
      es: "Uso Suno, Moises y Udio para componer, separar stems y experimentar con producción. La misma curiosidad, otro medio.",
    },
  },
} satisfies Record<string, Story>;
