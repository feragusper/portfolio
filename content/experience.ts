import type { ChapterId } from "./chapters";
import type { Text } from "./types";

export type JobId =
  | "rewe" | "latch" | "thefork" | "intive" | "coorva"
  | "cardumen" | "mercadolibre" | "globallogic" | "teracode";

/** One job. `summary` is for the site; role, period, location, bullets and tags also feed the CVs. */
export type Job = {
  id: JobId;
  chapter: ChapterId;
  company: string;
  summary: Text;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  tags: string[];
};

/** Newest first: the CV layouts depend on this order. */
export const EXPERIENCE: Job[] = [
  {
    id: "rewe",
    chapter: "padre",
    company: "REWE digital",
    summary: {
      en: "Building Android features for REWE's grocery retail ecosystem. Clean Architecture (MVI), Jetpack Compose, REWE Design System. Part of the architecture group evaluating AI developer tools across all mobile teams: standards, custom MCP server, agentic workflows. Personal stack: Claude, Copilot, Codex, Lovable, Devin.",
      es: "Construyendo features Android para el ecosistema minorista de REWE. MVI, Jetpack Compose, REWE Design System. Parte del grupo de arquitectura que evalúa herramientas de IA para todos los equipos mobile: estándares, servidor MCP propio, flujos agénticos. Stack personal: Claude, Copilot, Codex, Lovable, Devin.",
    },
    role: "Senior Android Engineer",
    period: "Apr 2025 — Present",
    location: "Málaga, Spain · Hybrid",
    bullets: [
      "Building internal tools and customer-facing Android solutions for one of Germany's largest grocery retail platforms.",
      "Clean Architecture (MVI), Jetpack Compose, REWE Design System (RDS) integration.",
      "Led technical investigations and architectural documentation for hardware integrations and legacy refactors.",
      "Close collaboration with UX, Product, and Backend across multiple squads.",
    ],
    tags: ["Kotlin", "Compose", "MVI", "Hilt", "Coroutines", "Flow", "GitLab CI/CD"],
  },
  {
    id: "latch",
    chapter: "nomada",
    company: "Latch",
    summary: {
      en: "Smart building and IoT platform. Intercoms, access control, building management. Used GitHub Copilot and LLMs throughout: code generation, ticket grooming, documentation, PR reviews.",
      es: "Plataforma de acceso inteligente e IoT. Intercomunicadores, control de acceso, gestión de edificios. Usé GitHub Copilot y LLMs en todo: generación de código, grooming de tickets, documentación, revisión de PRs.",
    },
    role: "Senior Android Engineer (Contract)",
    period: "Nov 2023 — Apr 2025",
    location: "Spain · Remote",
    bullets: [
      "Smart building & IoT platform — intercom integrations, access control, residential and commercial building management.",
      "Clean Architecture (MVI/VIPER), Jetpack Compose, Ktor, Coroutines, Flow.",
      "Integrated testing (JUnit, Mockk, Turbine) and monitoring (Bugsnag, Datadog). Streamlined CI/CD with GitHub Actions, CircleCI, Bitrise.",
    ],
    tags: ["Kotlin", "Compose", "Ktor", "MVI", "Coroutines", "Datadog"],
  },
  {
    id: "thefork",
    chapter: "nomada",
    company: "TheFork (TripAdvisor)",
    summary: {
      en: "Two and a half years at TheFork. A/B testing at scale, GraphQL, Compose migration, Firebase. Started using GitHub Copilot and LLMs in the daily workflow: faster delivery, cleaner PRs, better backlog organization.",
      es: "Dos años y medio en TheFork. A/B testing a escala, GraphQL, migración a Compose, Firebase. Empecé a usar GitHub Copilot y LLMs en el trabajo diario: más velocidad de entrega, PRs más claros, mejor organización del backlog.",
    },
    role: "Senior Android Engineer (Contract)",
    period: "Sep 2021 — Feb 2024",
    location: "Spain · Remote",
    bullets: [
      "2.5 years on one of Europe's largest restaurant reservation platforms.",
      "A/B testing at scale with Firebase, Apollo GraphQL, Jetpack Compose migration, MVP & Clean Architecture.",
      "CI/CD via GitHub Workflows and Jenkins. Automated testing with JUnit, Mockito, Spek.",
    ],
    tags: ["Kotlin", "Compose", "Apollo GraphQL", "RxJava", "Firebase"],
  },
  {
    id: "intive",
    chapter: "nomada",
    company: "intive",
    summary: {
      en: "Built Nubi — a digital wallet for Argentine fintech. Biometric auth, transaction handling, real-time notifications, and secure financial UX for the local market.",
      es: "Construí Nubi — una billetera digital para fintech argentina. Autenticación biométrica, manejo de transacciones, notificaciones en tiempo real y UX financiero seguro.",
    },
    role: "Senior Android Engineer (Contract)",
    period: "Nov 2019 — Sep 2021",
    location: "Argentina · Hybrid",
    bullets: [
      "Built Nubi, a digital wallet for Argentine fintech: biometric auth, transactions, real-time notifications.",
      "MVVM + Clean Architecture, RxJava, Retrofit, Biometrics, Firebase (Crashlytics, Analytics, Remote Config).",
    ],
    tags: ["Kotlin", "MVVM", "Biometrics", "RxJava", "Firebase", "Facephi"],
  },
  {
    id: "coorva",
    chapter: "nomada",
    company: "Coorva",
    summary: {
      en: "Two major projects: Netflix-like streaming for Smithsonian Channel (CBS) across Android TV, Amazon Fire TV, phones, and tablets — and an AR collection explorer for the Cleveland Museum of Art.",
      es: "Dos proyectos importantes: streaming tipo Netflix para Smithsonian Channel (CBS) en Android TV, Amazon Fire TV, teléfonos y tablets — y un explorador de colección con AR para el Cleveland Museum of Art.",
    },
    role: "Senior Android Engineer (Contract)",
    period: "Sep 2018 — Sep 2021",
    location: "Digital Nomad (Europe & Americas)",
    bullets: [
      "Smithsonian Channel (CBS): Netflix-like streaming across Android TV, Amazon Fire TV, phones, and tablets (ExoPlayer, Google/Amazon IAP).",
      "Cleveland Museum of Art: AR collection explorer using Vuforia and visual recognition.",
    ],
    tags: ["Kotlin", "ExoPlayer", "Android TV", "Vuforia", "MVVM"],
  },
  {
    id: "cardumen",
    chapter: "lider",
    company: "Cardumen (Co-Founder)",
    summary: {
      en: "I co-founded Cardumen alongside a group of colleagues, betting on building our own software consultancy. We delivered web and Android products for clients across different industries, wearing every hat along the way — technical direction, client relationships, presales, hiring, and budgeting. It was a full-stack experience in the entrepreneurial sense: building a product company from scratch while staying hands-on with code.",
      es: "Co-fundé Cardumen junto a un grupo de colegas, apostando a construir nuestra propia consultora de software. Entregamos productos web y Android para clientes de distintas industrias, ocupándonos de todo — dirección técnica, relaciones con clientes, preventa, contrataciones y presupuesto. Una experiencia integral en el sentido emprendedor: construir una empresa de software desde cero sin dejar de programar.",
    },
    role: "Co-Founder & Technical Lead",
    period: "Apr 2016 — Apr 2019",
    location: "Buenos Aires · Hybrid",
    bullets: [
      "Co-founded a software consultancy delivering web and Android products for multiple clients.",
      "Wore every hat: technical direction, client relationships, presales, hiring, and budgeting.",
    ],
    tags: ["Java", "PHP", "Android SDK", "Laravel", "Symfony"],
  },
  {
    id: "mercadolibre",
    chapter: "lider",
    company: "Mercado Libre",
    summary: {
      en: "Scrum Master leading the team maintaining View Item Page, Shopping Cart, and Home — three of the most critical modules of LatAm's largest marketplace, impacting millions of daily users.",
      es: "Scrum Master liderando el equipo que mantiene Vista de Ítem, Carrito y Home — tres de los módulos más críticos del marketplace más grande de LatAm, impactando millones de usuarios diarios.",
    },
    role: "Mobile Project Leader",
    period: "Oct 2017 — Sep 2018",
    location: "Buenos Aires · On-site",
    bullets: [
      "Scrum Master leading the team maintaining View Item Page, Shopping Cart, and Home — three critical modules of LatAm's largest marketplace.",
      "Agile management, roadmap ownership, developer career plans, CircleCI CI/CD.",
    ],
    tags: ["Java", "Android SDK", "Node.js", "CircleCI", "Agile Leadership"],
  },
  {
    id: "globallogic",
    chapter: "lider",
    company: "GlobalLogic",
    summary: {
      en: "Multiple concurrent roles: Technical Leader on Gulfstream private jet apps (3 years, 20+ person team), Android Practice Leader managing PoCs and presales across LatAm, and Technical Manager for the entire region.",
      es: "Múltiples roles simultáneos: Technical Leader en apps Android para jets privados Gulfstream (3 años, equipo de 20+), Android Practice Leader gestionando PoCs y preventa en LatAm, y Technical Manager para toda la región.",
    },
    role: "Android Technical Leader → Practice Leader → Technical Manager",
    period: "Apr 2012 — Oct 2017",
    location: "Buenos Aires",
    bullets: [
      "Technical Leader on Gulfstream private jet Android apps (3 years, 20+ person team): cabin entertainment, ambiance, and system control.",
      "Android Practice Leader: managed PoCs and presales across LatAm for 4.5 years.",
      "Technical Manager: designed Career Plan / Skills Matrix for the entire LatAm region.",
    ],
    tags: ["Java", "Android SDK", "RxJava", "Dagger 2", "Agile", "Recruiting"],
  },
  {
    id: "teracode",
    chapter: "aprendiz",
    company: "TeraCode",
    summary: {
      en: "Five years, nine projects. Started in PHP and Java, moved into Android early on. SwiftKey's first version was built here with a team of 3. Also did the Def Jam Rapstar portal on-site in NYC, and one of the first 100 apps published on Android.",
      es: "Cinco años, nueve proyectos. Empecé en PHP y Java, entré a Android muy temprano. La primera versión de SwiftKey se construyó aquí con un equipo de 3. También hice el portal de Def Jam Rapstar on-site en Nueva York, y una de las primeras 100 apps de Android.",
    },
    role: "PHP Jr → Android Technical Leader",
    period: "Apr 2007 — Apr 2012",
    location: "Buenos Aires (+ 3 months NYC on-site)",
    bullets: [
      "Led development of SwiftKey first versions (team of 3) — later acquired by Microsoft.",
      "Def Jam Rapstar social portal built on-site in NYC (Rockstar Games / 4mm).",
      "Built one of the first 100 Android apps ever published. 9 projects across PHP, Java, and Android.",
    ],
    tags: ["PHP", "Java", "Android SDK", "Symfony", "JNI"],
  },
];
