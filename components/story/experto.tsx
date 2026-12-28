"use client";

import { motion, useTransform } from "framer-motion";
import { useState } from "react";
import { EXPERTO_STOPS, type ExpertoStop } from "@/content/stops-experto";
import { useUi } from "@/lib/client";
import { play } from "./play";
import { INK, type BackdropProps, type ChapterScene } from "./Trip";

function Robot({ x, y, color, delay = 0, small = false }: { x: number; y: number; color: string; delay?: number; small?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${small ? 0.8 : 1})`}>
      <g className="robot" style={{ animationDelay: `${delay}ms` }}>
        <path d="M0 -96 v-14" stroke={INK} strokeWidth="5" /><circle cy="-114" r="7" fill="#ffd23f" />
        <rect x="-32" y="-96" width="64" height="46" rx="14" fill={color} /><rect x="-23" y="-86" width="46" height="25" rx="9" fill={INK} />
        <circle className="robot__eye" cx="-10" cy="-73" r="5" fill="#6fe0c1" /><circle className="robot__eye" cx="10" cy="-73" r="5" fill="#6fe0c1" />
        <rect x="-25" y="-46" width="50" height="34" rx="9" fill={color} /><path d="M-25 -36 l-14 14 M25 -36 l14 14" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <circle cx="-13" cy="-6" r="8" fill={INK} /><circle cx="13" cy="-6" r="8" fill={INK} />
      </g>
    </g>
  );
}

/* ── Tidy the shelf ───────────────────────────────────── */
const PRODUCTS = Array.from({ length: 15 }, (_, i) => ({
  x: 62 + (i % 5) * 74,
  y: 84 + Math.floor(i / 5) * 78,
  kind: Math.floor(i / 5),
  // Messy: shoved sideways and tipped over, but still on its own shelf.
  dx: ((i * 37) % 45) - 22,
  tilt: [18, -74, 34, 82, -28][(i * 3) % 5],
}));
const PACK = [
  <g key="milk"><path d="M-14 0 v-38 l8 -12 h12 l8 12 v38 z" fill="#fff" /><rect x="-14" y="-28" width="28" height="13" fill="#2747d9" /></g>,
  <g key="tomato"><circle cy="-18" r="18" fill="#e5383b" /><path d="M-8 -34 l8 6 l8 -6 l-3 9 h-10 z" fill="#2f9e8f" /></g>,
  <g key="cereal"><rect x="-18" y="-50" width="36" height="50" rx="3" fill="#f7b928" /><circle cy="-24" r="10" fill="#ff7b3d" /></g>,
];

function Market() {
  const { toys } = useUi();
  const [tidy, setTidy] = useState(false);
  return (
    <div className="toy market" data-on={tidy}>
      <svg viewBox="0 0 420 340" aria-hidden>
        <rect x="14" y="12" width="392" height="328" rx="12" fill="#27406f" />
        {[84, 162, 240].map((y) => <rect key={y} x="26" y={y} width="368" height="10" rx="3" fill="#cfd6e4" />)}
        {PRODUCTS.map((p, i) => (
          <g key={i} transform={`translate(${p.x} ${p.y})`}>
            <g className="market__item" style={{ transform: tidy ? "none" : `translateX(${p.dx}px) rotate(${p.tilt}deg)`, transitionDelay: `${tidy ? 250 + i * 70 : 0}ms` }}>{PACK[p.kind]}</g>
          </g>
        ))}
        <g className="market__crew"><Robot small x={92} y={340} color="#ff7b3d" /><Robot small x={208} y={340} color="#6fe0c1" delay={-300} /><Robot small x={324} y={340} color="#ff5d73" delay={-600} /></g>
      </svg>
      <button type="button" className="press" onClick={() => { setTidy(!tidy); play("market"); }}>{tidy ? toys.mess : toys.help}</button>
    </div>
  );
}

/* ── From idea to done, with a human in the loop ──────── */
const PARTS = [
  <g key="idea"><circle cy="-34" r="20" fill="#ffd23f" /><rect x="-9" y="-16" width="18" height="14" rx="3" fill={INK} /></g>,
  <g key="code"><rect x="-26" y="-46" width="52" height="44" rx="6" fill={INK} /><path d="M-8 -34 l-9 10 l9 10 M8 -34 l9 10 l-9 10" stroke="#6fe0c1" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>,
  <g key="test"><path d="M-9 -50 h18 v18 l16 26 a5 5 0 0 1 -4 6 h-42 a5 5 0 0 1 -4 -6 l16 -26 z" fill="#fff" /><path d="M-17 -18 h34 l7 12 a4 4 0 0 1 -3 4 h-42 a4 4 0 0 1 -3 -4 z" fill="#ff5d73" /></g>,
  <g key="review"><rect x="-22" y="-52" width="44" height="50" rx="5" fill="#fff" /><path d="M-12 -40 h24 M-12 -29 h24 M-12 -18 h13" stroke={INK} strokeWidth="5" strokeLinecap="round" /></g>,
  <g key="done"><rect x="-20" y="-58" width="40" height="56" rx="8" fill={INK} /><path d="M-9 -30 l7 8 l13 -16" stroke="#6fe0c1" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>,
];

function Belt() {
  const { toys } = useUi();
  const [at, setAt] = useState(0);
  return (
    <div className="toy belt">
      <ol className="belt__steps" aria-hidden>
        {toys.belt.map((label, i) => <li key={label} data-now={i === at}>{label}</li>)}
      </ol>
      <svg viewBox="0 0 420 270" aria-hidden>
        <Robot x={126} y={160} color="#ff7b3d" /><Robot x={210} y={160} color="#5cc3f0" delay={-400} />
        {/* Me, at the only step that a robot does not do */}
        <g transform="translate(294 160)"><path d="M-26 0 v-22 a26 26 0 0 1 52 0 v22 z" fill="#2f9e8f" /><circle cy="-68" r="24" fill="#e9b18a" /><path d="M-24 -70 q0 32 24 34 q24 -2 24 -34 q-8 14 -24 12 q-16 2 -24 -12 z M-24 -70 q-2 -28 24 -28 q26 0 24 28 q-10 -14 -24 -13 q-14 -1 -24 13 z" fill="#4a3229" /><path d="M-8 -70 h.1 M9 -70 h.1" stroke="#2b1b1e" strokeWidth="6" strokeLinecap="round" /></g>
        <g className="belt__part" style={{ transform: `translate(${42 + at * 84}px, 214px)` }}><g key={at} className="pop">{PARTS[at]}</g></g>
        <rect x="6" y="214" width="408" height="26" rx="13" fill={INK} /><path className="belt__line" d="M20 227 h380" stroke="#6b7284" strokeWidth="6" strokeDasharray="16 16" />
        <path d="M60 240 v30 M360 240 v30" stroke={INK} strokeWidth="12" />
      </svg>
      <p className="sr-only" role="status">{toys.belt[at]}</p>
      <button type="button" className="press" onClick={() => { setAt((at + 1) % PARTS.length); play("belt"); }}>{toys.beltActions[at]}</button>
    </div>
  );
}

/* ── The band ─────────────────────────────────────────── */
const BAND = [
  { x: 112, y: 148, color: "#ff7b3d" }, { x: 308, y: 148, color: "#6fe0c1" },
  { x: 78, y: 300, color: "#5cc3f0" }, { x: 342, y: 300, color: "#ff5d73" },
];
const INSTRUMENTS = [
  <g key="drum"><rect x="-26" y="-34" width="52" height="30" rx="5" fill="#ffd23f" /><path d="M-26 -30 l13 22 l13 -22 l13 22 l13 -22" stroke={INK} strokeWidth="4" fill="none" /></g>,
  <g key="violin" transform="rotate(38)"><ellipse cx="0" cy="-10" rx="15" ry="20" fill="#8b4a24" /><rect x="-3" y="-62" width="6" height="44" fill={INK} /><path d="M-26 -18 h52" stroke="#fff" strokeWidth="4" /></g>,
  <g key="keys"><rect x="-38" y="-30" width="76" height="24" rx="4" fill={INK} /><rect x="-33" y="-24" width="66" height="14" fill="#fff" /><path d="M-20 -24 v8 M-7 -24 v8 M6 -24 v8 M20 -24 v8" stroke={INK} strokeWidth="6" /></g>,
  <g key="horn"><path d="M-34 -28 h44 l24 -18 v50 l-24 -18 h-44 z" fill="#ffd23f" /><path d="M-18 -28 v-9 M-6 -28 v-9 M6 -28 v-9" stroke={INK} strokeWidth="5" strokeLinecap="round" /></g>,
];

function Orchestra() {
  const { toys } = useUi();
  const [on, setOn] = useState(false);
  return (
    <div className="toy band" data-on={on}>
      <svg viewBox="0 0 420 350" aria-hidden>
        <path d="M22 150 h376 v26 h-376 z" fill="#c9643c" /><path d="M0 302 h420 v40 h-420 z" fill="#8b4a24" />
        {BAND.map((r, i) => (
          <g key={r.color}>
            <Robot x={r.x} y={r.y} color={r.color} delay={i * -300} />
            <g transform={`translate(${r.x} ${r.y})`}><g className="band__play" style={{ animationDelay: `${i * 90}ms` }}>{INSTRUMENTS[i]}</g></g>
            <g className="band__note" style={{ animationDelay: `${i * 280}ms` }}><path d={`M${r.x + 34} ${r.y - 92} v-30 l18 -5 v30`} stroke={INK} strokeWidth="5" fill="none" /><circle cx={r.x + 29} cy={r.y - 91} r="7" fill={INK} /><circle cx={r.x + 47} cy={r.y - 96} r="7" fill={INK} /></g>
            <text x={r.x} y={r.y + 19} textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">{toys.score[i]}</text>
          </g>
        ))}
        {/* The stand with the score, where the conductor would be */}
        <path d="M210 342 v-70 M184 342 h52" stroke={INK} strokeWidth="7" strokeLinecap="round" /><path d="M168 232 h84 l8 44 h-100 z" fill="#fff" /><path d="M180 246 h26 M178 258 h26 M214 246 h26 M216 258 h26" stroke={INK} strokeWidth="4" />
        <path className="band__baton" d="M214 224 l34 -58" stroke="#fff6e0" strokeWidth="7" strokeLinecap="round" />
      </svg>
      <button type="button" className="press" onClick={() => { setOn(!on); play("orchestra"); }}>{on ? toys.hush : toys.cue}</button>
    </div>
  );
}

/* ── A base for everyone, one piece at a time ─────────── */
const PIECES = ["#e5383b", "#2747d9", "#ff7b3d", "#2f9e8f"];

function Tower() {
  const { toys } = useUi();
  const [built, setBuilt] = useState(1);
  const done = built === PIECES.length;
  return (
    <div className="toy tower">
      <svg viewBox="0 0 420 372" aria-hidden>
        {PIECES.slice(0, built).map((color, i) => (
          <g key={color} transform={`translate(0 ${-i * 58})`}>
            <g className="cart__item">
              <rect x={30 + i * 12} y="284" width={360 - i * 24} height="56" rx="8" fill={color} />
              <path d={`M${60 + i * 12} 284 v-9 h34 v9 M${326 - i * 12} 284 v-9 h34 v9`} fill={color} />
              <text x="210" y="320" textAnchor="middle" fontSize="23" fontWeight="800" fill="#fff">{toys.tower[i]}</text>
            </g>
          </g>
        ))}
        {done && <g className="pop">{["#5cc3f0", "#ffd23f", "#6fe0c1", "#ff5d73"].map((c, i) => <Robot key={c} small x={102 + i * 72} y={104} color={c} delay={i * -250} />)}</g>}
      </svg>
      <p className="toy__tag" role="status">{done && toys.towerDone}</p>
      <button type="button" className="press" onClick={() => { setBuilt(done ? 1 : built + 1); play("tower"); }}>{done ? toys.rebuild : toys.build}</button>
    </div>
  );
}

/* ── Málaga: hills, sea and a sun that goes down ──────── */
function Backdrop({ pos }: BackdropProps) {
  const farX = useTransform(pos, (p) => `${-p * 8}%`);
  const midX = useTransform(pos, (p) => `${-p * 9}%`);
  const sunX = useTransform(pos, [0, 3], ["50%", "56%"]);
  const sunY = useTransform(pos, [0, 1, 2, 3], ["22%", "9%", "14%", "48%"]);
  return (
    <div aria-hidden>
      <motion.div className="trip__sun" style={{ left: sunX, top: sunY }} />
      <motion.svg className="trip__far" style={{ x: farX }} viewBox="0 0 1200 260" preserveAspectRatio="none">
        <path d="M0 190 Q120 90 250 150 Q360 40 520 130 Q640 80 760 160 Q900 60 1040 150 Q1130 110 1200 150 V260 H0 Z" />
      </motion.svg>
      <div className="sea"><svg className="sea__boat" viewBox="0 0 80 70"><path d="M8 50 h64 l-12 16 h-40 z" fill="#e5383b" /><path d="M40 4 v42 h-26 z" fill="#fff" /><path d="M44 14 v32 h20 z" fill="#ffd23f" /></svg></div>
      <motion.svg className="shore" style={{ x: midX }} viewBox="0 0 3000 200" preserveAspectRatio="xMinYMax meet">
        {[60, 420, 700, 1080, 1360, 1700, 2010, 2380, 2690].map((x, i) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d={`M0 200 V${110 - (i % 2) * 20} h70 V200 z M70 200 V${130 - (i % 3) * 14} h60 V200 z`} fill="#fff" opacity=".9" /><path d="M14 132 h14 v20 h-14 z M42 132 h14 v20 h-14 z M88 148 h14 v20 h-14 z" fill="#27406f" />
            <path d="M190 200 q8 -60 -4 -110" stroke="#7a4526" strokeWidth="8" fill="none" /><path d="M186 92 q-34 -22 -54 8 q32 -8 54 -8z M186 92 q-18 -40 -46 -30 q30 8 46 30z M186 92 q6 -42 38 -34 q-26 8 -38 34z M186 92 q30 -16 46 12 q-24 -10 -46 -12z" fill="#1f7a5c" />
          </g>
        ))}
      </motion.svg>
    </div>
  );
}

export const EXPERTO: ChapterScene<ExpertoStop> = {
  id: "experto",
  stops: EXPERTO_STOPS,
  toys: { orchestra: Orchestra, market: Market, robots: Belt, tower: Tower },
  sky: ["#a9e4ec", "#ffcf87", "#b9e0a5", "#ff9c6b"],
  ground: ["#f0bf6a", "#c9643c", "#e0a24a", "#a8553a"],
  text: [INK, INK, INK, INK],
  Backdrop,
};
