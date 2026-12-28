import type { ChapterId } from "./chapters";
import type { Text } from "./types";

export type JobId =
  | "rewe" | "latch" | "thefork" | "intive" | "coorva"
  | "cardumen" | "mercadolibre" | "globallogic" | "teracode";

/** One job. Dates are MM/YYYY, the format hiring systems read best; no `to` means it is the current one. */
export type Job = {
  id: JobId;
  chapter: ChapterId;
  company: string;
  role: Text;
  from: string;
  to?: string;
  location: Text;
  bullets: Text[];
  tags: string[];
};

const BUENOS_AIRES = { es: "Buenos Aires, Argentina", en: "Buenos Aires, Argentina" };
const REMOTE = { es: "España (remoto)", en: "Spain (remote)" };

/** Newest first: the CVs depend on this order. */
export const EXPERIENCE: Job[] = [
  {
    id: "rewe",
    chapter: "experto",
    company: "REWE digital",
    role: { es: "Ingeniero de software sénior", en: "Senior Software Engineer" },
    from: "04/2025",
    location: { es: "Málaga, España (híbrido)", en: "Málaga, Spain (hybrid)" },
    bullets: [
      { es: "Desarrollo herramientas internas y soluciones para clientes de una de las mayores cadenas de supermercados de Alemania.", en: "Build internal tools and customer-facing solutions for one of Germany's largest grocery retailers." },
      { es: "Participo en el grupo de arquitectura que evalúa herramientas de IA para los equipos de desarrollo: estándares, servidor MCP propio y flujos de trabajo con agentes.", en: "Part of the architecture group evaluating AI tools for the development teams: standards, a custom MCP server and agentic workflows." },
      { es: "Lideré investigaciones técnicas y documentación de arquitectura para integraciones de hardware y refactorización de sistemas heredados.", en: "Led technical investigations and architecture documentation for hardware integrations and legacy refactoring." },
      { es: "Trabajo con diseño, producto y backend en varios equipos.", en: "Work with design, product and backend across several squads." },
    ],
    tags: ["Kotlin", "Jetpack Compose", "MVI", "GitLab CI/CD", "MCP", "AI agents"],
  },
  {
    id: "latch",
    chapter: "nomada",
    company: "Latch",
    role: { es: "Desarrollador Android sénior (contrato)", en: "Senior Android Engineer (Contract)" },
    from: "11/2023", to: "04/2025",
    location: REMOTE,
    bullets: [
      { es: "Plataforma de edificios inteligentes e IoT: intercomunicadores, control de acceso y gestión de edificios residenciales y comerciales.", en: "Smart building and IoT platform: intercoms, access control and management of residential and commercial buildings." },
      { es: "Pruebas automatizadas, monitoreo con Bugsnag y Datadog, y CI/CD con GitHub Actions, CircleCI y Bitrise.", en: "Automated testing, monitoring with Bugsnag and Datadog, and CI/CD with GitHub Actions, CircleCI and Bitrise." },
      { es: "Uso diario de GitHub Copilot y modelos de lenguaje para código, documentación y revisiones.", en: "Daily use of GitHub Copilot and language models for code, documentation and reviews." },
    ],
    tags: ["Kotlin", "Jetpack Compose", "Ktor", "MVI", "Coroutines", "Datadog"],
  },
  {
    id: "thefork",
    chapter: "nomada",
    company: "TheFork (TripAdvisor)",
    role: { es: "Desarrollador Android sénior (contrato)", en: "Senior Android Engineer (Contract)" },
    from: "09/2021", to: "02/2024",
    location: REMOTE,
    bullets: [
      { es: "Dos años y medio en una de las mayores plataformas de reservas de restaurantes de Europa.", en: "Two and a half years on one of Europe's largest restaurant booking platforms." },
      { es: "Pruebas A/B a escala con Firebase, GraphQL y migración de la interfaz a Jetpack Compose.", en: "A/B testing at scale with Firebase, GraphQL and migration of the interface to Jetpack Compose." },
      { es: "CI/CD con GitHub Actions y Jenkins, y pruebas automatizadas.", en: "CI/CD with GitHub Actions and Jenkins, and automated testing." },
    ],
    tags: ["Kotlin", "Jetpack Compose", "GraphQL", "RxJava", "Firebase"],
  },
  {
    id: "intive",
    chapter: "nomada",
    company: "intive",
    role: { es: "Desarrollador Android sénior (contrato)", en: "Senior Android Engineer (Contract)" },
    from: "11/2019", to: "09/2021",
    location: { es: "Argentina (híbrido)", en: "Argentina (hybrid)" },
    bullets: [
      { es: "Desarrollé Nubi, una billetera digital argentina: autenticación biométrica, transacciones y notificaciones en tiempo real.", en: "Built Nubi, an Argentine digital wallet: biometric authentication, transactions and real-time notifications." },
    ],
    tags: ["Kotlin", "MVVM", "Biometrics", "RxJava", "Firebase"],
  },
  {
    id: "coorva",
    chapter: "nomada",
    company: "Coorva",
    role: { es: "Desarrollador Android sénior (contrato)", en: "Senior Android Engineer (Contract)" },
    from: "09/2018", to: "09/2021",
    location: { es: "Remoto (Europa y América)", en: "Remote (Europe and the Americas)" },
    bullets: [
      { es: "Smithsonian Channel (CBS): streaming en Android TV, Amazon Fire TV, teléfonos y tablets, con compras integradas.", en: "Smithsonian Channel (CBS): streaming on Android TV, Amazon Fire TV, phones and tablets, with in-app purchases." },
      { es: "Cleveland Museum of Art: explorador de la colección con realidad aumentada y reconocimiento visual.", en: "Cleveland Museum of Art: collection explorer with augmented reality and visual recognition." },
    ],
    tags: ["Kotlin", "ExoPlayer", "Android TV", "Vuforia", "MVVM"],
  },
  {
    id: "cardumen",
    chapter: "lider",
    company: "Cardumen",
    role: { es: "Cofundador y líder técnico", en: "Co-founder and Technical Lead" },
    from: "04/2016", to: "04/2019",
    location: BUENOS_AIRES,
    bullets: [
      { es: "Cofundé una consultora de software con productos web y móviles para varios clientes.", en: "Co-founded a software consultancy delivering web and mobile products for several clients." },
      { es: "Me ocupé de la dirección técnica, la relación con clientes, la preventa, las contrataciones y el presupuesto.", en: "Handled technical direction, client relationships, presales, hiring and budgeting." },
    ],
    tags: ["Java", "PHP", "Android SDK", "Laravel", "Symfony"],
  },
  {
    id: "mercadolibre",
    chapter: "lider",
    company: "Mercado Libre",
    role: { es: "Líder de proyecto móvil", en: "Mobile Project Leader" },
    from: "10/2017", to: "09/2018",
    location: BUENOS_AIRES,
    bullets: [
      { es: "Scrum Master del equipo a cargo de la página de producto, el carrito y el inicio, tres módulos críticos del mayor marketplace de Latinoamérica.", en: "Scrum Master of the team in charge of the product page, cart and home, three critical modules of Latin America's largest marketplace." },
      { es: "Responsable del roadmap, las estimaciones y los planes de carrera del equipo.", en: "Owned the roadmap, estimates and career plans for the team." },
    ],
    tags: ["Java", "Android SDK", "Node.js", "CircleCI", "Scrum"],
  },
  {
    id: "globallogic",
    chapter: "lider",
    company: "GlobalLogic",
    role: { es: "Líder técnico, líder de práctica y gerente técnico", en: "Technical Leader, Practice Leader and Technical Manager" },
    from: "04/2012", to: "10/2017",
    location: BUENOS_AIRES,
    bullets: [
      { es: "Líder técnico durante tres años en un equipo de más de 20 personas: software para controlar la cabina de los jets privados Gulfstream.", en: "Technical leader for three years on a 20+ person team: software to control the cabin of Gulfstream private jets." },
      { es: "Líder de la práctica Android en Latinoamérica: pruebas de concepto, preventa, selección y formación.", en: "Led the Android practice in Latin America: proofs of concept, presales, hiring and training." },
      { es: "Diseñé el plan de carrera y la matriz de habilidades para toda la región.", en: "Designed the career plan and skills matrix for the whole region." },
    ],
    tags: ["Java", "Android SDK", "RxJava", "Dagger 2", "Agile"],
  },
  {
    id: "teracode",
    chapter: "aprendiz",
    company: "TeraCode",
    role: { es: "Desarrollador PHP y luego líder técnico Android", en: "PHP Developer, then Android Technical Leader" },
    from: "04/2007", to: "04/2012",
    location: BUENOS_AIRES,
    bullets: [
      { es: "Lideré un equipo de tres en las primeras versiones de SwiftKey para Android, comprada años después por Microsoft.", en: "Led a team of three on the first Android versions of SwiftKey, later acquired by Microsoft." },
      { es: "Desarrollé el portal social de Def Jam Rapstar durante tres meses en Nueva York.", en: "Built the Def Jam Rapstar social portal during three months on site in New York." },
      { es: "Nueve proyectos en PHP, Java y Android, entre ellos una de las primeras cien aplicaciones publicadas para Android.", en: "Nine projects in PHP, Java and Android, including one of the first hundred Android apps ever published." },
    ],
    tags: ["PHP", "Java", "Android SDK", "Symfony", "JNI"],
  },
];
