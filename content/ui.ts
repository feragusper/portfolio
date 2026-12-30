import type { Text } from "./types";

/** Every interface string. Facts live in the other content files. */
export const UI = {
  title: { es: "Fernando Pérez, ingeniero de software sénior", en: "Fernando Pérez, senior software engineer" },
  skip: { es: "Saltar al contenido", en: "Skip to content" },
  lost: { es: "Página no encontrada", en: "Page not found" },
  back: { es: "Volver al inicio", en: "Back to the start" },
  projects: { es: "Proyectos", en: "Projects" },
  experience: { es: "Experiencia", en: "Experience" },
  contact: { es: "Contacto", en: "Contact" },
  sections: { es: "Secciones", en: "Sections" },
  headline: { es: "Ingeniero de software sénior", en: "Senior software engineer" },
  intro: {
    es: "Más de 20 años creando productos digitales y liderando a quienes los construyen, en retail, fintech, viajes, aviación e IoT.",
    en: "Over 20 years building digital products and leading the people who make them, across retail, fintech, travel, aviation and IoT.",
  },
  write: { es: "Contactar", en: "Get in touch" },
  cv: { es: "Descargar CV", en: "Download CV" },
  cvAts: { es: "CV en texto simple", en: "Plain text CV" },
  work: { es: "Seis productos y lo que aporté en cada uno", en: "Six products and what I brought to each" },
  key: { es: "En color, la parte en la que trabajé.", en: "In color, the part I worked on." },
  note: { es: "Interfaces ilustradas para este sitio. No son capturas de los productos.", en: "Interfaces illustrated for this site. They are not product screenshots." },
  did: { es: "Qué aporté", en: "What I brought" },
  help: { es: "Qué puedo aportar a tu equipo", en: "What I can bring to your team" },
  now: { es: "hoy", en: "now" },
  own: { es: "Proyectos propios", en: "Personal projects" },
  tech: { es: "Tecnologías", en: "Technologies" },
  talk: { es: "¿Hablamos sobre tu equipo?", en: "Shall we talk about your team?" },
  place: { es: "Málaga, España. Español nativo e inglés profesional.", en: "Málaga, Spain. Native Spanish and professional English." },
} satisfies Record<string, Text>;
