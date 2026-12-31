import type { ReactNode } from "react";
import { SOUNDBOX_URL } from "@/content/projects";
import type { Lang, Text } from "@/content/types";

const spokes = [0, 45, 90, 135].map((a) => <path key={a} d="M-21 0H21" transform={`rotate(${a})`} />);
const wheel = (x: number) => (
  <g transform={`translate(${x} 76)`}>
    <circle r="24" /><g className="hobby__spin" strokeWidth="1.2">{spokes}</g><circle r="3.5" className="hobby__hot" />
  </g>
);

const note = (x: number, y: number) => <g key={x} className="hobby__note"><g transform={`translate(${x} ${y})`}><ellipse rx="5.6" ry="4.2" transform="rotate(-20)" className="hobby__ink" /><path d="M5-1V-22Q7-15 13-13" /></g></g>;

const HOBBIES: { name: Text; body: Text; art: ReactNode }[] = [
  {
    name: { es: "Música", en: "Music" },
    body: {
      es: "Es mi gran pasión. Estudié piano durante muchos años y desde muy chico tengo mis propios proyectos musicales, muchos de ellos junto a gente de la industria. En mi Soundbox reuní algunos de mis trabajos.",
      en: "It is my great passion. I studied piano for many years and I have had my own music projects since I was very young, many of them with people from the industry. My Soundbox brings together some of my work.",
    },
    art: <>
      {note(44, 40)}{note(78, 30)}{note(110, 38)}
      <path d="M69 54H87V100H69Z" className="hobby__hot" stroke="none" />
      <rect x="15" y="54" width="126" height="46" rx="5" />
      <path d="M33 54V100M51 54V100M69 54V100M87 54V100M105 54V100M123 54V100" strokeWidth="1.4" />
      {[33, 51, 87, 105, 123].map((x) => <rect key={x} x={x - 5} y="54" width="10" height="27" rx="1.5" className="hobby__ink" />)}
    </>,
  },
  {
    name: { es: "Viajes", en: "Travel" },
    body: { es: "Fui nómada digital durante años. Conocer otros lugares y otras culturas me enseñó a adaptarme y a mirar las cosas de otra manera.", en: "I was a digital nomad for years. Getting to know other places and cultures taught me to adapt and to see things differently." },
    art: <>
      <circle cx="80" cy="66" r="34" className="hobby__hot" />
      <path d="M46 66H114M80 32C62 50 62 82 80 100M80 32C98 50 98 82 80 100M52 48C68 56 92 56 108 48M52 84C68 76 92 76 108 84" strokeWidth="1.4" />
      <g className="hobby__orbit"><path className="hobby__ink" d="M80 6L85 16L97 23V27L85 24L84 32L88 35V37L80 35L72 37V35L76 32L75 24L63 27V23L75 16Z" transform="rotate(90 80 21)" /></g>
    </>,
  },
  {
    name: { es: "Bicicleta", en: "Cycling" },
    body: { es: "Siempre intento mantenerme en actividad, y la bicicleta es mi forma preferida de hacerlo. Me despeja y me ayuda a pensar con claridad.", en: "I always try to stay active, and cycling is my favorite way to do it. It clears my head and helps me think." },
    art: <>
      {wheel(42)}{wheel(118)}
      <path d="M42 76L62 40H104L76 76H42M76 76L58 32M118 76L101 28H112M50 32H67" strokeWidth="3" />
      <circle cx="76" cy="76" r="6" className="hobby__ink" />
    </>,
  },
  {
    name: { es: "Cocina", en: "Cooking" },
    body: { es: "La cocina es el lugar donde me relajo y dejo espacio a la creatividad. También la estudié durante un año, para mejorar mi técnica y seguir aprendiendo.", en: "The kitchen is where I relax and make room for creativity. I also studied cooking for a year, to improve my technique and keep learning." },
    art: <>
      {[62, 80, 98].map((x) => <path key={x} className="hobby__steam" d={`M${x} 36C${x - 7} 29 ${x + 7} 23 ${x} 15`} />)}
      <path d="M44 58H116V86Q116 100 102 100H58Q44 100 44 86Z" className="hobby__hot" />
      <path d="M38 58H122M44 70H32M116 70H128M52 58Q54 46 80 46T108 58M80 46V42" strokeWidth="3" />
    </>,
  },
];

/** What Fernando enjoys outside work. Music comes first and links to the Soundbox. */
export default function Hobbies({ lang }: { lang: Lang }) {
  return (
    <ul className="hobbies">
      {HOBBIES.map((h) => {
        const [before, after] = h.body[lang].split("Soundbox");
        return (
          <li key={h.name.en}>
            <svg viewBox="0 0 160 108" aria-hidden>{h.art}</svg>
            <div>
              <h3>{h.name[lang]}</h3>
              <p>
                {before}
                {after && <><a href={SOUNDBOX_URL} data-umami-event="project-link" data-umami-event-project="Soundbox" target="_blank" rel="noopener">Soundbox</a>{after}</>}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
