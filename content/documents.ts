import type { Lang, Text } from "./types";

export type DocId = "cv" | "cv-ats" | "letter-engineer" | "letter-lead";

export type Doc = { id: DocId; kind: "cv" | "letter"; color: string; title: Text; note: Text };

/** What people can take home. Every one exists in both languages. */
export const DOCS: Doc[] = [
  { id: "cv", kind: "cv", color: "#ffd23f", title: { es: "CV ilustrado", en: "Illustrated CV" }, note: { es: "Una página con color, para personas.", en: "One colourful page, for people." } },
  { id: "cv-ats", kind: "cv", color: "#cfd6e4", title: { es: "CV para ATS", en: "ATS CV" }, note: { es: "Texto simple, para portales de empleo.", en: "Plain text, for job portals." } },
  { id: "letter-engineer", kind: "letter", color: "#6fe0c1", title: { es: "Carta: ingeniero", en: "Letter: engineer" }, note: { es: "Para equipos que crean producto.", en: "For teams building a product." } },
  { id: "letter-lead", kind: "letter", color: "#ff8a4c", title: { es: "Carta: líder e IA", en: "Letter: lead and AI" }, note: { es: "Para equipos que quieren dar un salto.", en: "For teams ready for a leap." } },
];

export const docFile = (id: DocId, lang: Lang) => `fernando-perez-${id}-${lang}.pdf`;
export const docUrl = (id: DocId, lang: Lang) => `/cv/${docFile(id, lang)}`;

/** Cover letters, written without a company name so that they can be sent as they are. */
export const LETTERS: Record<"letter-engineer" | "letter-lead", Record<Lang, { opening: string; body: string[]; points: [string, string][]; closing: string }>> = {
  "letter-engineer": {
    es: {
      opening: "Hola:",
      body: [
        "Hace más de veinte años que creo software y lo que más me gusta sigue siendo lo mismo: tomar una idea y dejarla funcionando en manos de la gente.",
        "Trabajé en SwiftKey cuando empezaba, en el software de cabina de los jets Gulfstream, en el carrito de Mercado Libre, en una billetera digital y en las reservas de TheFork. Son productos muy distintos con algo en común: primero había que entender el problema y después elegir la tecnología.",
        "Hoy soy ingeniero de software sénior en REWE digital. Desarrollo producto, participo en el grupo de arquitectura y trabajo a diario con agentes de IA. Ellos aceleran; yo reviso y respondo por el resultado.",
      ],
      points: [
        ["Criterio", "sé cuándo hace falta una arquitectura y cuándo alcanza con algo simple."],
        ["Autonomía", "pasé años trabajando en remoto con equipos de varios países."],
        ["Equipo", "disfruto trabajar con diseño, producto y backend, y compartir lo que sé."],
      ],
      closing: "Me encantaría conocer su producto y contarles cómo puedo ayudar. ¿Conversamos?",
    },
    en: {
      opening: "Hello,",
      body: [
        "I have been building software for over twenty years, and my favourite part is still the same: taking an idea and leaving it working in people's hands.",
        "I worked on SwiftKey when it was starting out, on the cabin software of Gulfstream jets, on the Mercado Libre cart, on a digital wallet and on bookings at TheFork. Very different products with one thing in common: the problem had to be understood before choosing the technology.",
        "Today I am a Senior Software Engineer at REWE digital. I build product, take part in the architecture group and work with AI agents every day. They speed things up; I review and answer for the result.",
      ],
      points: [
        ["Judgement", "I know when architecture is needed and when something simple will do."],
        ["Autonomy", "I spent years working remotely with teams in several countries."],
        ["Teamwork", "I enjoy working with design, product and backend, and sharing what I know."],
      ],
      closing: "I would love to hear about your product and tell you how I can help. Shall we talk?",
    },
  },
  "letter-lead": {
    es: {
      opening: "Hola:",
      body: [
        "Una herramienta de IA, por sí sola, no hace más rápido a un equipo. Lo que ayuda es que alguien defina cómo usarla, qué revisar y dónde poner el límite. A eso me dedico hoy.",
        "En REWE digital formo parte del grupo de arquitectura. Evalúo herramientas de IA, escribo estándares y desarrollé un servidor MCP propio para que los equipos compartan una misma base. También uso lo que recomiendo: coordino agentes que escriben, prueban y documentan, y la decisión final es mía.",
        "Antes de eso lideré personas. Fui líder técnico en un equipo de más de veinte para Gulfstream, gerente técnico en GlobalLogic para Latinoamérica, líder de proyecto en Mercado Libre y cofundador de una consultora.",
      ],
      points: [
        ["Estructura", "estándares y herramientas que sirven a toda la compañía, no a un solo equipo."],
        ["Personas", "planes de carrera, contrataciones y acompañamiento técnico."],
        ["Práctica", "sigo programando, así que propongo cosas que yo mismo usaría."],
      ],
      closing: "Si están pensando en cómo dar ese paso, me encantaría conversar.",
    },
    en: {
      opening: "Hello,",
      body: [
        "An AI tool does not make a team faster on its own. What helps is someone defining how to use it, what to review and where to draw the line. That is what I do today.",
        "At REWE digital I am part of the architecture group. I evaluate AI tools, write standards and developed a custom MCP server so that teams share the same base. I also use what I recommend: I coordinate agents that write, test and document, and the final decision is mine.",
        "Before that, I led people. I was technical leader on a team of over twenty for Gulfstream, technical manager for Latin America at GlobalLogic, project leader at Mercado Libre and co-founder of a consultancy.",
      ],
      points: [
        ["Structure", "standards and tools that serve the whole company, not a single team."],
        ["People", "career plans, hiring and technical guidance."],
        ["Practice", "I still write code, so I suggest things I would use myself."],
      ],
      closing: "If you are thinking about how to take that step, I would love to talk.",
    },
  },
};
