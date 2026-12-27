import type { JobId } from "./experience";
import type { Text } from "./types";

/** Leadership steps, oldest first. Source copy for the lead chapter. */
export const LEADERSHIP: { title: string; since: string; job: JobId; text: Text }[] = [
  {
    title: "Technical Leader",
    since: "2010",
    job: "teracode",
    text: {
      en: "Architecture decisions, code reviews, client focal point, mentoring junior devs, on-site grooming sessions.",
      es: "Decisiones de arquitectura, revisiones de código, punto de contacto con el cliente, mentoría de desarrolladores junior, sesiones de grooming on-site.",
    },
  },
  {
    title: "Practice Leader",
    since: "2012",
    job: "globallogic",
    text: {
      en: "Managed Android practice at GlobalLogic LatAm. PoC direction across industries, presales proposals, recruitment, and L&D programs.",
      es: "Gestión de la práctica Android en GlobalLogic LatAm. Dirección de PoCs en distintas industrias, propuestas de preventa, reclutamiento y programas de formación.",
    },
  },
  {
    title: "Technical Manager",
    since: "2016",
    job: "globallogic",
    text: {
      en: "Multi-project oversight across the entire LatAm region. Designed Career Plan and Skills Matrix for all Android devs. Technical focal point for multiple clients simultaneously.",
      es: "Supervisión multi-proyecto en toda la región LatAm. Diseñé el Plan de Carrera y Matriz de Skills para todos los desarrolladores Android. Punto de contacto técnico para múltiples clientes simultáneamente.",
    },
  },
  {
    title: "Project Leader / Scrum Master",
    since: "2017",
    job: "mercadolibre",
    text: {
      en: "Led Mercado Libre mobile team as Scrum Master. Owned roadmap, effort estimations, and developer career plans for View Item, Cart and Home modules.",
      es: "Lideré el equipo móvil de Mercado Libre como Scrum Master. Propietario del roadmap, estimaciones de esfuerzo y planes de carrera para los módulos de Vista de Ítem, Carrito y Home.",
    },
  },
];
