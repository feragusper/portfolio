import type { Text } from "./types";

/** Every interface string. Facts live in the other content files. */
export const UI = {
  title: { es: "Fernando Pérez, ingeniero de software sénior", en: "Fernando Pérez, senior software engineer" },
  skip: { es: "Saltar al contenido", en: "Skip to content" },
  lost: { es: "Página no encontrada", en: "Page not found" },
  back: { es: "Volver al inicio", en: "Back to the start" },
  projects: { es: "Casos", en: "Case studies" },
  experience: { es: "Experiencia", en: "Experience" },
  contact: { es: "Contacto", en: "Contact" },
  sections: { es: "Secciones", en: "Sections" },
  headline: { es: "Ingeniero de software sénior", en: "Senior software engineer" },
  intro: {
    es: "Más de 20 años creando productos digitales y liderando a los equipos que los construyen.",
    en: "Over 20 years building digital products and leading the teams that make them.",
  },
  write: { es: "Contactar", en: "Get in touch" },
  cv: { es: "Descargar CV", en: "Download CV" },
  cvAts: { es: "CV en texto simple", en: "Plain text CV" },
  work: { es: "Casos de estudio", en: "Case studies" },
  more: { es: "Ver más", en: "Read more" },
  note: { es: "Interfaces ilustradas para este sitio. No son capturas de los productos.", en: "Interfaces illustrated for this site. They are not product screenshots." },
  project: { es: "El proyecto", en: "The project" },
  contribution: { es: "Mi aporte", en: "My contribution" },
  links: { es: "Enlaces", en: "Links" },
  next: { es: "Siguiente caso", en: "Next case" },
  strengths: { es: "Fortalezas", en: "Strengths" },
  now: { es: "hoy", en: "now" },
  own: { es: "Proyectos propios", en: "Personal projects" },
  passion: {
    es: "Hago software desde hace más de 20 años y me apasiona tanto como al principio. Fuera del trabajo sigo creando mis propias herramientas, para probar ideas, aprender tecnologías nuevas y resolver problemas de todos los días.",
    en: "I have been making software for over 20 years and I enjoy it as much as when I started. Outside work I keep building my own tools, to try out ideas, learn new technologies and solve everyday problems.",
  },
  toolbox: { es: "Ver mi toolbox", en: "See my toolbox" },
  tech: { es: "Tecnologías", en: "Technologies" },
  talk: { es: "Conversemos", en: "Let's talk" },
  speaks: { es: "Español nativo e inglés profesional.", en: "Native Spanish and professional English." },
} satisfies Record<string, Text>;
