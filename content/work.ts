import type { Text } from "./types";

export type ScreenId = "rewe" | "latch" | "thefork" | "mercadolibre" | "gulfstream" | "swiftkey";

export type Work = { id: ScreenId; name: string; when: Text; role: Text; what: Text; did: Text[]; tags: string[] };

/** The six products on the home page. Every claim comes from experience.ts, products.ts or documents.ts. */
export const WORK: Work[] = [
  {
    id: "rewe", name: "REWE digital", when: { es: "Desde 2025", en: "Since 2025" },
    role: { es: "Ingeniero de software sénior", en: "Senior Software Engineer" },
    what: { es: "Software para una de las mayores cadenas de supermercados de Alemania.", en: "Software for one of Germany's largest grocery retailers." },
    did: [
      { es: "Desarrollé un servidor MCP propio para que los equipos trabajen con IA sobre una misma base.", en: "Developed a custom MCP server so that teams work with AI on a shared base." },
      { es: "Evalúo herramientas de IA y escribo estándares dentro del grupo de arquitectura.", en: "Evaluate AI tools and write standards as part of the architecture group." },
      { es: "Lideré investigaciones técnicas para integrar hardware y renovar sistemas heredados.", en: "Led technical investigations into hardware integrations and legacy refactoring." },
    ],
    tags: ["Kotlin", "Jetpack Compose", "MCP", "GitLab CI/CD"],
  },
  {
    id: "latch", name: "Latch", when: { es: "2023 a 2025", en: "2023 to 2025" },
    role: { es: "Desarrollador Android sénior", en: "Senior Android Engineer" },
    what: { es: "Accesos, intercomunicadores y gestión de edificios inteligentes.", en: "Access control, intercoms and management for smart buildings." },
    did: [
      { es: "Desarrollé funciones de control de acceso conectadas con dispositivos IoT.", en: "Built access control features connected to IoT devices." },
      { es: "Trabajé en pruebas automatizadas, monitoreo e integración continua.", en: "Worked on automated testing, monitoring and continuous integration." },
    ],
    tags: ["Kotlin", "Jetpack Compose", "Ktor", "Datadog"],
  },
  {
    id: "thefork", name: "TheFork", when: { es: "2021 a 2024", en: "2021 to 2024" },
    role: { es: "Desarrollador Android sénior", en: "Senior Android Engineer" },
    what: { es: "Una de las mayores plataformas de reservas de restaurantes de Europa, parte de TripAdvisor.", en: "One of Europe's largest restaurant booking platforms, part of TripAdvisor." },
    did: [
      { es: "Trabajé en la migración de la interfaz a Jetpack Compose.", en: "Worked on migrating the interface to Jetpack Compose." },
      { es: "Desarrollé pruebas A/B a escala para decidir con datos.", en: "Built A/B tests at scale to decide with data." },
    ],
    tags: ["Kotlin", "Jetpack Compose", "GraphQL", "Firebase"],
  },
  {
    id: "mercadolibre", name: "Mercado Libre", when: { es: "2017 a 2018", en: "2017 to 2018" },
    role: { es: "Líder de proyecto móvil", en: "Mobile Project Leader" },
    what: { es: "El mayor marketplace de Latinoamérica, con millones de usuarios.", en: "Latin America's largest marketplace, with millions of users." },
    did: [
      { es: "Lideré el equipo a cargo de tres módulos críticos: inicio, producto y carrito.", en: "Led the team in charge of three critical modules: home, product page and cart." },
      { es: "Fui responsable del roadmap, las estimaciones, la selección y los planes de carrera.", en: "Owned the roadmap, estimates, hiring and career plans." },
    ],
    tags: ["Java", "Android", "Node.js", "Scrum"],
  },
  {
    id: "gulfstream", name: "Gulfstream", when: { es: "2013 a 2016", en: "2013 to 2016" },
    role: { es: "Líder técnico, con GlobalLogic", en: "Technical Leader, with GlobalLogic" },
    what: { es: "El control de la cabina de un jet privado: luces, entretenimiento, agua y electricidad.", en: "Cabin control for private jets: lights, entertainment, water and power." },
    did: [
      { es: "Fui líder técnico durante tres años en un equipo de más de 20 personas.", en: "Technical leader for three years on a team of over 20 people." },
      { es: "En GlobalLogic también lideré la práctica Android de Latinoamérica y diseñé su plan de carrera.", en: "At GlobalLogic I also led the Android practice in Latin America and designed its career plan." },
    ],
    tags: ["Java", "Android", "RxJava", "Dagger 2"],
  },
  {
    id: "swiftkey", name: "SwiftKey", when: { es: "2010", en: "2010" },
    role: { es: "Líder técnico Android, con TeraCode", en: "Android Technical Leader, with TeraCode" },
    what: { es: "El teclado predictivo para Android que Microsoft compró años después.", en: "The predictive Android keyboard that Microsoft later acquired." },
    did: [{ es: "Lideré el equipo de tres personas que construyó su primera versión estable.", en: "Led the team of three that built its first stable version." }],
    tags: ["Java", "Android", "JNI"],
  },
];

/** What a team gets by hiring him. */
export const HELP: { title: Text; body: Text }[] = [
  {
    title: { es: "Producto de principio a fin", en: "Product, end to end" },
    body: { es: "Arquitectura, desarrollo, pruebas y publicación. Lo hice con SwiftKey, con la billetera digital Nubi y en mi propia consultora.", en: "Architecture, development, testing and release. I did it for SwiftKey, for the Nubi digital wallet and at my own consultancy." },
  },
  {
    title: { es: "Liderazgo técnico", en: "Technical leadership" },
    body: { es: "Dirección técnica, selección, planes de carrera y trato con clientes. Y sigo programando.", en: "Technical direction, hiring, career plans and client relationships. And I still write code." },
  },
  {
    title: { es: "IA con criterio", en: "AI with judgment" },
    body: { es: "Estándares, herramientas y agentes que ayudan a un equipo a avanzar, con una persona que revisa y responde por el resultado.", en: "Standards, tools and agents that help a team move forward, with a person who reviews and answers for the result." },
  },
];
