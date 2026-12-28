import type { Stop } from "./stop";

export type NomadaStop = "laptop" | "tv" | "wallet" | "table" | "door" | "home";

/** Stops of the nomad chapter. */
export const NOMADA_STOPS: Stop<NomadaStop>[] = [
  {
    id: "laptop",
    label: { es: "Salida", en: "Start" },
    line: {
      es: "Extrañaba el código. Me quedé con la laptop, una mochila y proyectos por el mundo.",
      en: "I missed the code. I kept the laptop, a backpack and projects around the world.",
    },
    card: {
      when: { es: "2018 - 2025", en: "2018 - 2025" },
      role: { es: "Ingeniero independiente", en: "Independent engineer" },
      tags: ["Kotlin", "GraphQL", "Jetpack Compose", "CI/CD"],
      body: {
        es: "Siete años de contratos, casi siempre en remoto, con equipos de Estados Unidos, Argentina y Europa.",
        en: "Seven years of contracts, nearly always remote, with teams in the United States, Argentina and Europe.",
      },
    },
  },
  {
    id: "tv",
    under: { es: "Con Coorva", en: "With Coorva" },
    label: { es: "CBS", en: "CBS" },
    title: { es: "Smithsonian Channel", en: "Smithsonian Channel" },
    line: {
      es: "Streaming para CBS en teléfono, tablet y televisión. Cambia de canal.",
      en: "Streaming for CBS on phones, tablets and TVs. Change the channel.",
    },
    card: {
      source: { product: "smithsonian" },
      role: { es: "Senior Android, vía Coorva", en: "Senior Android, via Coorva" },
      body: {
        es: "Una app tipo Netflix para Android TV, Fire TV, teléfonos y tablets.",
        en: "A Netflix-like app for Android TV, Fire TV, phones and tablets.",
      },
      mine: {
        es: "En un equipo de cuatro, llevé el streaming a cada pantalla. También hice una app con realidad aumentada para el Cleveland Museum of Art.",
        en: "In a team of four, I took streaming to every screen. I also built an augmented reality app for the Cleveland Museum of Art.",
      },
    },
  },
  {
    id: "wallet",
    under: { es: "Con intive", en: "With intive" },
    label: { es: "Nubi", en: "Nubi" },
    title: { es: "Nubi", en: "Nubi" },
    line: {
      es: "Una billetera digital argentina. Paga con la huella.",
      en: "A digital wallet from Argentina. Pay with your fingerprint.",
    },
    card: {
      source: { product: "nubi" },
      role: { es: "Senior Android, vía intive", en: "Senior Android, via intive" },
      body: {
        es: "La billetera digital de una fintech argentina.",
        en: "The digital wallet of an Argentine fintech.",
      },
      mine: {
        es: "Desarrollé el acceso con biometría, las transacciones y las notificaciones en tiempo real.",
        en: "I built biometric sign-in, transactions and real-time notifications.",
      },
    },
  },
  {
    id: "table",
    under: { es: "Contrato en remoto", en: "Remote contract" },
    label: { es: "TheFork", en: "TheFork" },
    title: { es: "TheFork", en: "TheFork" },
    line: {
      es: "Dos años y medio ayudando a Europa a salir a cenar. Reserva tu mesa.",
      en: "Two and a half years helping Europe eat out. Book your table.",
    },
    card: {
      source: { product: "thefork" },
      role: { es: "Senior Android, contractor", en: "Senior Android, contractor" },
      body: {
        es: "Una de las mayores plataformas de reservas de restaurantes de Europa.",
        en: "One of Europe's largest restaurant booking platforms.",
      },
      mine: {
        es: "Pruebas A/B a gran escala, GraphQL y la migración a Compose. Aquí empecé a trabajar con IA todos los días.",
        en: "A/B testing at scale, GraphQL and the move to Compose. This is where AI joined my daily work.",
      },
    },
  },
  {
    id: "door",
    under: { es: "Contrato en remoto", en: "Remote contract" },
    label: { es: "Door", en: "Door" },
    title: { es: "Door (Latch)", en: "Door (Latch)" },
    line: {
      es: "Edificios que se abren con el teléfono. Toca el intercomunicador.",
      en: "Buildings that open from your phone. Tap the intercom.",
    },
    card: {
      source: { product: "latch" },
      role: { es: "Senior Android, contractor", en: "Senior Android, contractor" },
      body: {
        es: "Cerraduras, intercomunicadores y gestión de edificios conectados. Software que se nota cuando no abre.",
        en: "Connected locks, intercoms and building management. Software you notice when it doesn't open.",
      },
      mine: {
        es: "Desarrollé funciones para intercomunicadores y control de acceso, con pruebas automáticas y monitoreo.",
        en: "I built intercom and access control features, with automated tests and monitoring.",
      },
    },
  },
  {
    id: "home",
    label: { es: "Málaga", en: "Málaga" },
    title: { es: "Y un día, Málaga", en: "And one day, Málaga" },
    line: {
      es: "Vacié la mochila. Lo que sigue es el capítulo más grande.",
      en: "I unpacked the bag. What comes next is the biggest chapter.",
    },
  },
];
