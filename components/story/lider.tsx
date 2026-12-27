"use client";

import { motion, useTransform } from "framer-motion";
import { useState } from "react";
import { LIDER_STOPS, type LiderStop } from "@/content/stops-lider";
import { useUi } from "@/lib/client";
import { play } from "./play";
import { CREAM, INK, type BackdropProps, type ChapterScene } from "./Trip";

const SKINS = ["#e9b18a", "#8a5a45", "#f2c3a0", "#6b3f2a", "#d6946b"];
const SHIRTS = ["#e5383b", "#2747d9", "#f7b928", "#2f9e8f", "#ff7b3d", "#8c5bd6", "#5cc3f0"];
const HAIRS = ["#2c1913", "#7a4e36", "#14213d", "#c9812f"];

function Person({ x, y, i }: { x: number; y: number; i: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="person">
        <path d="M-17 48 v-10 a17 17 0 0 1 34 0 v10 z" fill={SHIRTS[i % 7]} />
        <circle cy="8" r="12" fill={SKINS[(i * 3) % 5]} />
        <path d={i % 2 ? "M-13 8 a13 13 0 0 1 26 0 q-12 -8 -26 0 z" : "M-13 16 v-8 a13 13 0 0 1 26 0 v8 q-3 -12 -13 -12 q-10 0 -13 12 z"} fill={HAIRS[(i * 5) % 4]} />
        <path d="M-5 12 h.1 M5 12 h.1" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      </g>
    </g>
  );
}

/* ── A team that grows ────────────────────────────────── */
const TEAM = [3, 8, 16, 24];

function Team() {
  const { toys } = useUi();
  const [size, setSize] = useState(0);
  const people = TEAM[size];
  const full = size === TEAM.length - 1;
  return (
    <div className="toy team">
      <svg viewBox="0 0 420 340" aria-hidden>
        <rect x="10" y="14" width="400" height="316" rx="16" fill="#fff" />
        {[0, 1, 2, 3].map((r) => <rect key={r} x="26" y={82 + r * 74} width="368" height="9" rx="4" fill="#cfd6e4" />)}
        {/* Rows fill from the bottom up */}
        {Array.from({ length: people }, (_, i) => <Person key={i} i={i} x={60 + (i % 6) * 60} y={256 - Math.floor(i / 6) * 74} />)}
      </svg>
      <p className="toy__tag" role="status">{toys.team}{people}, {toys.sizes[Math.max(0, size - 1)]}</p>
      <button type="button" className="press" onClick={() => { setSize(full ? 0 : size + 1); play("team"); }}>{full ? toys.reset : toys.hire}</button>
    </div>
  );
}

/* ── Files into the phone, under lock ─────────────────── */
function Vault() {
  const { toys } = useUi();
  const [synced, setSynced] = useState(false);
  return (
    <div className="toy vault" data-on={synced}>
      <svg viewBox="0 0 420 330" aria-hidden>
        <rect x="14" y="60" width="140" height="270" rx="12" fill={INK} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}><rect x="28" y={76 + i * 62} width="112" height="46" rx="6" fill="#27406f" /><circle className="vault__led" cx="46" cy={99 + i * 62} r="6" style={{ transitionDelay: `${i * 150}ms` }} /><path d={`M66 ${99 + i * 62} h58`} stroke="#5cc3f0" strokeWidth="6" strokeLinecap="round" /></g>
        ))}
        <rect x="272" y="40" width="134" height="290" rx="22" fill={INK} /><rect x="283" y="54" width="112" height="258" rx="10" fill="#fff" />
        {[0, 1, 2].map((i) => (
          <g key={i} className="vault__file" style={{ transitionDelay: `${i * 170}ms`, "--i": i } as React.CSSProperties}>
            <path d="M312 84 h34 l14 14 v38 h-48 z" fill={SHIRTS[i]} /><path d="M346 84 v14 h14 z" fill="#fff" opacity=".6" /><path d="M321 110 h28 M321 122 h20" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          </g>
        ))}
        <g className="vault__lock"><path className="vault__shackle" d="M196 96 v-20 a18 18 0 0 1 36 0 v20" fill="none" stroke={INK} strokeWidth="11" /><rect x="180" y="94" width="68" height="54" rx="10" fill="#f7b928" /><circle cx="214" cy="116" r="7" fill={INK} /><path d="M214 118 v14" stroke={INK} strokeWidth="6" strokeLinecap="round" /></g>
      </svg>
      <button type="button" className="press" onClick={() => { setSynced(!synced); play("vault"); }}>{synced ? toys.reset : toys.sync}</button>
      <p className="toy__tag" role="status">{synced && `${toys.synced}. ${toys.locked}.`}</p>
    </div>
  );
}

/* ── The private jet cabin ────────────────────────────── */
function Cabin() {
  const { toys } = useUi();
  const [on, setOn] = useState({ lights: true, blinds: false, film: false });
  const controls = ["lights", "blinds", "film"] as const;
  return (
    <div className="toy cabin" data-lights={on.lights} data-blinds={on.blinds} data-film={on.film}>
      <svg viewBox="0 0 420 320" aria-hidden>
        <defs><clipPath id="cabin-shape"><rect x="6" y="10" width="408" height="310" rx="90" /></clipPath></defs>
        <g clipPath="url(#cabin-shape)">
          <rect className="cabin__wall" width="420" height="330" />
          <path className="cabin__strip" d="M40 48 h340" strokeWidth="12" strokeLinecap="round" />
          {[86, 176, 266].map((x) => (
            <g key={x}>
              <rect x={x} y="82" width="62" height="84" rx="30" fill="#5cc3f0" /><ellipse cx={x + 24} cy="138" rx="18" ry="7" fill="#fff" /><ellipse cx={x + 42} cy="112" rx="13" ry="5" fill="#fff" />
              <rect className="cabin__blind" x={x} y="82" width="62" height="84" rx="30" /><rect x={x} y="82" width="62" height="84" rx="30" fill="none" stroke="#fff" strokeWidth="8" />
            </g>
          ))}
          <rect y="286" width="420" height="50" fill="#7a4526" />
          <path d="M66 196 q-4 -26 20 -26 q20 0 22 24 l6 44 h52 q14 0 14 14 v36 H78 z" fill="#f7b928" /><path d="M104 232 h62" stroke="#dd9a12" strokeWidth="10" strokeLinecap="round" />
          <g className="cabin__screen"><rect x="266" y="190" width="112" height="70" rx="8" fill={INK} /><g className="cabin__film"><rect x="274" y="198" width="96" height="54" rx="4" fill="#ff5d73" /><circle cx="300" cy="222" r="12" fill="#ffd23f" /><path d="M274 252 l30 -22 l20 14 l22 -20 l24 28 z" fill="#27406f" /></g><path d="M322 260 v28" stroke={INK} strokeWidth="9" /></g>
        </g>
        <rect x="6" y="10" width="408" height="310" rx="90" fill="none" stroke="#fff" strokeWidth="12" />
      </svg>
      <div className="chips" role="group" aria-label={toys.cabin}>
        {controls.map((c) => (
          <button key={c} type="button" aria-pressed={on[c]} onClick={() => { setOn({ ...on, [c]: !on[c] }); play("cabin"); }}>{toys[c]}</button>
        ))}
      </div>
    </div>
  );
}

/* ── Many small fish, one big fish ────────────────────── */
const FISH = Array.from({ length: 30 }, (_, i) => {
  // Together: 20 trace the body, 7 the tail, 3 fill the middle. Apart: anywhere in the tank.
  const angle = (i / 20) * Math.PI * 2;
  const [x, y] = i < 20
    ? [232 + Math.cos(angle) * 118, 160 + Math.sin(angle) * 74]
    : i < 27
      ? [[92, 134], [70, 112], [50, 92], [92, 186], [70, 208], [50, 228], [66, 160]][i - 20]
      : [[190, 140], [230, 178], [200, 188]][i - 27];
  return { x: Math.round(x), y: Math.round(y), ax: Math.round(40 + ((i * 0.618) % 1) * 330), ay: 40 + i * 8, c: ["#ffd23f", "#ff7b3d", "#ff5d73", "#6fe0c1"][i % 4] };
});

function Shoal() {
  const { toys } = useUi();
  const [together, setTogether] = useState(false);
  return (
    <div className="toy shoal" data-on={together}>
      <svg viewBox="0 0 420 330" aria-hidden>
        <rect x="6" y="6" width="408" height="318" rx="40" fill="#2747d9" stroke={CREAM} strokeWidth="10" />
        <g fill="none" stroke="#5cc3f0" strokeWidth="4"><circle className="float" cx="370" cy="70" r="9" /><circle className="float float--late" cx="348" cy="46" r="6" /></g>
        {FISH.map((f, i) => (
          <g key={i} className="shoal__fish" style={{ transform: together ? `translate(${f.x}px, ${f.y}px)` : `translate(${f.ax}px, ${f.ay}px)`, transitionDelay: `${(i % 10) * 35}ms` }}>
            <g className="shoal__wiggle" style={{ animationDelay: `${-i * 170}ms` }}><path d="M-14 0 l-9 -8 v16 z" fill={f.c} /><ellipse rx="16" ry="9" fill={f.c} /><circle cx="8" cy="-2" r="2.2" fill={INK} /></g>
          </g>
        ))}
        <circle className="shoal__eye" cx="306" cy="138" r="13" fill="#fff" /><circle className="shoal__eye" cx="310" cy="138" r="6" fill={INK} />
      </svg>
      <button type="button" className="press" onClick={() => { setTogether(!together); play("shoal"); }}>{together ? toys.scatter : toys.gather}</button>
    </div>
  );
}

/* ── Fill the cart ────────────────────────────────────── */
const GOODS = [
  <g key="box"><rect x="-26" y="-44" width="52" height="44" rx="4" fill="#c98a4b" /><rect x="-7" y="-44" width="14" height="18" fill="#f2c14e" /></g>,
  <g key="lamp"><path d="M-22 -34 l12 -28 h20 l12 28 z" fill="#ff5d73" /><path d="M0 -34 v30 M-14 -2 h28" stroke="#14213d" strokeWidth="6" strokeLinecap="round" /></g>,
  <g key="ball"><circle cy="-24" r="24" fill="#ff7b3d" /><path d="M-24 -24 h48 M0 -48 v48" stroke="#14213d" strokeWidth="4" /></g>,
  <g key="phone"><rect x="-16" y="-58" width="32" height="58" rx="6" fill="#14213d" /><rect x="-11" y="-51" width="22" height="40" fill="#6fe0c1" /></g>,
  <g key="plant"><path d="M-14 -22 h28 l-5 22 h-18 z" fill="#e5383b" /><path d="M0 -22 q-26 -8 -22 -34 q20 4 22 34 q2 -34 22 -38 q6 28 -22 38" fill="#2f9e8f" /></g>,
];

function Cart() {
  const { toys } = useUi();
  const [items, setItems] = useState(0);
  const [sold, setSold] = useState(0);
  const full = items === GOODS.length;
  const press = () => {
    play("cart");
    if (full) { setItems(0); setSold(sold + 1); } else setItems(items + 1);
  };
  return (
    <div className="toy cart">
      <svg viewBox="0 0 420 330" aria-hidden>
        <g key={sold} className="cart__roll">
          {GOODS.slice(0, items).map((g, i) => <g key={i} transform={`translate(${168 + (i % 3) * 66 + (i > 2 ? 32 : 0)} ${i > 2 ? 172 : 226})`}><g className="cart__item">{g}</g></g>)}
          <path d="M24 96 h48 l44 148 h222" fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M94 148 h288 l-34 82 h-230 z" fill="#2747d9" opacity=".55" />
          <path d="M160 150 l12 78 M226 150 v78 M294 150 l-10 78" stroke="#fff" strokeWidth="6" />
          <circle cx="142" cy="296" r="24" fill={INK} /><circle cx="142" cy="296" r="9" fill="#fff" /><circle cx="316" cy="296" r="24" fill={INK} /><circle cx="316" cy="296" r="9" fill="#fff" />
        </g>
      </svg>
      <p className="toy__tag" role="status">{toys.items}{items}</p>
      <button type="button" className="press" onClick={press}>{full ? toys.buy : toys.add}</button>
    </div>
  );
}

/* ── An office that fills up as you walk ──────────────── */
const DESKS = Array.from({ length: 40 }, (_, i) => 60 + Math.round(2850 * Math.pow(i / 39, 0.72)));

function Backdrop({ pos }: BackdropProps) {
  const farX = useTransform(pos, (p) => `${-p * 6}%`);
  const midX = useTransform(pos, (p) => `${-p * 9}%`);
  return (
    <div aria-hidden>
      <motion.svg className="office office--far" style={{ x: farX }} viewBox="0 0 1600 500" preserveAspectRatio="xMinYMax slice">
        {Array.from({ length: 11 }, (_, i) => (
          <g key={i} transform={`translate(${30 + i * 146} 60)`}><rect width="116" height="300" rx="10" /><path d="M58 0 v300 M0 150 h116" stroke="#fff" strokeOpacity=".5" strokeWidth="6" /></g>
        ))}
      </motion.svg>
      <motion.svg className="office office--mid" style={{ x: midX }} viewBox="0 0 3000 200" preserveAspectRatio="xMinYMax meet">
        {DESKS.map((x, i) => (
          <g key={i} transform={`translate(${x} 0)`}><circle cx="30" cy="84" r="15" /><path d="M8 140 v-14 a22 22 0 0 1 44 0 v14 z" /><rect x="50" y="98" width="34" height="26" rx="3" /><path d="M0 136 h96 v9 h-6 v55 h-8 v-55 h-68 v55 h-8 v-55 h-6 z" /></g>
        ))}
      </motion.svg>
    </div>
  );
}

export const LIDER: ChapterScene<LiderStop> = {
  id: "lider",
  stops: LIDER_STOPS,
  toys: { team: Team, vault: Vault, cabin: Cabin, shoal: Shoal, cart: Cart },
  sky: ["#8fd8c4", "#ff9d7a", "#7fb4f5", "#5fd3d6", "#ffe14d"],
  ground: ["#27406f", "#a8324a", "#1f3a8a", "#1d6f86", "#27406f"],
  text: [INK, INK, INK, INK, INK],
  Backdrop,
};
