import type { Text } from "./types";

export type RoomId = "living" | "taller" | "cocina" | "afuera" | "pasillo" | "cuarto";

/** `id` is the anchor in the URL, `section` the name in the statistics. */
export type RoomInfo = { id: RoomId; section: string; name: Text; title: Text; line: Text };

export const ROOMS: RoomInfo[] = [
  {
    id: "living", section: "living",
    name: { es: "Living", en: "Living room" },
    title: { es: "El piano", en: "The piano" },
    line: { es: "Está conmigo desde chico. Tocalo vos, cambia según el estilo.", en: "It's been with me since I was a kid. Have a go, it changes with the style." },
  },
  {
    id: "taller", section: "workshop",
    name: { es: "Taller", en: "Workshop" },
    title: { es: "El taller", en: "The workshop" },
    line: { es: "Cosas que hago por gusto, para aprender y para usarlas en casa. Descolgá una.", en: "Things I build for fun, to learn, and to use at home. Take one down." },
  },
  {
    id: "cocina", section: "kitchen",
    name: { es: "Patio", en: "Patio" },
    title: { es: "La parrilla", en: "The grill" },
    line: { es: "Hice cursos y cocino de todo, pero soy argentino. Dalos vuelta a tiempo.", en: "I took courses and cook a bit of everything, but I'm Argentine. Flip them in time." },
  },
  {
    id: "afuera", section: "outside",
    name: { es: "Afuera", en: "Outside" },
    title: { es: "A moverse", en: "Get moving" },
    line: { es: "Bici ante todo. También pádel, fútbol y muchísima caminata.", en: "Cycling above all. Also padel, football and a whole lot of walking." },
  },
  {
    id: "pasillo", section: "hallway",
    name: { es: "Pasillo", en: "Hallway" },
    title: { es: "Viajes y dibujos", en: "Trips and drawings" },
    line: { es: "Viví en tres países y conocí muchos más. También dibujo un poco. Te dejo una hoja.", en: "I've lived in three countries and seen many more. I draw a little too. Here's a sheet for you." },
  },
  {
    id: "cuarto", section: "nursery",
    name: { es: "Cuarto", en: "Nursery" },
    title: { es: "Aprender a ser padre", en: "Learning to be a dad" },
    line: { es: "Lo más difícil y lo más lindo. Son las tres de la mañana, ayudame.", en: "The hardest thing, and the best one. It's three in the morning, help me out." },
  },
];

/** Music through the years, oldest first. Drawn as frames next to the piano. */
export const MUSIC: { id: "lessons" | "band" | "tour" | "duo"; when: Text; text: Text }[] = [
  {
    id: "lessons", when: { es: "De chico", en: "As a kid" },
    text: { es: "Estudié clásico, jazz y tango.", en: "I studied classical, jazz and tango." },
  },
  {
    id: "band", when: { es: "Adolescente", en: "Teenager" },
    text: { es: "Mis primeras bandas.", en: "My first bands." },
  },
  {
    id: "tour", when: { es: "Después", en: "Later" },
    text: { es: "Grabaciones, shows y giras, ya más en serio.", en: "Recordings, shows and tours, a bit more seriously." },
  },
  {
    id: "duo", when: { es: "Hoy", en: "Today" },
    text: { es: "Un dúo con Debi. Producimos nuestra música con ayuda de la IA.", en: "A duo with Debi. We produce our own music with some help from AI." },
  },
];

/** Places I lived and worked in. */
export const PLACES: { id: string; lon: number; lat: number; name: Text; text: Text }[] = [
  { id: "bue", lon: -58.4, lat: -34.6, name: { es: "Buenos Aires", en: "Buenos Aires" }, text: { es: "Acá empezó todo.", en: "Where it all began." } },
  { id: "nyc", lon: -74, lat: 40.7, name: { es: "Nueva York", en: "New York" }, text: { es: "Tres meses de laburo y rap.", en: "Three months of work and rap." } },
  { id: "agp", lon: -4.4, lat: 36.7, name: { es: "Málaga", en: "Málaga" }, text: { es: "Acá me quedé.", en: "Where I stayed." } },
];
