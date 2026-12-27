import type { ProductId } from "./products";
import type { Text } from "./types";

export type StopId = "board" | "tv" | "wallet" | "table" | "door" | "home";

export type Stop = {
  id: StopId;
  label: Text;
  title: Text;
  line: Text;
  /** Dates, stack and store link come from the product. */
  card?: { product: ProductId; role: Text; body: Text };
};

/** Stops of the nomad chapter. */
export const STOPS: Stop[] = [
  {
    id: "board",
    label: { es: "Salida", en: "Start" },
    title: { es: "El nómada", en: "The nomad" },
    line: {
      es: "Lideraba equipos. Extrañaba el código. Así que tiré el tablero y me fui a viajar con la laptop.",
      en: "I was leading teams. I missed the code. So I flipped the board and hit the road with my laptop.",
    },
  },
  {
    id: "tv",
    label: { es: "CBS", en: "CBS" },
    title: { es: "Smithsonian Channel", en: "Smithsonian Channel" },
    line: {
      es: "Streaming para CBS en teléfono, tablet y tele. Cambiá de canal.",
      en: "Streaming for CBS on phones, tablets and TVs. Change the channel.",
    },
    card: {
      product: "smithsonian",
      role: { es: "Senior Android, vía Coorva", en: "Senior Android, via Coorva" },
      body: {
        es: "Una app tipo Netflix para Android TV, Fire TV, teléfonos y tablets. Éramos cuatro. También hice una app con realidad aumentada para el Cleveland Museum of Art.",
        en: "A Netflix-like app for Android TV, Fire TV, phones and tablets. We were four. I also built an augmented reality app for the Cleveland Museum of Art.",
      },
    },
  },
  {
    id: "wallet",
    label: { es: "Nubi", en: "Nubi" },
    title: { es: "Nubi", en: "Nubi" },
    line: {
      es: "Una billetera digital argentina. Pagá con la huella.",
      en: "A digital wallet from Argentina. Pay with your fingerprint.",
    },
    card: {
      product: "nubi",
      role: { es: "Senior Android, vía intive", en: "Senior Android, via intive" },
      body: {
        es: "Biometría, transacciones y notificaciones en tiempo real para una fintech argentina.",
        en: "Biometrics, transactions and real-time notifications for an Argentine fintech.",
      },
    },
  },
  {
    id: "table",
    label: { es: "TheFork", en: "TheFork" },
    title: { es: "TheFork", en: "TheFork" },
    line: {
      es: "Dos años y medio ayudando a Europa a salir a cenar. Reservá tu mesa.",
      en: "Two and a half years helping Europe eat out. Book your table.",
    },
    card: {
      product: "thefork",
      role: { es: "Senior Android, contractor", en: "Senior Android, contractor" },
      body: {
        es: "Pruebas A/B a gran escala, GraphQL y la migración a Compose. Acá empecé a trabajar con IA todos los días.",
        en: "A/B testing at scale, GraphQL and the move to Compose. This is where AI joined my daily work.",
      },
    },
  },
  {
    id: "door",
    label: { es: "Door", en: "Door" },
    title: { es: "Door (Latch)", en: "Door (Latch)" },
    line: {
      es: "Edificios que se abren con el teléfono. Tocá el portero.",
      en: "Buildings that open from your phone. Tap the intercom.",
    },
    card: {
      product: "latch",
      role: { es: "Senior Android, contractor", en: "Senior Android, contractor" },
      body: {
        es: "Cerraduras, porteros y gestión de edificios conectados. Software que se nota cuando no abre.",
        en: "Connected locks, intercoms and building management. Software you notice when it doesn't open.",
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
