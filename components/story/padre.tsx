"use client";

import { motion, useTransform } from "framer-motion";
import { useState } from "react";
import { PADRE_STOPS, type PadreStop } from "@/content/stops-padre";
import { useUi } from "@/lib/client";
import { play } from "./play";
import { INK, type BackdropProps, type ChapterScene } from "./Trip";

/* ── Peekaboo ─────────────────────────────────────────── */
function Baby() {
  const { toys } = useUi();
  const [hidden, setHidden] = useState(false);
  return (
    <div className="toy baby" data-hidden={hidden}>
      <svg viewBox="0 0 420 340" aria-hidden>
        <path d="M110 340 L150 200 M310 340 L270 200 M130 280 h160" stroke="#7a4526" strokeWidth="14" strokeLinecap="round" />
        <path d="M118 150 q92 -40 184 0 v90 h-184 z" fill="#f7b928" />
        <g className="baby__body">
          <path d="M156 236 q0 -62 54 -62 q54 0 54 62 z" fill="#c2452d" />
          <circle cx="210" cy="112" r="66" fill="#f2c3a0" /><circle cx="146" cy="116" r="12" fill="#f2c3a0" /><circle cx="274" cy="116" r="12" fill="#f2c3a0" />
          <path d="M150 88 q10 -46 60 -46 q50 0 60 46 q-30 -22 -60 -20 q-30 -2 -60 20 z" fill="#7a4e36" /><path d="M210 46 q-2 -22 18 -20" stroke="#7a4e36" strokeWidth="8" fill="none" strokeLinecap="round" />
          <ellipse cx="172" cy="132" rx="12" ry="8" fill="#e5745a" opacity=".5" /><ellipse cx="248" cy="132" rx="12" ry="8" fill="#e5745a" opacity=".5" />
          <path d="M180 114 q8 -12 16 0 M224 114 q8 -12 16 0" stroke="#2b1b1e" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M188 134 h44 q-3 26 -22 26 q-19 0 -22 -26 z" fill="#8f2130" /><path d="M202 134 h8 v8 h-8 z" fill="#fff" />
        </g>
        <g className="baby__blanket"><path d="M126 34 q84 -26 168 0 q8 80 -4 158 q-12 -12 -26 0 q-14 -12 -28 0 q-14 -12 -28 0 q-14 -12 -28 0 q-14 -12 -28 0 q-12 -10 -22 0 q-12 -78 -4 -158 z" fill="#2f9e8f" /><g fill="#ffd23f"><circle cx="164" cy="80" r="9" /><circle cx="220" cy="64" r="9" /><circle cx="262" cy="104" r="9" /><circle cx="190" cy="126" r="9" /><circle cx="248" cy="158" r="9" /><circle cx="150" cy="156" r="9" /></g></g>
        <rect x="94" y="222" width="232" height="22" rx="11" fill="#fff" />
        <circle cx="134" cy="212" r="12" fill="#e5383b" /><rect x="276" y="198" width="24" height="24" rx="4" fill="#2747d9" />
      </svg>
      <button type="button" className="press" onClick={() => { setHidden(!hidden); play("baby"); }}>{hidden ? toys.boo : toys.peek}</button>
    </div>
  );
}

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

/* ── Mate by the sea ──────────────────────────────────── */
function Mate() {
  const { toys } = useUi();
  const [cups, setCups] = useState(0);
  return (
    <div className="toy mate" data-on={cups > 0}>
      <svg viewBox="0 0 420 330" aria-hidden>
        <path d="M20 292 h380 M60 292 v38 M360 292 v38" stroke="#7a4526" strokeWidth="14" strokeLinecap="round" />
        <g key={`t${cups}`} className="mate__thermos"><rect x="276" y="104" width="76" height="182" rx="16" fill="#e5383b" /><rect x="284" y="72" width="60" height="38" rx="8" fill={INK} /><path d="M284 92 l-20 -4" stroke={INK} strokeWidth="11" strokeLinecap="round" /><path d="M352 140 q30 4 30 42 q0 38 -30 42" fill="none" stroke={INK} strokeWidth="11" /><rect x="276" y="176" width="76" height="26" fill="#ffd23f" /></g>
        {cups > 0 && <path key={`w${cups}`} className="mate__water" d="M206 92 v68" stroke="#5cc3f0" strokeWidth="8" strokeLinecap="round" />}
        <path d="M188 162 L238 70 h24" fill="none" stroke="#aeb7c6" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M118 166 h108 q22 56 -14 104 q-10 16 -40 16 q-30 0 -40 -16 q-36 -48 -14 -104 z" fill="#8b4a24" /><rect x="112" y="154" width="120" height="20" rx="10" fill="#cfd6e4" /><ellipse cx="172" cy="156" rx="50" ry="9" fill="#7fa53a" />
        <g className="mate__steam" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round"><path d="M146 132 q-12 -16 0 -32 q12 -16 0 -32" /><path d="M176 126 q-12 -16 0 -32 q12 -16 0 -32" /></g>
      </svg>
      <p className="toy__tag" role="status">{cups > 0 && toys.poured + cups}</p>
      <button type="button" className="press" onClick={() => { setCups(cups + 1); play("mate"); }}>{toys.pour}</button>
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

export const PADRE: ChapterScene<PadreStop> = {
  id: "padre",
  stops: PADRE_STOPS,
  toys: { baby: Baby, market: Market, robots: Belt, mate: Mate },
  sky: ["#a9e4ec", "#ffcf87", "#b9e0a5", "#ff9c6b"],
  ground: ["#f0bf6a", "#c9643c", "#e0a24a", "#a8553a"],
  text: [INK, INK, INK, INK],
  Backdrop,
};
