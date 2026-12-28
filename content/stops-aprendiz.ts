import type { Stop } from "./stop";

export type AprendizStop = "crt" | "billboard" | "hundred" | "keyboard" | "stage";

export const APRENDIZ_STOPS: Stop<AprendizStop>[] = [
  {
    id: "crt",
    label: { es: "TeraCode", en: "TeraCode" },
    line: {
      es: "Buenos Aires, TeraCode. Rodeado de grandes profesionales y con ganas de aprender.",
      en: "Buenos Aires, TeraCode. Surrounded by great people, watching everything and trying to match them.",
    },
    card: {
      source: { job: "teracode" },
      when: { es: "2007 — 2012", en: "2007 — 2012" },
      role: { es: "De junior PHP a líder técnico Android", en: "From PHP junior to Android tech lead" },
      body: {
        es: "Cinco años y nueve proyectos. Entré haciendo PHP, descubrí Android cuando acababa de nacer y ya no lo solté.",
        en: "Five years and nine projects. I came in writing PHP, met Android when it was brand new and never let go.",
      },
    },
  },
  {
    id: "billboard",
    under: { es: "Con TeraCode", en: "With TeraCode" },
    label: { es: "Jumptap", en: "Jumptap" },
    title: { es: "Jumptap", en: "Jumptap" },
    line: {
      es: "Publicidad móvil antes de los smartphones de hoy. Haz tu oferta por el cartel.",
      en: "Mobile ads before today's smartphones. Bid for the billboard.",
    },
    card: {
      source: { product: "jumptap" },
      role: { es: "Desarrollador Java, vía TeraCode", en: "Java developer, via TeraCode" },
      body: {
        es: "La herramienta interna de una red de publicidad móvil: ofertas, campañas y reportes.",
        en: "The internal tool of a mobile ad network: bids, campaigns and reports.",
      },
      mine: {
        es: "Desarrollé en Java la gestión de ofertas, los reportes y las herramientas de operación.",
        en: "I built bid management, reporting and operations tools in Java.",
      },
    },
  },
  {
    id: "hundred",
    under: { es: "Con TeraCode", en: "With TeraCode" },
    label: { es: "BuzzD", en: "BuzzD" },
    title: { es: "Una de las primeras 100", en: "One of the first 100" },
    line: {
      es: "BuzzD salió cuando en Android casi no había apps. ¿La encuentras?",
      en: "BuzzD came out when Android had almost no apps. Find it.",
    },
    card: {
      source: { product: "buzzd" },
      role: { es: "Desarrollador, vía TeraCode", en: "Developer, via TeraCode" },
      body: {
        es: "Un buscador de eventos para web, SMS y Android. Una de las primeras cien aplicaciones publicadas.",
        en: "An event finder for web, SMS and Android. One of the first hundred apps ever published.",
      },
      mine: {
        es: "Programé en PHP y en Android, con un sistema que todavía no había llegado a la versión 1.0.",
        en: "I wrote the PHP and the Android code, on a system that hadn't reached version 1.0 yet.",
      },
    },
  },
  {
    id: "keyboard",
    under: { es: "Con TeraCode", en: "With TeraCode" },
    label: { es: "SwiftKey", en: "SwiftKey" },
    title: { es: "SwiftKey", en: "SwiftKey" },
    line: {
      es: "El teclado que adivina lo que vas a decir. Deja que cuente mi historia.",
      en: "The keyboard that guesses your next word. Let it tell my story.",
    },
    card: {
      source: { product: "swiftkey" },
      role: { es: "Líder técnico Android, vía TeraCode", en: "Android tech lead, via TeraCode" },
      body: {
        es: "El teclado predictivo para Android. Años después lo compró Microsoft.",
        en: "The predictive keyboard for Android. Years later, Microsoft bought it.",
      },
      mine: {
        es: "Lideré un equipo de tres hasta publicar la primera versión estable.",
        en: "I led a team of three up to the first stable release.",
      },
    },
  },
  {
    id: "stage",
    under: { es: "Con TeraCode", en: "With TeraCode" },
    label: { es: "Def Jam Rapstar", en: "Def Jam Rapstar" },
    title: { es: "Def Jam Rapstar", en: "Def Jam Rapstar" },
    line: {
      es: "Tres meses en Nueva York, creando el portal de un juego de rap. Tu turno.",
      en: "Three months in New York, building the site for a rap game. Your turn.",
    },
    card: {
      source: { product: "defjam" },
      role: { es: "Desarrollador PHP, en Nueva York", en: "PHP developer, on-site in New York" },
      body: {
        es: "La comunidad del juego: subir un video rapeando, compartirlo y competir con otros jugadores.",
        en: "The game's community: upload your rap video, share it and battle other players.",
      },
      mine: {
        es: "Construí el portal en PHP, con tres meses de trabajo en Nueva York junto al cliente.",
        en: "I built the PHP site, including three months in New York next to the client.",
      },
    },
  },
];
