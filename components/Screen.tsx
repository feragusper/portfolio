import type { ReactNode } from "react";
import type { Lang } from "@/content/types";
import type { ScreenId } from "@/content/work";

/**
 * Illustrated interfaces, one per project. They are drawings, not screenshots.
 * Everything is gray except `.hot`, which marks the part Fernando worked on.
 */
export type Shape = "phone" | "wide";

export const SHAPES: Record<ScreenId, Shape> = {
  rewe: "wide", latch: "phone", thefork: "phone", mercadolibre: "phone", gulfstream: "wide", swiftkey: "phone",
};

type Say = (es: string, en: string) => string;

const Line = ({ x, y, w, h = 9, tone = "g3" }: { x: number; y: number; w: number; h?: number; tone?: string }) =>
  <rect className={tone} x={x} y={y} width={w} height={h} rx={h / 2} />;

function Rewe(t: Say) {
  const left = [120, 270, 420];
  const right: [number, string][] = [[120, t("Estándares", "Standards")], [270, t("Herramientas", "Tools")], [420, t("Agentes", "Agents")]];
  return (
    <>
      {left.map((y) => <path key={y} className="wire" d={`M176 ${y} C260 ${y} 250 270 318 270`} />)}
      {right.map(([y]) => <path key={y} className="wire" d={`M442 270 C510 270 500 ${y} 560 ${y}`} />)}
      {left.map((y, i) => (
        <g key={y}>
          <rect className="g0" x="52" y={y - 34} width="124" height="68" rx="16" />
          <text className="ink" x="114" y={y + 6} textAnchor="middle" fontSize="17">{t("Equipo", "Team")} {i + 1}</text>
        </g>
      ))}
      <rect className="hot" x="318" y="208" width="124" height="124" rx="30" />
      <text className="on-hot" x="380" y="266" textAnchor="middle" fontSize="17">{t("Servidor", "MCP")}</text>
      <text className="on-hot" x="380" y="289" textAnchor="middle" fontSize="17">{t("MCP", "server")}</text>
      {right.map(([y, name]) => (
        <g key={y}>
          <rect className="g0" x="560" y={y - 34} width="148" height="68" rx="16" />
          <text className="ink" x="634" y={y + 6} textAnchor="middle" fontSize="17">{name}</text>
        </g>
      ))}
    </>
  );
}

function Latch(t: Say) {
  return (
    <>
      <text className="ink big" x="150" y="112" textAnchor="middle" fontSize="23">{t("Entrada principal", "Main entrance")}</text>
      <text className="soft" x="150" y="138" textAnchor="middle" fontSize="15">{t("Edificio y apartamento", "Building and apartment")}</text>
      <circle className="g1" cx="150" cy="292" r="104" />
      <circle className="hot" cx="150" cy="292" r="80" />
      <path className="line-on-hot" d="M128 286 v-16 a22 22 0 0 1 42 -9" />
      <rect className="fill-on-hot" x="118" y="284" width="64" height="46" rx="11" />
      <text className="ink big" x="150" y="442" textAnchor="middle" fontSize="20">{t("Puerta abierta", "Door unlocked")}</text>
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
      {times.map((time, i) => {
        const x = 22 + (i % 3) * 88, y = 334 + Math.floor(i / 3) * 58, on = i === 2;
        return <g key={time}><rect className={on ? "hot" : "g0"} x={x} y={y} width="80" height="46" rx="12" /><text className={on ? "on-hot" : "ink"} x={x + 40} y={y + 29} textAnchor="middle" fontSize="16">{time}</text></g>;
      })}
      <Line x={22} y={472} w={210} /><Line x={22} y={494} w={150} />
      <rect className="hot" x="22" y="540" width="256" height="52" rx="26" />
      <text className="on-hot" x="150" y="572" textAnchor="middle" fontSize="17">{t("Reservar", "Book")}</text>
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
        <g key={i} transform={`translate(22 ${116 + i * 112})`}>
          <rect className="g0" width="90" height="94" rx="16" />{thing}
          <Line x={108} y={18} w={128 - i * 14} /><Line x={108} y={38} w={78} tone="g2" />
          <rect className="hot" x="108" y="62" width="82" height="30" rx="15" />
          <text className="on-hot" x="149" y="83" textAnchor="middle" fontSize="16">−  {i === 2 ? 2 : 1}  +</text>
        </g>
      ))}
      <rect className="hot" x="22" y="472" width="256" height="52" rx="14" />
      <text className="on-hot" x="150" y="504" textAnchor="middle" fontSize="17">{t("Continuar compra", "Checkout")}</text>
      {[t("Inicio", "Home"), t("Producto", "Product"), t("Carrito", "Cart")].map((name, i) =>
        <g key={name}><rect className="hot" x={16 + i * 92} y="558" width="84" height="34" rx="17" /><text className="on-hot" x={58 + i * 92} y="580" textAnchor="middle" fontSize="15">{name}</text></g>)}
    </>
  );
}

function Gulfstream(t: Say) {
  const controls: [string, number][] = [[t("Luces", "Lights"), .72], [t("Sonido", "Sound"), .4], [t("Temperatura", "Temperature"), .56], [t("Agua", "Water"), .84]];
  return (
    <>
      <text className="ink big" x="44" y="72" fontSize="26">{t("Cabina", "Cabin")}</text>
      <path className="g0" d="M44 190 C44 128 120 110 190 110 H640 C690 110 716 142 716 190 C716 238 690 270 640 270 H190 C120 270 44 252 44 190 Z" />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} className={i < 4 ? "hot faint" : "g1"} x={178 + i * 82} y="122" width="70" height="136" rx="14" />)}
      {[0, 1, 2, 3, 4, 5].map((i) => [136, 210].map((y) => <rect key={`${i}${y}`} className="seat" x={196 + i * 82} y={y} width="34" height="34" rx="10" />))}
      {controls.map(([name, value], i) => {
        const x = 44 + (i % 2) * 348, y = 316 + Math.floor(i / 2) * 98;
        return (
          <g key={name}>
            <text className="ink" x={x} y={y + 18} fontSize="18">{name}</text>
            <rect className="g1" x={x} y={y + 38} width="324" height="12" rx="6" />
            <rect className="hot" x={x} y={y + 38} width={324 * value} height="12" rx="6" />
            <circle className="knob" cx={x + 324 * value} cy={y + 44} r="15" />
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
      <rect className="ink caret" x={t("164", "158")} y="306" width="2.5" height="22" />
      <rect className="hot" y="362" width="300" height="54" />
      {[t("centro", "park"), t("aeropuerto", "airport"), t("hotel", "hotel")].map((word, i) =>
        <text key={word} className="on-hot" x={50 + i * 100} y="395" textAnchor="middle" fontSize={i === 1 ? 18 : 16}>{word}</text>)}
      <rect className="g1" y="416" width="300" height="204" />
      {rows.map((row, r) => [...row].map((key, i) => {
        const x = 150 - row.length * 14.6 + i * 29.2;
        return <g key={key}><rect className="key" x={x + 1.6} y={428 + r * 46} width="26" height="38" rx="6" /><text className="ink" x={x + 14.6} y={453 + r * 46} textAnchor="middle" fontSize="16">{key}</text></g>;
      }))}
      <rect className="key" x="76" y="566" width="148" height="36" rx="6" />
    </>
  );
}

const DRAW: Record<ScreenId, (t: Say) => ReactNode> = {
  rewe: Rewe, latch: Latch, thefork: TheFork, mercadolibre: MercadoLibre, gulfstream: Gulfstream, swiftkey: SwiftKey,
};

export default function Screen({ id, lang, on = true }: { id: ScreenId; lang: Lang; on?: boolean }) {
  return (
    <svg className="screen" data-on={on} viewBox={SHAPES[id] === "phone" ? "0 0 300 620" : "0 0 760 540"} preserveAspectRatio="xMidYMid slice" aria-hidden>
      {DRAW[id]((es, en) => (lang === "es" ? es : en))}
    </svg>
  );
}
