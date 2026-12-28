import type { ChapterId } from "./chapters";
import type { Text } from "./types";

/** "In a hurry": the longer you stay, the more you get. Each level adds to the previous one. */
export const PITCH: Text = {
  es: "Soy Fer, ingeniero de software. Llevo más de 20 años convirtiendo ideas en productos que funcionan.",
  en: "I'm Fer, a software engineer. I've been turning ideas into products that work for over 20 years.",
};

export const CALL_ME: { color: string; title: Text; proof: Text }[] = [
  {
    color: "#6fe0c1",
    title: { es: "crear un producto de principio a fin", en: "build a product from start to finish" },
    proof: { es: "Lo hice con SwiftKey, con la billetera Nubi y con mi propia empresa.", en: "I did it with SwiftKey, the Nubi wallet and my own company." },
  },
  {
    color: "#ff8a4c",
    title: { es: "liderar un equipo", en: "lead a team" },
    proof: { es: "Más de veinte personas para los jets Gulfstream. Después, el carrito de Mercado Libre.", en: "Over twenty people for Gulfstream jets. Then, the Mercado Libre cart." },
  },
  {
    color: "#5cc3f0",
    title: { es: "poner la IA a trabajar", en: "put AI to work" },
    proof: { es: "Hoy coordino agentes y armo estándares para toda la compañía en REWE digital.", en: "Today I coordinate agents and set standards for the whole company at REWE digital." },
  },
];

/** One line per stage. */
export const STAGES: Record<ChapterId, Text> = {
  aprendiz: { es: "Nueve proyectos en cinco años y una de las primeras cien apps de Android.", en: "Nine projects in five years and one of the first hundred Android apps." },
  lider: { es: "GlobalLogic, Mercado Libre y Cardumen, mi propia empresa.", en: "GlobalLogic, Mercado Libre and Cardumen, my own company." },
  nomada: { es: "CBS, Nubi, TheFork y Latch, con la laptop en la mochila.", en: "CBS, Nubi, TheFork and Latch, laptop in my backpack." },
  experto: { es: "REWE digital, desde Málaga: cualquier tecnología y muchos robots.", en: "REWE digital, from Málaga: any technology and plenty of robots." },
};
