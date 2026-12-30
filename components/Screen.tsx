import type { CSSProperties, ReactNode } from "react";
import type { Lang } from "@/content/types";
import type { ScreenId } from "@/content/work";

/**
 * Illustrated interfaces, one per project. They are drawings, not screenshots.
 * Everything is gray except `.hot`, which marks the part Fernando worked on.
 * The home page opens with three general ones (`HERO`), which play as one story: see "Hero animations" in globals.css.
 * On a case page the `m-` classes show the product at work (see "Case animations" in globals.css); `.m-only` parts exist
 * just for that. Without the animation, each drawing stands as it is.
 */
export type Shape = "phone" | "wide";

/** The opening of the home page: one product as a sketch, as code and finished. */
export type HeroId = "sketch" | "code" | "product";
export const HERO: HeroId[] = ["sketch", "code", "product"];

type DrawingId = ScreenId | HeroId;

export const SHAPES: Record<DrawingId, Shape> = {
  sketch: "phone", code: "wide", product: "phone",
  rewe: "wide", door: "phone", thefork: "phone", mercadolibre: "phone", gulfstream: "wide", swiftkey: "phone",
  comafi: "phone", cbs: "wide", acronis: "phone",
};

type Say = (es: string, en: string) => string;

const Line = ({ x, y, w, h = 9, tone = "g3" }: { x: number; y: number; w: number; h?: number; tone?: string }) =>
  <rect className={tone} x={x} y={y} width={w} height={h} rx={h / 2} />;

function Rewe(t: Say) {
  const left = [120, 270, 420];
  const right: [number, string][] = [[120, "MCP"], [270, "Skills"], [420, "Blueprints"]];
  return (
    <>
      {left.map((y) => <path key={y} className="wire" d={`M176 ${y} C260 ${y} 250 270 318 270`} />)}
      {right.map(([y]) => <path key={y} className="wire" d={`M442 270 C510 270 500 ${y} 560 ${y}`} />)}
      {right.map(([y]) => <path key={y} className="wire m-only m-flow" pathLength={100} d={`M442 270 C510 270 500 ${y} 560 ${y}`} />)}
      {left.map((y) => <path key={y} className="wire m-only m-flow m-flow--out" pathLength={100} d={`M176 ${y} C260 ${y} 250 270 318 270`} />)}
      {left.map((y, i) => (
        <g key={y}>
          <rect className="g0" x="52" y={y - 34} width="124" height="68" rx="16" />
          <text className="ink" x="114" y={y + 6} textAnchor="middle" fontSize="17">{t("Equipo", "Team")} {i + 1}</text>
        </g>
      ))}
      <rect className="hot m-beat" x="318" y="208" width="124" height="124" rx="30" />
      <text className="on-hot" x="380" y="266" textAnchor="middle" fontSize="17">{t("Catálogo", "AI")}</text>
      <text className="on-hot" x="380" y="289" textAnchor="middle" fontSize="17">{t("de IA", "catalog")}</text>
      {right.map(([y, name]) => (
        <g key={y}>
          <rect className="g0" x="560" y={y - 34} width="148" height="68" rx="16" />
          <text className="ink" x="634" y={y + 6} textAnchor="middle" fontSize="17">{name}</text>
        </g>
      ))}
    </>
  );
}

function Door(t: Say) {
  return (
    <>
      <text className="ink big" x="150" y="112" textAnchor="middle" fontSize="23">{t("Entrada principal", "Main entrance")}</text>
      <text className="soft" x="150" y="138" textAnchor="middle" fontSize="15">{t("Edificio y apartamento", "Building and apartment")}</text>
      <circle className="hot m-only m-ripple" cx="150" cy="292" r="104" />
      <circle className="g1" cx="150" cy="292" r="104" />
      <circle className="hot m-press" cx="150" cy="292" r="80" />
      <path className="line-on-hot m-open" d="M128 286 v-16 a22 22 0 0 1 42 -9" />
      <path className="line-on-hot m-only m-closed" d="M128 286 v-16 a22 22 0 0 1 44 0 v16" />
      <rect className="fill-on-hot" x="118" y="284" width="64" height="46" rx="11" />
      <text className="ink big m-open" x="150" y="442" textAnchor="middle" fontSize="20">{t("Puerta abierta", "Door unlocked")}</text>
      <text className="soft m-only m-closed" x="150" y="442" textAnchor="middle" fontSize="20">{t("Acerca tu teléfono", "Hold your phone near")}</text>
      {[486, 544].map((y) => (
        <g key={y}><rect className="g0" x="22" y={y} width="256" height="48" rx="14" /><circle className="g3" cx="48" cy={y + 24} r="11" /><Line x={72} y={y + 19} w={y === 486 ? 118 : 88} /></g>
      ))}
    </>
  );
}

function TheFork(t: Say) {
  const times = ["20:00", "20:30", "21:00", "21:30", "22:00", "22:30"];
  return (
    <>
      <rect className="g1" width="300" height="236" />
      <circle className="g0" cx="150" cy="146" r="66" /><circle className="g1" cx="150" cy="146" r="45" />
      <path className="wire thick" d="M56 98 v26 a9 9 0 0 0 18 0 v-26 M65 98 v96 M238 98 c-12 16 -12 40 0 48 v48" />
      <text className="ink big" x="22" y="280" fontSize="23">{t("Mesa para dos", "Table for two")}</text>
      <text className="soft" x="22" y="305" fontSize="15">{t("Viernes, cena", "Friday, dinner")}</text>
      {times.map((time, i) => <rect key={time} className="g0" x={22 + (i % 3) * 88} y={334 + Math.floor(i / 3) * 58} width="80" height="46" rx="12" />)}
      <rect className="hot m-pick" x="198" y="334" width="80" height="46" rx="12" />
      {times.map((time, i) => {
        const x = 22 + (i % 3) * 88, y = 334 + Math.floor(i / 3) * 58, on = i === 2;
        return <g key={time}><text className={on ? "on-hot" : "ink"} x={x + 40} y={y + 29} textAnchor="middle" fontSize="16">{time}</text></g>;
      })}
      <Line x={22} y={472} w={210} /><Line x={22} y={494} w={150} />
      <g className="m-tap">
        <rect className="hot" x="22" y="540" width="256" height="52" rx="26" />
        <text className="on-hot" x="150" y="572" textAnchor="middle" fontSize="17">{t("Reservar", "Book")}</text>
      </g>
    </>
  );
}

function MercadoLibre(t: Say) {
  const things: ReactNode[] = [
    <path key="a" className="g3" d="M34 24 h22 l14 12 -8 12 -6 -4 v32 h-22 v-32 l-6 4 -8 -12 z" />,
    <g key="b"><rect className="g3" x="30" y="22" width="30" height="50" rx="7" /><rect className="g0" x="34" y="29" width="22" height="33" /></g>,
    <path key="c" className="g3" d="M18 60 c0 -8 8 -6 18 -20 l12 10 c8 6 24 4 24 14 v6 h-54 z" />,
  ];
  return (
    <>
      <text className="ink big" x="22" y="92" fontSize="25">{t("Carrito", "Cart")}</text>
      {things.map((thing, i) => (
        <g key={i} transform={`translate(22 ${116 + i * 112})`}><g className="m-add" style={{ "--i": i } as CSSProperties}>
          <rect className="g0" width="90" height="94" rx="16" />{thing}
          <Line x={108} y={18} w={128 - i * 14} /><Line x={108} y={38} w={78} tone="g2" />
          <rect className="hot" x="108" y="62" width="82" height="30" rx="15" />
          <text className="on-hot" x="149" y="83" textAnchor="middle" fontSize="16">−  {i === 2 ? 2 : 1}  +</text>
        </g></g>
      ))}
      <g className="m-tap">
        <rect className="hot" x="22" y="472" width="256" height="52" rx="14" />
        <text className="on-hot" x="150" y="504" textAnchor="middle" fontSize="17">{t("Continuar compra", "Checkout")}</text>
      </g>
      {[t("Inicio", "Home"), t("Producto", "Product"), t("Carrito", "Cart")].map((name, i) =>
        <g key={name}><rect className="hot" x={16 + i * 92} y="558" width="84" height="34" rx="17" /><text className="on-hot" x={58 + i * 92} y="580" textAnchor="middle" fontSize="15">{name}</text></g>)}
    </>
  );
}

function Gulfstream(t: Say) {
  // Name, level and the level each one moves to on a case page.
  const controls: [string, number, number][] = [[t("Luces", "Lights"), .72, .3], [t("Sonido", "Sound"), .4, .66], [t("Temperatura", "Temperature"), .56, .42], [t("Agua", "Water"), .84, .78]];
  return (
    <>
      <text className="ink big" x="44" y="72" fontSize="26">{t("Cabina", "Cabin")}</text>
      <path className="g0" d="M44 190 C44 128 120 110 190 110 H640 C690 110 716 142 716 190 C716 238 690 270 640 270 H190 C120 270 44 252 44 190 Z" />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} className={i < 4 ? "hot faint m-light" : "g1"} x={178 + i * 82} y="122" width="70" height="136" rx="14" />)}
      {[0, 1, 2, 3, 4, 5].map((i) => [136, 210].map((y) => <rect key={`${i}${y}`} className="seat" x={196 + i * 82} y={y} width="34" height="34" rx="10" />))}
      {controls.map(([name, value, to], i) => {
        const x = 44 + (i % 2) * 348, y = 316 + Math.floor(i / 2) * 98;
        return (
          <g key={name} style={{ "--i": i, "--scale": to / value, "--move": `${324 * (to - value)}px` } as CSSProperties}>
            <text className="ink" x={x} y={y + 18} fontSize="18">{name}</text>
            <rect className="g1" x={x} y={y + 38} width="324" height="12" rx="6" />
            <rect className="hot m-level" x={x} y={y + 38} width={324 * value} height="12" rx="6" />
            <circle className="knob m-knob" cx={x + 324 * value} cy={y + 44} r="15" />
          </g>
        );
      })}
    </>
  );
}

function SwiftKey(t: Say) {
  const rows = ["qwertyuiop", t("asdfghjklñ", "asdfghjkl"), "zxcvbnm"];
  return (
    <>
      <rect className="g0" x="22" y="84" width="176" height="46" rx="18" />
      <text className="ink" x="40" y="113" fontSize="16">{t("¿Dónde nos vemos?", "Where do we meet?")}</text>
      <rect className="g1" x="96" y="146" width="182" height="46" rx="18" /><Line x={116} y={165} w={132} />
      <rect className="g0" x="22" y="292" width="256" height="50" rx="25" />
      <text className="ink" x="42" y="323" fontSize="17">{t("Te espero en el", "See you at the")}</text>
      <text className="ink m-only m-word" x={t("164", "158")} y="323" fontSize="17">{t("aeropuerto", "airport")}</text>
      <g className="m-shift" style={{ "--move": t("92px", "61px") } as CSSProperties}><rect className="ink caret" x={t("164", "158")} y="306" width="2.5" height="22" /></g>
      <rect className="hot" y="362" width="300" height="54" />
      <rect className="fill-on-hot m-only m-choose" x="102" y="368" width="96" height="42" rx="12" />
      {[t("centro", "park"), t("aeropuerto", "airport"), t("hotel", "hotel")].map((word, i) =>
        <text key={word} className="on-hot" x={50 + i * 100} y="395" textAnchor="middle" fontSize={i === 1 ? 18 : 16}>{word}</text>)}
      <rect className="g1" y="416" width="300" height="204" />
      {rows.map((row, r) => [...row].map((key, i) => {
        const x = 150 - row.length * 14.6 + i * 29.2;
        return <g key={key}><rect className="key m-key" style={{ "--i": (i * 7 + r * 3) % 10 } as CSSProperties} x={x + 1.6} y={428 + r * 46} width="26" height="38" rx="6" /><text className="ink" x={x + 14.6} y={453 + r * 46} textAnchor="middle" fontSize="16">{key}</text></g>;
      }))}
      <rect className="key" x="76" y="566" width="148" height="36" rx="6" />
    </>
  );
}

function Comafi(t: Say) {
  return (
    <>
      <g className="m-notice">
      <rect className="hot" x="16" y="56" width="268" height="58" rx="18" />
      <circle className="fill-on-hot" cx="45" cy="85" r="13" /><path className="tick" d="M39 85 l4 5 8 -9" />
      <text className="on-hot" x="70" y="91" fontSize="16">{t("Pago recibido", "Payment received")}</text>
      </g>
      <text className="soft" x="150" y="164" textAnchor="middle" fontSize="15">{t("Saldo disponible", "Available balance")}</text>
      <text className="ink big" x="150" y="204" textAnchor="middle" fontSize="37">$ 24.500</text>
      <circle className="g0" cx="150" cy="320" r="82" /><circle className="hot m-press" cx="150" cy="320" r="62" />
      <path className="print m-draw" pathLength={100} d="M126 336 c-3 -34 6 -48 24 -48 s27 14 24 46 M137 346 c-5 -34 1 -46 13 -46 s18 12 13 48 M150 314 c2 14 1 26 -2 38" />
      <text className="ink big" x="150" y="436" textAnchor="middle" fontSize="18">{t("Paga con tu huella", "Pay with your fingerprint")}</text>
      {[470, 532].map((y, i) => (
        <g key={y}><rect className="g0" x="22" y={y} width="256" height="52" rx="14" /><circle className="g3" cx="50" cy={y + 26} r="13" /><Line x={76} y={y + 21} w={i ? 74 : 98} /><Line x={214} y={y + 21} w={44} tone="shade" /></g>
      ))}
    </>
  );
}

function Cbs(t: Say) {
  return (
    <>
      <rect className="g1" width="760" height="346" />
      <g className="m-pan"><path className="g2" d="M-60 346 L0 346 L150 176 L256 278 L420 112 L640 346 Z" /></g><path className="g3" d="M300 346 L520 196 L760 330 V346 Z" /><circle className="g0 m-sun" cx="622" cy="94" r="38" />
      <g className="m-button"><circle className="hot" cx="380" cy="168" r="56" /><path className="fill-on-hot" d="M364 140 L406 168 L364 196 Z" /></g>
      <rect className="g0" x="44" y="308" width="672" height="10" rx="5" /><rect className="hot m-play" x="44" y="308" width="286" height="10" rx="5" /><circle className="knob m-playhead" cx="330" cy="313" r="12" />
      <text className="ink big" x="44" y="396" fontSize="24">{t("Seguir viendo", "Continue watching")}</text>
      {[0, 1, 2, 3].map((i) => <rect key={i} className={i === 0 ? "hot" : "g1"} x={38 + i * 172} y="414" width="168" height="98" rx="16" />)}
      {[0, 1, 2, 3].map((i) => <rect key={i} className={i === 0 ? "seat" : "g0"} x={44 + i * 172} y="420" width="156" height="86" rx="11" />)}
      {[0, 1, 2, 3].map((i) => <path key={i} className="g3" d={`M${60 + i * 172} 494 l40 -42 24 24 18 -16 34 34 z`} />)}
    </>
  );
}

function Acronis(t: Say) {
  const files = [t("Contratos", "Contracts"), t("Presupuesto", "Budget"), t("Informes", "Reports"), t("Proyectos", "Projects")];
  return (
    <>
      <text className="ink big" x="22" y="92" fontSize="25">{t("Archivos", "Files")}</text>
      {files.map((name, i) => {
        const y = 116 + i * 74;
        return (
          <g key={name}>
            <rect className="g0" x="22" y={y} width="256" height="62" rx="16" />
            <path className="g3" d={`M40 ${y + 22} a4 4 0 0 1 4 -4 h9 l5 5 h13 a4 4 0 0 1 4 4 v15 a4 4 0 0 1 -4 4 h-27 a4 4 0 0 1 -4 -4 z`} />
            <text className="ink" x="90" y={y + 37} fontSize="17">{name}</text>
            <g className="m-check" style={{ "--i": i } as CSSProperties}><circle className="hot" cx="252" cy={y + 31} r="12" /><path className="tick tick--ink" d={`M246 ${y + 31} l4 5 8 -9`} /></g>
          </g>
        );
      })}
      <rect className="hot" x="22" y="430" width="256" height="156" rx="22" />
      <path className="line-on-hot m-lock" d="M136 482 v-10 a14 14 0 0 1 28 0 v10" /><rect className="fill-on-hot" x="126" y="480" width="48" height="36" rx="9" />
      <text className="on-hot big" x="150" y="554" textAnchor="middle" fontSize="18">{t("Acceso seguro", "Secure access")}</text>
    </>
  );
}

const HILLS = "l46 -52 28 30 24 -20 38 42 z";

/** The code screen overlaps the inner edge of both phones, so their content keeps to the outer side. */
function Sketch(t: Say) {
  const draw = (i: number) => ({ className: "sketch h-draw", pathLength: 100, style: { "--i": i } as CSSProperties });
  return (
    <>
      <text className="ink big" x="22" y="92" fontSize="25">{t("Idea", "Idea")}</text>
      <rect {...draw(0)} x="22" y="116" width="212" height="128" rx="18" />
      <path {...draw(1)} d={`M60 222 ${HILLS}`} />
      <circle {...draw(1)} cx="194" cy="150" r="12" />
      {[264, 312].map((y, i) => <g key={y}><circle {...draw(2 + i)} cx="38" cy={y + 18} r="14" /><path {...draw(2 + i)} d={`M66 ${y + 11} h${i ? 104 : 136} M66 ${y + 27} h${i ? 62 : 84}`} /></g>)}
      <rect className="hot h-fill" x="22" y="366" width="212" height="52" rx="26" />
      <rect {...draw(4)} x="22" y="366" width="212" height="52" rx="26" />
      <path {...draw(4)} d="M92 392 h72" />
    </>
  );
}

function Code(t: Say) {
  const hello = t("Hola, mundo", "Hello, world");
  const lines: [string, string, string][] = [["", "Product", " {"], ["  ", "Image", "(idea)"], ["  ", "Title", `("${hello}")`], ["  ", "List", "(steps)"], ["  ", "Button", `("${t("Empezar", "Start")}")`], ["", "", "}"]];
  return (
    <>
      <rect className="g0" width="760" height="58" />
      {[34, 58, 82].map((x) => <circle key={x} className="g2" cx={x} cy="29" r="7" />)}
      {lines.map(([space, name, rest], i) => {
        const y = 122 + i * 48;
        return (
          <g key={i} className="code">
            <rect className={`hot m-only h-now h-now--${i}`} x="20" y={y - 27} width="376" height="40" rx="10" />
            <text className="soft" x="36" y={y} fontSize="17">{i + 1}</text>
            <text className={`h-type h-type--${i}`} x="66" y={y} fontSize="20"><tspan className="ink big">{space}{name}</tspan><tspan className="soft">{rest}</tspan></text>
          </g>
        );
      })}
      <rect className="g0" x="416" y="58" width="344" height="482" />
      <rect className="seat" x="452" y="90" width="272" height="376" rx="28" />
      <g className="h-pop h-pop--1"><rect className="g1" x="472" y="110" width="232" height="132" rx="16" /><path className="g3" d={`M520 226 ${HILLS}`} /><circle className="seat" cx="664" cy="142" r="13" /></g>
      <text className="ink big h-pop h-pop--2" x="472" y="280" fontSize="23">{hello}</text>
      <g className="h-pop h-pop--3">{[300, 344].map((y, i) => <g key={y}><circle className="g2" cx="486" cy={y + 16} r="13" /><Line x={512} y={y + 5} w={i ? 116 : 152} /><Line x={512} y={y + 21} w={i ? 70 : 92} tone="g1" /></g>)}</g>
      <g className="h-pop h-pop--4"><rect className="hot" x="472" y="394" width="232" height="50" rx="25" /><text className="on-hot" x="588" y="425" textAnchor="middle" fontSize="17">{t("Empezar", "Start")}</text></g>
    </>
  );
}

function Product(t: Say) {
  return (
    <>
      <rect className="g1" x="66" y="64" width="212" height="128" rx="18" />
      <rect className="hot h-live" x="66" y="64" width="212" height="128" rx="18" />
      <path className="seat" d={`M104 176 ${HILLS}`} /><circle className="seat h-sun" cx="238" cy="98" r="12" />
      <text className="ink big" x="66" y="230" fontSize="24">{t("Hola, mundo", "Hello, world")}</text>
      {[252, 304].map((y, i) => (
        <g key={y}>
          <circle className="g1" cx="80" cy={y + 18} r="14" />
          <g className={`h-done h-done--${i}`}><circle className="hot" cx="80" cy={y + 18} r="14" /><path className="tick tick--ink" d={`M73 ${y + 18} l5 5 9 -10`} /></g>
          <Line x={108} y={y + 6} w={i ? 104 : 136} /><Line x={108} y={y + 23} w={i ? 62 : 84} tone="g1" />
        </g>
      ))}
      <g className="h-tap">
        <rect className="g1" x="66" y="366" width="212" height="52" rx="26" />
        <rect className="hot h-live" x="66" y="366" width="212" height="52" rx="26" />
        <text className="on-hot" x="172" y="398" textAnchor="middle" fontSize="17">{t("Empezar", "Start")}</text>
      </g>
      {[0, 1, 2].map((i) => <circle key={i} className="g1" cx={112 + i * 60} cy="576" r="13" />)}
    </>
  );
}

const DRAW: Record<DrawingId, (t: Say) => ReactNode> = {
  sketch: Sketch, code: Code, product: Product,
  rewe: Rewe, door: Door, thefork: TheFork, mercadolibre: MercadoLibre, gulfstream: Gulfstream, swiftkey: SwiftKey,
  comafi: Comafi, cbs: Cbs, acronis: Acronis,
};

export default function Screen({ id, lang, on = true }: { id: DrawingId; lang: Lang; on?: boolean }) {
  return (
    <svg className="screen" data-on={on} viewBox={SHAPES[id] === "phone" ? "0 0 300 620" : "0 0 760 540"} preserveAspectRatio="xMidYMid slice" aria-hidden>
      {DRAW[id]((es, en) => (lang === "es" ? es : en))}
    </svg>
  );
}
