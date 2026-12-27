"use client";

import { motion } from "framer-motion";
import { useRef, useState, type PointerEvent } from "react";
import { PLACES } from "@/content/life";
import { useCalm, useLang, useUi } from "@/lib/client";
import Avatar from "../Avatar";
import { play } from "../story/play";
import Room from "./Room";

/** Rough paper-cut continents, as [longitude, latitude]. */
const LAND: [number, number][][] = [
  [[-125, 49], [-124, 40], [-117, 32], [-110, 23], [-105, 20], [-97, 16], [-91, 14], [-83, 9], [-78, 8], [-83, 15], [-88, 16], [-87, 21], [-91, 19], [-97, 20], [-97, 27], [-90, 30], [-84, 30], [-81, 25], [-80, 31], [-75, 36], [-70, 42], [-66, 44], [-60, 47], [-56, 52], [-64, 60], [-78, 62], [-82, 55], [-92, 58], [-95, 68], [-128, 69], [-130, 56]],
  [[-78, 8], [-72, 12], [-62, 10], [-51, 4], [-50, 0], [-35, -6], [-39, -14], [-41, -22], [-48, -27], [-54, -34], [-58, -35], [-57, -38], [-62, -40], [-65, -45], [-69, -52], [-74, -52], [-73, -38], [-71, -28], [-70, -18], [-77, -12], [-81, -5], [-80, 1]],
  [[-6, 35], [10, 37], [11, 33], [20, 32], [32, 31], [36, 24], [43, 12], [51, 12], [42, -1], [40, -15], [35, -24], [31, -30], [20, -35], [17, -30], [12, -17], [13, -6], [9, 4], [-5, 5], [-13, 9], [-17, 15], [-16, 24], [-9, 31]],
  [[-9, 37], [-9, 43], [-2, 44], [-4, 48], [3, 51], [9, 54], [9, 57], [6, 58], [5, 62], [14, 67], [26, 70], [42, 67], [60, 69], [60, 26], [52, 27], [48, 30], [57, 20], [44, 13], [35, 28], [35, 36], [27, 37], [26, 40], [23, 37], [19, 42], [13, 45], [18, 40], [16, 38], [10, 44], [3, 43], [0, 39], [-5, 36]],
  [[-5, 50], [1, 51], [0, 54], [-3, 58], [-6, 57], [-3, 54]],
  [[-55, 69], [-45, 60], [-22, 69]],
];
const at = (lon: number, lat: number): [number, number] => [(lon + 134) * 2, (72 - lat) * 2];
const SHAPES = LAND.map((points) => `M${points.map(([lon, lat]) => at(lon, lat).join(" ")).join(" L")} Z`);
const PINS = PLACES.map((p) => { const [x, y] = at(p.lon, p.lat); return { ...p, x, y }; });
const MAP = { w: 392, h: 256 };

const COLORS = ["#2747d9", "#e5383b", "#ffb700", "#2f9e8f", "#14213d"];

function TravelMap() {
  const lang = useLang();
  const { hall } = useUi();
  const calm = useCalm();
  const [stop, setStop] = useState(PINS.length - 1);
  const [from, setFrom] = useState(0);
  const a = PINS[from];
  const b = PINS[stop];
  const top = Math.min(a.y, b.y) - 34;
  return (
    <div className="map" role="group" aria-label={hall.map}>
      <div className="map__sea">
        <svg viewBox={`0 0 ${MAP.w} ${MAP.h}`} aria-hidden>
          {SHAPES.map((d) => <path key={d} d={d} fill="#ffd23f" stroke="#ffd23f" strokeWidth="6" strokeLinejoin="round" />)}
          {from !== stop && <path d={`M${a.x} ${a.y} Q${(a.x + b.x) / 2} ${top} ${b.x} ${b.y}`} fill="none" stroke="#e5383b" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />}
          <motion.g initial={false} animate={{ x: b.x, y: b.y }} transition={{ duration: calm ? 0 : 1.4, ease: "easeInOut" }}>
            <g transform={b.x < a.x ? "scale(-1 1)" : undefined}><path d="M-15 -11 q15 -5 31 0 q-15 4 -31 0 z" fill="#fff" stroke="#14213d" strokeWidth="1.5" /><path d="M1 -12 l-7 -9 h4 l9 9 z M1 -10 l-6 8 h4 l8 -8 z" fill="#e5383b" /></g>
          </motion.g>
        </svg>
        {PINS.map((p, i) => (
          <button
            key={p.id} type="button" aria-pressed={stop === i} aria-label={p.name[lang]}
            style={{ left: `${(p.x / MAP.w) * 100}%`, top: `${(p.y / MAP.h) * 100}%` }}
            onClick={() => { if (i !== stop) { setFrom(stop); setStop(i); } play("map"); }}
          >
            <i aria-hidden />
          </button>
        ))}
      </div>
      <p role="status"><b>{b.name[lang]}.</b> {b.text[lang]}</p>
    </div>
  );
}

function Sheet() {
  const { hall } = useUi();
  const [color, setColor] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<[number, number] | null>(null);
  const drew = useRef(false);

  const spot = (e: PointerEvent<HTMLCanvasElement>): [number, number] => {
    const c = e.currentTarget;
    const box = c.getBoundingClientRect();
    return [((e.clientX - box.left) / box.width) * c.width, ((e.clientY - box.top) / box.height) * c.height];
  };
  const line = (e: PointerEvent<HTMLCanvasElement>) => {
    const pen = e.currentTarget.getContext("2d");
    if (!pen || !last.current) return;
    const next = spot(e);
    pen.strokeStyle = COLORS[color];
    pen.lineWidth = 12;
    pen.lineCap = "round";
    pen.beginPath();
    pen.moveTo(...last.current);
    pen.lineTo(...next);
    pen.stroke();
    last.current = next;
  };
  const lift = () => { last.current = null; };

  return (
    <div className="sheet">
      <canvas
        ref={canvas} width={600} height={600} role="img" aria-label={hall.canvas}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          last.current = spot(e);
          line(e);
          if (!drew.current) { drew.current = true; play("draw"); }
        }}
        onPointerMove={line} onPointerUp={lift} onPointerCancel={lift}
      />
      <div className="sheet__pens" role="group" aria-label={hall.colors}>
        {COLORS.map((c, i) => <button key={c} type="button" aria-label={hall.names[i]} aria-pressed={color === i} style={{ background: c }} onClick={() => setColor(i)} />)}
        <button type="button" className="sheet__clear" onClick={() => canvas.current?.getContext("2d")?.clearRect(0, 0, 600, 600)}>{hall.clear}</button>
      </div>
    </div>
  );
}

export default function Hallway() {
  return (
    <Room id="pasillo" wall="#ff8fa3" floor="#7a2f4c">
      <div className="hall"><TravelMap /><Sheet /></div>
      <div className="hall__fer" aria-hidden><Avatar age="nomada" /></div>
    </Room>
  );
}
