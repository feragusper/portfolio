import type { Stop } from "./stop";

export type LiderStop = "team" | "vault" | "cabin" | "shoal" | "cart";

export const LIDER_STOPS: Stop<LiderStop>[] = [
  {
    id: "team",
    label: { es: "GlobalLogic", en: "GlobalLogic" },
    line: {
      es: "Empecé con proyectos pequeños en GlobalLogic y terminé al frente de un área entera.",
      en: "I started with small projects at GlobalLogic and ended up leading a whole area.",
    },
    card: {
      source: { job: "globallogic" },
      when: { es: "2012 — 2017", en: "2012 — 2017" },
      role: { es: "Líder técnico, líder de práctica y gerente técnico", en: "Tech lead, practice lead and technical manager" },
      body: {
        es: "Lideré la práctica Android de Latinoamérica: pruebas de concepto, preventa, selección y el plan de carrera de todo el equipo de desarrollo.",
        en: "I led the Android practice for Latin America: proofs of concept, presales, hiring and the career plan for every dev.",
      },
    },
  },
  {
    id: "vault",
    under: { es: "Con GlobalLogic", en: "With GlobalLogic" },
    label: { es: "Acronis", en: "Acronis" },
    title: { es: "Acronis", en: "Acronis" },
    line: {
      es: "Los archivos de la empresa en el teléfono, bajo llave. Prueba a sincronizarlos.",
      en: "Company files on your phone, under lock and key. Sync them.",
    },
    card: {
      source: { product: "acronis" },
      role: { es: "Android, vía GlobalLogic", en: "Android, via GlobalLogic" },
      body: {
        es: "Conectábamos el teléfono con los servidores de archivos y SharePoint, con una parte en C++ nativo.",
        en: "We connected phones to file servers and SharePoint, with part of it in native C++.",
      },
    },
  },
  {
    id: "cabin",
    under: { es: "Con GlobalLogic", en: "With GlobalLogic" },
    label: { es: "Gulfstream", en: "Gulfstream" },
    title: { es: "Gulfstream", en: "Gulfstream" },
    line: {
      es: "Una app para manejar la cabina de un jet privado. Ponte cómodo.",
      en: "An app to run the cabin of a private jet. Make yourself comfortable.",
    },
    card: {
      source: { product: "gulfstream" },
      role: { es: "Líder técnico, vía GlobalLogic", en: "Tech lead, via GlobalLogic" },
      body: {
        es: "Tres años y un equipo de más de veinte personas. Luces, entretenimiento, agua y electricidad, todo desde Android.",
        en: "Three years and a team of over twenty. Lights, entertainment, water and power, all from Android.",
      },
    },
  },
  {
    id: "shoal",
    under: { es: "Mi propia empresa", en: "My own company" },
    label: { es: "Cardumen", en: "Cardumen" },
    title: { es: "Cardumen", en: "Cardumen" },
    line: {
      es: "Mi propia consultora, con colegas. Por separado somos pequeños; juntos, no tanto.",
      en: "My own consultancy, with colleagues. Cardumen means shoal: small alone, big together.",
    },
    card: {
      source: { product: "cardumen" },
      role: { es: "Cofundador", en: "Co-founder" },
      body: {
        es: "Hicimos productos web y Android para varios clientes. Me ocupé de todo: técnica, clientes, preventa, contrataciones y finanzas.",
        en: "We built web and Android products for several clients. I did it all: tech, clients, presales, hiring and watching the money.",
      },
    },
  },
  {
    id: "cart",
    under: { es: "En Mercado Libre", en: "At Mercado Libre" },
    label: { es: "Mercado Libre", en: "Mercado Libre" },
    title: { es: "Mercado Libre", en: "Mercado Libre" },
    line: {
      es: "Inicio, producto y carrito de la tienda en línea más grande de la región. Llénalo.",
      en: "Home, product page and cart of the region's biggest marketplace. Fill it up.",
    },
    card: {
      source: { product: "mercadolibre" },
      role: { es: "Líder de proyecto móvil", en: "Mobile project leader" },
      body: {
        es: "Lideré el equipo mobile de tres módulos que usan millones de personas: hoja de ruta, estimaciones y planes de carrera.",
        en: "I led the mobile team behind three modules used by millions: roadmap, estimates and career plans.",
      },
    },
  },
];
