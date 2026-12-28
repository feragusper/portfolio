import type { Stop } from "./stop";

export type ExpertoStop = "orchestra" | "market" | "robots" | "tower";

const REWE = { es: "En REWE digital", en: "At REWE digital" };

export const EXPERTO_STOPS: Stop<ExpertoStop>[] = [
  {
    id: "orchestra",
    label: { es: "REWE digital", en: "REWE digital" },
    line: {
      es: "Más de 20 años después, la tecnología es lo de menos. Lo importante es que todo suene junto.",
      en: "Twenty-plus years in, the technology matters less. What matters is that it all plays together.",
    },
    card: {
      source: { job: "rewe" },
      when: { es: "Desde abril de 2025", en: "Since April 2025" },
      role: { es: "Ingeniero de software sénior, desde Málaga", en: "Senior Software Engineer, from Málaga" },
      body: {
        es: "Uso la tecnología que pida cada problema, coordino agentes de IA y armo la estructura para que toda la compañía pueda hacer lo mismo.",
        en: "I use whatever technology each problem needs, coordinate AI agents, and build the structure for the whole company to do the same.",
      },
    },
  },
  {
    id: "market",
    under: REWE,
    label: { es: "Producto", en: "Product" },
    title: { es: "Software para supermercados", en: "Software for supermarkets" },
    line: {
      es: "Un gigante alemán, miles de productos y mucho que ordenar. ¿Empezamos por la estantería?",
      en: "A German giant, thousands of products and plenty to tidy. Shall we start with the shelf?",
    },
    card: {
      source: { job: "rewe" },
      when: { es: "Desde abril de 2025", en: "Since April 2025" },
      role: { es: "Ingeniero de software sénior", en: "Senior Software Engineer" },
      body: {
        es: "Herramientas internas y soluciones para clientes de una de las mayores cadenas de supermercados de Alemania.",
        en: "Internal tools and customer-facing products for one of Germany's largest grocery chains.",
      },
      mine: {
        es: "Desarrollo codo a codo con diseño, producto y backend, e investigo cómo integrar hardware y renovar sistemas antiguos.",
        en: "I build side by side with design, product and backend, and work out how to integrate hardware and renew legacy systems.",
      },
    },
  },
  {
    id: "robots",
    under: REWE,
    label: { es: "Agentes", en: "Agents" },
    title: { es: "Los robots trabajan, yo decido", en: "Robots work, I decide" },
    line: {
      es: "Reparto las tareas entre agentes de IA. La última palabra sigue siendo mía.",
      en: "I split the work between AI agents. The last word is still mine.",
    },
    card: {
      when: { es: "Todos los días", en: "Every day" },
      role: { es: "Orquestación de agentes de IA", en: "AI agent orchestration" },
      tags: ["Claude", "GitHub Copilot", "Codex", "MCP"],
      body: {
        es: "Unos agentes escriben, otros prueban y otros documentan.",
        en: "Some agents write, some test, some document.",
      },
      mine: {
        es: "Pongo el objetivo, reviso el resultado y respondo por él.",
        en: "I set the goal, review the result and answer for it.",
      },
    },
  },
  {
    id: "tower",
    under: REWE,
    label: { es: "Estructura", en: "Structure" },
    title: { es: "Una base para toda la compañía", en: "A base for the whole company" },
    line: {
      es: "Estándares, herramientas y un servidor MCP propio, para que cada equipo no empiece de cero.",
      en: "Standards, tools and my own MCP server, so no team has to start from scratch.",
    },
    card: {
      when: { es: "Hoy", en: "Now" },
      role: { es: "Grupo de arquitectura", en: "Architecture group" },
      tags: ["MCP", "AI agents", "Software architecture", "Standards"],
      body: {
        es: "Piezas compartidas. Si algo le sirve a un equipo, tiene que servirles a todos.",
        en: "Shared pieces. If something helps one team, it should help them all.",
      },
      mine: {
        es: "Evalúo herramientas de IA, escribo estándares y construí un servidor MCP propio.",
        en: "I evaluate AI tools, write standards and built a custom MCP server.",
      },
    },
  },
];
