import type { Text } from "./types";

export type JobId =
  | "rewe" | "latch" | "thefork" | "intive" | "coorva"
  | "cardumen" | "mercadolibre" | "globallogic" | "teracode";

/** One job. Dates are MM/YYYY, the format hiring systems read best; no `to` means it is the current one. */
export type Job = {
  id: JobId;
  company: string;
  role: Text;
  from: string;
  to?: string;
  location: Text;
  bullets: Text[];
  tags: string[];
};

const BUENOS_AIRES = { es: "Buenos Aires, Argentina", en: "Buenos Aires, Argentina" };
const REMOTE = { es: "Remoto", en: "Remote" };

/** Newest first: the CVs depend on this order. */
export const EXPERIENCE: Job[] = [
  {
    id: "rewe",
    company: "REWE digital",
    role: { es: "Ingeniero de software sénior", en: "Senior Software Engineer" },
    from: "04/2025",
    location: { es: "Híbrido", en: "Hybrid" },
    bullets: [
      { es: "Equipo de plataforma de un gigante alemán del retail: catálogo de herramientas de IA para el desarrollo móvil, con servidores MCP, skills y blueprints.", en: "Platform team at a German retail giant: a catalog of AI tools for mobile development, with MCP servers, skills and blueprints." },
      { es: "Bibliotecas compartidas por los equipos móviles: sistema de diseño, autenticación, redes, imágenes, Chromium y escaneo, además de otras a medida para los almacenes.", en: "Libraries shared by the mobile teams: design system, authentication, networking, images, Chromium and scanning, plus others custom-made for the warehouses." },
      { es: "Proyectos fullstack que miden métricas internas, como la deuda técnica y la calidad del código en los repositorios móviles.", en: "Fullstack projects that measure internal metrics, such as technical debt and code quality across the mobile repositories." },
      { es: "Participo en el grupo de arquitectura móvil: evaluación de herramientas de IA, estándares y trabajo con agentes.", en: "Part of the mobile architecture group: evaluation of AI tools, standards and agentic workflows." },
    ],
    tags: ["Kotlin", "Jetpack Compose", "KMP", "Compose Multiplatform", "MVI", "TypeScript", "GitLab", "MCP", "AI agents"],
  },
  {
    id: "latch",
    company: "DOOR (Latch)",
    role: { es: "Desarrollador Android sénior (contrato)", en: "Senior Android Engineer (Contract)" },
    from: "11/2023", to: "04/2025",
    location: REMOTE,
    bullets: [
      { es: "Desarrollé con el equipo la nueva app de DOOR desde cero, hasta su primera versión en producción con edificios que ya la usaban, mientras manteníamos la de Latch.", en: "Built the new DOOR app from scratch with the team, up to its first production release with buildings already using it, while maintaining the Latch app." },
      { es: "Construimos sus bibliotecas de base: persistencia, redes, arquitectura, presentación, autenticación y logging.", en: "Built its foundation libraries: persistence, networking, architecture, presentation, authentication and logging." },
      { es: "Pipeline de publicación completo y su monitoreo, con GitHub Actions, CircleCI, Bitrise, Bugsnag y Datadog.", en: "Complete release pipeline and its monitoring, with GitHub Actions, CircleCI, Bitrise, Bugsnag and Datadog." },
      { es: "Producto de IoT para edificios: accesos, intercomunicadores y gestión.", en: "IoT product for buildings: access control, intercoms and management." },
    ],
    tags: ["Kotlin", "Jetpack Compose", "MVI", "Coroutines", "Flow", "Ktor", "IoT", "Datadog"],
  },
  {
    id: "thefork",
    company: "TheFork (TripAdvisor)",
    role: { es: "Desarrollador Android sénior (contrato)", en: "Senior Android Engineer (Contract)" },
    from: "09/2021", to: "02/2024",
    location: REMOTE,
    bullets: [
      { es: "Equipo de growth de una de las mayores plataformas de reservas de restaurantes de Europa: reseñas, puntos, autenticación y bienvenida a usuarios nuevos.", en: "Growth team at one of Europe's largest restaurant booking platforms: reviews, loyalty points, authentication and onboarding." },
      { es: "Revamp completo de la pantalla de inicio, con refactors importantes y adopción de Jetpack Compose desde su versión beta.", en: "Complete revamp of the home screen, with major refactors and adoption of Jetpack Compose since its beta." },
      { es: "Pruebas A/B con Firebase, GraphQL, testing y automatizaciones con GitHub Actions y Jenkins.", en: "A/B testing with Firebase, GraphQL, automated tests and automation with GitHub Actions and Jenkins." },
    ],
    tags: ["Kotlin", "Jetpack Compose", "GraphQL", "RxJava", "Firebase"],
  },
  {
    id: "intive",
    company: "intive",
    role: { es: "Desarrollador Android sénior (contrato)", en: "Senior Android Engineer (Contract)" },
    from: "11/2019", to: "09/2021",
    location: { es: "Argentina (híbrido)", en: "Argentina (hybrid)" },
    bullets: [
      { es: "Nubi, la billetera digital del Grupo Comafi en Argentina, desde antes de su primera versión hasta la salida a producción.", en: "Nubi, the digital wallet of Grupo Comafi in Argentina, from before its first release until it went live." },
      { es: "Registro y autenticación con biometría, transferencias, pago de servicios, tarjetas y pagos con NFC.", en: "Registration and biometric authentication, transfers, bill payments, card management and NFC payments." },
      { es: "Pipelines de publicación e integración de Firebase.", en: "Release pipelines and Firebase integration." },
    ],
    tags: ["Kotlin", "MVVM", "Dagger", "Biometrics", "NFC", "RxJava", "Firebase"],
  },
  {
    id: "coorva",
    company: "Coorva",
    role: { es: "Desarrollador Android sénior (contrato)", en: "Senior Android Engineer (Contract)" },
    from: "09/2018", to: "09/2021",
    location: { es: "Remoto (Europa y América)", en: "Remote (Europe and the Americas)" },
    bullets: [
      { es: "Smithsonian Channel (CBS): streaming en Android TV, Fire TV, teléfonos y tablets, con un reproductor en ExoPlayer que luego usaron los demás productos de CBS.", en: "Smithsonian Channel (CBS): streaming on Android TV, Fire TV, phones and tablets, with an ExoPlayer player later used by the other CBS products." },
      { es: "Cleveland Museum of Art: explorador de la colección con realidad aumentada y reconocimiento visual.", en: "Cleveland Museum of Art: collection explorer with augmented reality and visual recognition." },
      { es: "Inicio, búsqueda, detalle, registro, acceso y suscripciones con compras integradas de Google y Amazon.", en: "Home, search, detail, registration, sign-in and subscriptions with Google and Amazon in-app purchases." },
    ],
    tags: ["Kotlin", "ExoPlayer", "Android TV", "Fire TV", "Vuforia", "MVVM"],
  },
  {
    id: "cardumen",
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
    company: "Mercado Libre",
    role: { es: "Líder de proyecto móvil", en: "Mobile Project Leader" },
    from: "10/2017", to: "09/2018",
    location: BUENOS_AIRES,
    bullets: [
      { es: "Lideré el equipo a cargo del inicio, la página de producto y el carrito, tres módulos críticos del mayor marketplace de Latinoamérica.", en: "Led the team in charge of the home, product page and cart, three critical modules of Latin America's largest marketplace." },
      { es: "Suscripciones a productos, recomendaciones, carrito y revamp del inicio, en coordinación con otros equipos.", en: "Product subscriptions, recommendations, cart improvements and the home revamp, in coordination with other teams." },
      { es: "Publicaciones graduales con release trains y guardias; roadmap, estimaciones y planes de carrera del equipo.", en: "Gradual rollouts with release trains and on-call shifts; roadmap, estimates and career plans for the team." },
    ],
    tags: ["Java", "Android SDK", "Node.js", "CircleCI", "Scrum"],
  },
  {
    id: "globallogic",
    company: "GlobalLogic",
    role: { es: "Líder técnico, líder de práctica y gerente técnico", en: "Technical Leader, Practice Leader and Technical Manager" },
    from: "04/2012", to: "10/2017",
    location: BUENOS_AIRES,
    bullets: [
      { es: "Gulfstream: lideré un equipo de más de 20 personas que rehizo desde cero el sistema de cabina de sus jets privados, desde la asesoría en su fábrica hasta el producto completo.", en: "Gulfstream: led a team of 20+ people that rebuilt the cabin system of its private jets from scratch, from the advisory visit to their factory to the complete product." },
      { es: "Líder de la práctica Android en Latinoamérica: pruebas de concepto, preventa, selección, formación y plan de carrera para toda la región.", en: "Led the Android practice in Latin America: proofs of concept, presales, hiring, training and a career plan for the whole region." },
      { es: "Acronis: acceso seguro a archivos de empresa, con un núcleo en C++ común para Android y iOS.", en: "Acronis: secure access to company files, with a C++ core shared between Android and iOS, connected through JNI on Android." },
    ],
    tags: ["Java", "Android SDK", "C++", "RxJava", "Dagger 2", "Clean Architecture"],
  },
  {
    id: "teracode",
    company: "TeraCode",
    role: { es: "Desarrollador PHP y luego líder técnico Android", en: "PHP Developer, then Android Technical Leader" },
    from: "04/2007", to: "04/2012",
    location: BUENOS_AIRES,
    bullets: [
      { es: "Lideré el equipo de tres que desarrolló la primera versión de SwiftKey para Android: 100.000 descargas en la primera semana de su beta. Microsoft compró la compañía en 2016.", en: "Led the team of three that built the first Android version of SwiftKey: 100,000 downloads in the first week of its beta. Microsoft acquired the company in 2016." },
      { es: "Desarrollé el portal social de Def Jam Rapstar durante tres meses en Nueva York.", en: "Built the Def Jam Rapstar social portal during three months on site in New York." },
      { es: "Nueve proyectos en PHP, Java y Android, entre ellos una de las primeras cien apps para Android.", en: "Nine projects in PHP, Java and Android, including one of the first hundred Android apps ever published." },
    ],
    tags: ["PHP", "Java", "Android SDK", "Symfony", "JNI"],
  },
];
