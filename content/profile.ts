import type { Text } from "./types";

/** Who I am. Shared by the site, the CVs and the cover letters. */
export const ME = {
  name: "Fernando Pérez",
  title: { es: "Ingeniero de software", en: "Software Engineer" },
  email: "fernancho@gmail.com",
  linkedin: "linkedin.com/in/fernandoagustinperez",
  github: "github.com/feragusper",
  site: "feragusper.vercel.app",
};

/** Opening paragraph of the ATS CV: says who, how long, in what, and what for. */
export const PROFILE: Text = {
  es: "Ingeniero de software con más de 20 años de experiencia en productos de retail, fintech, comercio electrónico, aviación, streaming e IoT. Trabajo de principio a fin: arquitectura de software, desarrollo, liderazgo técnico y orquestación de agentes de IA. En REWE digital formo parte del grupo de arquitectura, donde evalúo herramientas de IA y escribo estándares, y desarrollo con mi equipo un catálogo de servidores MCP, skills y blueprints. Fui líder técnico en un equipo de más de 20 personas y cofundé una consultora de software.",
  en: "Software Engineer with 20+ years of experience building products in retail, fintech, e-commerce, aviation, streaming and IoT. I work end to end: software architecture, hands-on development, technical leadership and AI agent orchestration. At REWE digital I am part of the architecture group, where I evaluate AI tools and write standards, and my team and I develop a catalog of MCP servers, skills and blueprints. Former technical leader on a 20+ person team and co-founder of a software consultancy.",
};

export const EDUCATION = {
  degree: { es: "Ingeniería en Sistemas", en: "Computer Systems Engineering" },
  school: "Universidad Argentina de la Empresa (UADE)",
  from: "2002",
  to: "2016",
};

export const LANGUAGES: { name: Text; level: Text }[] = [
  { name: { es: "Español", en: "Spanish" }, level: { es: "nativo", en: "native" } },
  { name: { es: "Inglés", en: "English" }, level: { es: "profesional", en: "professional" } },
];
