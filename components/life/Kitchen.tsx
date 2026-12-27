"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useUi } from "@/lib/client";
import { play } from "../story/play";
import Room, { Fer } from "./Room";

/** Heat goes from 0 to 100. Between READY and BURNT the piece is just right. */
const READY = 45;
const BURNT = 78;
const SPEED = [1.5, 1, 1.25];

type Piece = { heat: number; sides: number[]; served: boolean };
const START: Piece[] = SPEED.map(() => ({ heat: 0, sides: [], served: false }));
const justRight = (heat: number) => heat >= READY && heat < BURNT;
const stage = (heat: number) => (heat < READY ? "raw" : heat < BURNT ? "ready" : "burnt");

const COLORS = [
  { raw: "#f08a7a", ready: "#b5482a", burnt: "#2d1a17" },
  { raw: "#e5606b", ready: "#8f4a2c", burnt: "#2d1a17" },
  { raw: "#fff0c2", ready: "#f2b233", burnt: "#4a2c17" },
];

const SHAPES = [
  <path key="chorizo" d="M-52 6 q0 -20 20 -18 q32 8 64 0 q20 -2 20 18 q0 18 -20 16 q-32 -8 -64 0 q-20 2 -20 -16 z" />,
  <path key="steak" d="M-54 2 q4 -28 42 -24 q30 -8 52 8 q22 18 2 34 q-30 16 -66 10 q-32 -2 -30 -28 z" />,
  <ellipse key="provoleta" rx="46" ry="24" />,
];

export default function Kitchen() {
  const { grill } = useUi();
  const [lit, setLit] = useState(false);
  const [pieces, setPieces] = useState(START);
  const scene = useRef<HTMLDivElement>(null);
  const live = useInView(scene, { amount: 0.3 });
  const done = pieces.every((p) => p.served);
  const cooking = lit && live && !done;

  // The fire waits when nobody is looking.
  useEffect(() => {
    if (!cooking) return;
    const id = window.setInterval(() => {
      setPieces((now) => now.map((p, i) => (p.served ? p : { ...p, heat: Math.min(100, p.heat + SPEED[i]) })));
    }, 100);
    return () => window.clearInterval(id);
  }, [cooking]);

  const turn = (i: number) => {
    play("grill");
    setPieces((now) => now.map((p, n) => {
      if (n !== i || p.served) return p;
      const sides = [...p.sides, p.heat];
      return sides.length === 2 ? { ...p, sides, served: true } : { heat: 0, sides, served: false };
    }));
  };
  const light = () => { play("grill-light"); setPieces(START); setLit(true); };
  const score = pieces.filter((p) => p.sides.length === 2 && p.sides.every(justRight)).length;

  return (
    <Room id="cocina" wall="#ffc247" floor="#a8553a">
      <div ref={scene} className="grill" data-lit={lit && !done}>
        <svg viewBox="0 0 640 520" aria-hidden>
          <path d="M20 60 q150 60 300 0 q150 60 300 0" fill="none" stroke="#14213d" strokeWidth="4" />
          {[70, 145, 220, 300, 380, 460, 540, 590].map((x, i) => <circle key={x} className="garland" cx={x} cy={i === 3 ? 72 : 88 - Math.abs((i % 4) - 1.5) * 6} r="11" fill={["#e5383b", "#fff6e0", "#2f9e8f", "#ff7b3d"][i % 4]} style={{ animationDelay: `${i * -300}ms` }} />)}
          <Fer x={24} y={90} h={430} />
          <path d="M206 300 h414 v28 h-414 z" fill="#5b2f22" />
          <path d="M222 328 h382 v192 h-382 z" fill="#c9643c" />
          <path d="M222 372 h382 M222 416 h382 M222 460 h382 M290 328 v44 M400 328 v44 M510 328 v44 M250 372 v44 M350 372 v44 M450 372 v44 M550 372 v44 M290 460 v60 M400 460 v60 M510 460 v60" stroke="#a8482a" strokeWidth="5" />
          <path d="M290 520 v-92 a28 28 0 0 1 28 -28 h190 a28 28 0 0 1 28 28 v92 z" fill="#2d1a17" />
          <g className="fire">{[330, 380, 430, 480].map((x, i) => <path key={x} style={{ animationDelay: `${i * -170}ms` }} d={`M${x - 26} 520 q-8 -36 12 -56 q2 18 12 20 q-4 -30 10 -46 q22 34 18 82 z`} fill={i % 2 ? "#ffd23f" : "#ff7b3d"} />)}</g>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <path key={i} d={`M${226 + i * 41} 300 v-6`} stroke="#14213d" strokeWidth="30" />)}
          <path d="M206 288 h414" stroke="#6b7284" strokeWidth="8" strokeLinecap="round" />
          {pieces.map((p, i) => {
            // The face you see is the one that already touched the fire.
            const face = p.served ? p.sides[1] : p.sides[0] ?? 0;
            const at = stage(p.heat);
            const x = 282 + i * 130;
            return (
              <g key={i} transform={`translate(${x} ${p.served ? 214 : 262})`} className="grill__spot">
                {p.served && <ellipse cy="22" rx="66" ry="14" fill="#fff" />}
                <g key={p.sides.length} className={p.sides.length ? "grill__turned" : undefined} fill={COLORS[i][stage(face)]} stroke={COLORS[i][p.served ? stage(p.sides[0]) : at]} strokeWidth="9">
                  {SHAPES[i]}
                  {justRight(face) && <path d="M-24 -10 l12 22 M-2 -12 l12 24 M20 -12 l10 20" stroke="#5b2f22" strokeWidth="5" strokeLinecap="round" />}
                </g>
                {lit && !p.served && at !== "raw" && <g className="grill__smoke" fill={at === "ready" ? "#fff" : "#2d1a17"}><circle cx="-14" cy="-44" r="10" /><circle cx="6" cy="-62" r="14" /><circle cx="22" cy="-86" r="9" /></g>}
              </g>
            );
          })}
        </svg>
        <p className="toy__tag" role="status">{done && grill.results[score]}</p>
      </div>
      <div className="room__controls">
        {lit && !done
          ? pieces.map((p, i) => (
            <button key={i} type="button" className="grill__flip" data-stage={p.served ? "served" : stage(p.heat)} disabled={p.served} onClick={() => turn(i)}>
              <b>{grill.names[i]}</b><span>{p.served ? grill.served : grill[stage(p.heat)]}</span>
            </button>
          ))
          : <button type="button" className="press" onClick={light}>{done ? grill.again : grill.light}</button>}
      </div>
    </Room>
  );
}
