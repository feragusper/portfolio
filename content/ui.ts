import type { Lang } from "./types";

/** Every interface string. Stories and facts live in the other content files. */
const es = {
  meta: {
    home: { title: "Fernando Pérez: un tipo, muchas vidas", description: "Software engineer con más de 20 años de productos, música, viajes y proyectos propios. Elegí una puerta." },
    work: { title: "Laburo. Fernando Pérez", description: "La historia profesional de Fernando Pérez, contada como un viaje." },
    life: { title: "Vida. Fernando Pérez", description: "Los proyectos que Fernando Pérez hace por gusto, para aprender y para usar." },
  },
  nav: { quick: "Accesos rápidos", write: "Escribime", other: "English" },
  home: {
    title: ["Un tipo,", "muchas vidas"],
    work: "Laburo", life: "Vida",
    avatar: "Fernando, versión ilustrada", ages: "Cambiar mi edad",
  },
  trip: {
    stops: "Paradas del viaje", hint: "Scrolleá para caminar",
    postcard: "Leer la postal", close: "Cerrar", back: "Volver a las puertas",
  },
  toys: {
    travel: "viajar()", flip: "Tirar el tablero", unflip: "Volver a ordenar",
    channel: "Cambiar canal", channels: ["Espacio", "Aviones", "Fauna"],
    coffee: "Un café", paid: "¡Pagado!", pay: "Pagar con la huella",
    pickTime: "Elegí un horario", booked: "Mesa para vos y tu laptop, ",
    open: "Abrir", close: "Cerrar", next: "Próximo capítulo: ",
  },
  life: {
    title: "Vida", intro: "Estoy ordenando la casa. Mientras tanto, pasá al taller.",
    workshop: "El taller", workshopLine: "Cosas que hago por gusto, para aprender y para usarlas en casa.",
    toolbox: "Abrir mi Toolbox", private: "Privado",
    links: { site: "Sitio", live: "Usar", code: "Código", press: "Prensa" },
  },
  notFound: { title: "Me perdí", line: "Esta puerta no existe.", back: "Volver al inicio" },
};

export type Ui = typeof es;

const en: Ui = {
  meta: {
    home: { title: "Fernando Pérez: one guy, many lives", description: "Software engineer with 20+ years of products, music, travel and side projects. Pick a door." },
    work: { title: "Work. Fernando Pérez", description: "Fernando Pérez's career, told as a journey." },
    life: { title: "Life. Fernando Pérez", description: "The projects Fernando Pérez builds for fun, to learn and to use." },
  },
  nav: { quick: "Quick links", write: "Email me", other: "Español" },
  home: {
    title: ["One guy,", "many lives"],
    work: "Work", life: "Life",
    avatar: "Fernando, illustrated", ages: "Change my age",
  },
  trip: {
    stops: "Trip stops", hint: "Scroll to walk",
    postcard: "Read the postcard", close: "Close", back: "Back to the doors",
  },
  toys: {
    travel: "travel()", flip: "Flip the board", unflip: "Tidy up again",
    channel: "Next channel", channels: ["Space", "Aircraft", "Wildlife"],
    coffee: "One coffee", paid: "Paid!", pay: "Pay with fingerprint",
    pickTime: "Pick a time", booked: "Table for you and your laptop, ",
    open: "Open", close: "Close", next: "Next chapter: ",
  },
  life: {
    title: "Life", intro: "Still tidying up the house. Meanwhile, come into the workshop.",
    workshop: "The workshop", workshopLine: "Things I build for fun, to learn, and to use at home.",
    toolbox: "Open my Toolbox", private: "Private",
    links: { site: "Site", live: "Use it", code: "Code", press: "Press" },
  },
  notFound: { title: "I got lost", line: "This door doesn't exist.", back: "Back to the start" },
};

export const UI: Record<Lang, Ui> = { es, en };
