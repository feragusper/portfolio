"use client";

import { motion, useTransform } from "framer-motion";
import { useState } from "react";
import { APRENDIZ_STOPS, type AprendizStop } from "@/content/stops-aprendiz";
import { useUi } from "@/lib/client";
import { play } from "./play";
import { CREAM, type BackdropProps, type ChapterScene } from "./Trip";

/* This chapter is drawn in pixels: whole-number rects, no curves. */

/* ── The computer where it all started ────────────────── */
function Crt() {
  const { toys } = useUi();
  const [lines, setLines] = useState(1);
  const total = toys.learned.length;
  return (
    <div className="toy crt">
      <div className="crt__box">
        <div className="crt__screen" role="log">
          {toys.learned.slice(0, lines).map((l) => <p key={l}>{"> "}{l}</p>)}
          <i aria-hidden />
        </div>
        <div className="crt__chin" aria-hidden><u /><u /><b /></div>
      </div>
      <div className="crt__neck" aria-hidden />
      <button type="button" className="press" onClick={() => { setLines(lines === total ? 1 : lines + 1); play("crt"); }}>
        {lines === total ? toys.reset : toys.learn}
      </button>
    </div>
  );
}

/* ── Bid for the billboard ────────────────────────────── */
const ADS = [
  <svg key="burger" viewBox="0 0 24 14" shapeRendering="crispEdges"><rect width="24" height="14" fill="#e5383b" /><path d="M7 3h10v1h1v2H6V4h1z" fill="#f7b928" /><rect x="6" y="6" width="12" height="1" fill="#6fe0c1" /><rect x="6" y="7" width="12" height="2" fill="#5b2f1c" /><rect x="6" y="9" width="12" height="2" fill="#f7b928" /></svg>,
  <svg key="shoe" viewBox="0 0 24 14" shapeRendering="crispEdges"><rect width="24" height="14" fill="#6fe0c1" /><path d="M5 4h4v2h3v1h4v1h3v2H5z" fill="#2747d9" /><rect x="5" y="10" width="14" height="1" fill="#fff" /><path d="M10 6h1v1h-1zM12 7h1v1h-1z" fill="#fff" /></svg>,
  <svg key="phone" viewBox="0 0 24 14" shapeRendering="crispEdges"><rect width="24" height="14" fill="#ffd23f" /><rect x="9" y="2" width="6" height="10" fill="#14213d" /><rect x="10" y="3" width="4" height="3" fill="#6fe0c1" /><path d="M10 7h1v1h-1zM12 7h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1z" fill="#fff" /></svg>,
];

function Billboard() {
  const { toys } = useUi();
  const [bids, setBids] = useState(0);
  return (
    <div className="toy billboard">
      <div className="billboard__lamps" aria-hidden><i /><i /><i /></div>
      <div key={bids % ADS.length} className="billboard__ad" aria-hidden>{ADS[bids % ADS.length]}</div>
      <p className="billboard__bid" role="status">{toys.bids}${(0.1 + bids * 0.05).toFixed(2)}</p>
      <div className="billboard__legs" aria-hidden />
      <button type="button" className="press" onClick={() => { setBids(bids + 1); play("billboard"); }}>{toys.bid}</button>
    </div>
  );
}

/* ── One of the first hundred apps ────────────────────── */
const APP_COLORS = ["#e5383b", "#6fe0c1", "#2747d9", "#ff7b3d", "#8c5bd6", "#5cc3f0"];
const MINE = 57;

function Hundred() {
  const { toys } = useUi();
  const [found, setFound] = useState(false);
  return (
    <div className="toy hundred" data-found={found}>
      <div className="hundred__phone">
        <p role="status">{found ? toys.found : "1 / 100"}</p>
        <div className="hundred__grid" aria-hidden>
          {Array.from({ length: 100 }, (_, i) => (
            <i
              key={i} data-mine={i === MINE || undefined}
              style={{ background: APP_COLORS[(i * 7 + Math.floor(i / 10) * 3) % APP_COLORS.length], transitionDelay: found ? `${i * 9}ms` : "0ms" }}
            />
          ))}
        </div>
      </div>
      <button type="button" className="press" onClick={() => { setFound(!found); play("hundred"); }}>{found ? toys.again : toys.find}</button>
    </div>
  );
}

/* ── The keyboard that guesses ────────────────────────── */
function Keyboard() {
  const { toys } = useUi();
  const [picks, setPicks] = useState<number[]>([]);
  const sentence = picks.map((p, i) => toys.words[i][p]).join(" ");
  const done = picks.length === toys.words.length;
  return (
    <div className="toy keyboard">
      <p className="keyboard__text" role="status" aria-label={toys.message}>{sentence}<i aria-hidden /></p>
      <div className="keyboard__guess">
        {done
          ? <button type="button" onClick={() => setPicks([])}>{toys.rewrite}</button>
          : toys.words[picks.length].map((w, i) => (
            <button key={w} type="button" onClick={() => { setPicks([...picks, i]); play("keyboard"); }}>{w}</button>
          ))}
      </div>
      <div className="keyboard__keys" aria-hidden>
        {["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"].map((row) => <div key={row}>{[...row].map((k) => <i key={k}>{k}</i>)}</div>)}
      </div>
    </div>
  );
}

/* ── Rap stage in New York ────────────────────────────── */
function Stage() {
  const { toys } = useUi();
  const [turn, setTurn] = useState(0);
  const speaker = (x: number) => (
    <g className="stage__speaker">
      <rect x={x} y="13" width="9" height="17" fill="#14213d" />
      <rect x={x + 2} y="15" width="5" height="4" fill="#5cc3f0" /><rect x={x + 1} y="21" width="7" height="7" fill="#5cc3f0" /><rect x={x + 3} y="23" width="3" height="3" fill="#14213d" />
    </g>
  );
  return (
    <div className="toy stage" data-on={turn > 0}>
      <p className="stage__rhyme" role="status">{turn > 0 && <span key={turn}>{toys.rhymes[(turn - 1) % toys.rhymes.length]}</span>}</p>
      <svg viewBox="0 0 60 40" shapeRendering="crispEdges" aria-hidden>
        <path className="stage__light" d="M20 0h4l8 30H8z" fill="#ffd23f" /><path className="stage__light stage__light--b" d="M36 0h4l12 30H28z" fill="#ff5d73" />
        {speaker(1)}{speaker(50)}
        <rect y="30" width="60" height="10" fill="#e5383b" /><rect y="30" width="60" height="1" fill="#ff7b3d" />
        <rect x="29" y="13" width="1" height="16" fill="#cfd6e4" /><rect x="26" y="29" width="7" height="1" fill="#cfd6e4" /><rect x="28" y="9" width="3" height="4" fill="#cfd6e4" /><rect x="28" y="12" width="3" height="1" fill="#14213d" />
        <g key={turn} className="stage__crowd">
          {["#6b3f2a", "#e9b18a", "#3b231b", "#f2c3a0", "#8a5a45", "#d6946b", "#4a3229"].map((c, i) => (
            <g key={c} style={{ animationDelay: `${(i % 3) * 90}ms` }}>
              <rect x={3 + i * 8} y="33" width="4" height="4" fill={c} /><rect x={2 + i * 8} y="37" width="6" height="3" fill={APP_COLORS[i % 6]} />
              <rect x={1 + i * 8} y="32" width="1" height="6" fill={c} /><rect x={8 + i * 8} y="32" width="1" height="6" fill={c} />
            </g>
          ))}
        </g>
      </svg>
      <button type="button" className="press" onClick={() => { setTurn(turn + 1); play("stage"); }}>{toys.rhyme}</button>
    </div>
  );
}

/* ── Buenos Aires at night, then New York ─────────────── */
type Tower = { x: number; w: number; h: number; lights: [number, number][] };

/** Deterministic, so the server and the browser draw the same city. */
function city(count: number, width: number, low: number, high: number, seed: number): Tower[] {
  let s = seed;
  const next = () => (s = (s * 16807) % 2147483647) / 2147483647;
  let x = 0;
  return Array.from({ length: count }, (_, i) => {
    const w = 8 + Math.floor(next() * 8);
    const rise = i / count; // taller to the right, where New York is
    const h = Math.floor(low + next() * (high - low) * (0.5 + rise));
    const lights: [number, number][] = [];
    for (let lx = 2; lx < w - 1; lx += 3) for (let ly = 3; ly < h - 2; ly += 4) if (next() > 0.62) lights.push([lx, ly]);
    const tower = { x, w, h, lights };
    x += w + Math.floor(next() * 3);
    return tower;
  }).filter((t) => t.x < width);
}

const FAR = city(46, 520, 14, 46, 11);
const NEAR = city(56, 620, 8, 30, 29);
const STARS = Array.from({ length: 60 }, (_, i) => [(i * 73) % 240, (i * 37) % 80] as const);

function Towers({ towers, color, light, floor }: { towers: Tower[]; color: string; light: string; floor: number }) {
  return towers.map((t) => (
    <g key={t.x}>
      <rect x={t.x} y={floor - t.h} width={t.w} height={t.h} fill={color} />
      {t.lights.map(([x, y]) => <rect key={`${x}-${y}`} x={t.x + x} y={floor - t.h + y} width="1" height="2" fill={light} />)}
    </g>
  ));
}

function Backdrop({ pos }: BackdropProps) {
  const farX = useTransform(pos, (p) => `${-p * 7}%`);
  const nearX = useTransform(pos, (p) => `${-p * 9}%`);
  const moonX = useTransform(pos, [0, 4], ["56%", "51%"]);
  return (
    <div aria-hidden>
      <svg className="pixels__stars" viewBox="0 0 240 80" preserveAspectRatio="xMidYMin slice" shapeRendering="crispEdges">
        {STARS.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width=".6" height=".6" fill={CREAM} />)}
      </svg>
      <motion.svg className="pixels__moon" style={{ left: moonX }} viewBox="0 0 12 12" shapeRendering="crispEdges">
        <path d="M4 0h4v1h2v1h1v2h1v4h-1v2h-1v1H8v1H4v-1H2v-1H1V8H0V4h1V2h1V1h2z" fill={CREAM} /><path d="M3 3h2v2H3zM7 6h2v2H7zM4 8h1v1H4z" fill="#d9cfae" />
      </motion.svg>
      <motion.svg className="pixels__city pixels__city--far" style={{ x: farX }} viewBox="0 0 400 80" preserveAspectRatio="xMinYMax meet" shapeRendering="crispEdges">
        <Towers towers={FAR} color="#2b2f78" light="#6d6fc4" floor={80} />
        {/* The Obelisco */}
        <path d="M66 80V30h1v-2h1v-2h1v2h1v2h1v50z" fill="#d8d3f0" /><rect x="68" y="32" width="1" height="2" fill="#2b2f78" />
        {/* A stepped New York spire */}
        <path d="M296 80V34h3v-8h3v-7h2V8h1v11h2v7h3v8h3v46z" fill="#4a4fb0" />
      </motion.svg>
      <motion.svg className="pixels__city pixels__city--near" style={{ x: nearX }} viewBox="0 0 620 50" preserveAspectRatio="xMinYMax meet" shapeRendering="crispEdges">
        <Towers towers={NEAR} color="#171a4a" light="#ffd23f" floor={50} />
      </motion.svg>
    </div>
  );
}

export const APRENDIZ: ChapterScene<AprendizStop> = {
  id: "aprendiz",
  stops: APRENDIZ_STOPS,
  toys: { crt: Crt, billboard: Billboard, hundred: Hundred, keyboard: Keyboard, stage: Stage },
  sky: ["#1b1c5a", "#2a1f6b", "#3b2280", "#4d2688", "#6b2a86"],
  ground: ["#0f1036", "#0f1036", "#14123f", "#1b1246", "#230f45"],
  text: [CREAM, CREAM, CREAM, CREAM, CREAM],
  Backdrop,
};
