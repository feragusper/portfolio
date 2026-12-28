"use client";

import { useEffect, useRef, useState } from "react";
import { useCalm, useUi } from "@/lib/client";
import { AvatarHead } from "../Avatar";
import { play } from "../story/play";
import Room, { Fer } from "./Room";

type Sport = "bike" | "padel" | "football" | "walk";
const SPORTS: Sport[] = ["bike", "padel", "football", "walk"];
const LOOP = 640;

export default function Outside() {
  const { sports } = useUi();
  const calm = useCalm();
  const [sport, setSport] = useState<Sport>("bike");
  const [count, setCount] = useState<Record<Sport, number>>({ bike: 0, padel: 0, football: 0, walk: 0 });
  const scene = useRef<SVGSVGElement>(null);
  const motion = useRef({ speed: 0, far: 0, frame: 0 });

  useEffect(() => {
    const m = motion.current;
    return () => cancelAnimationFrame(m.frame);
  }, []);

  /** Each push adds speed; the ride coasts to a stop and the loop ends with it. */
  const roll = () => {
    const m = motion.current;
    const running = m.speed > 0;
    m.speed = Math.min(16, m.speed + (sport === "bike" ? 7 : 3.4));
    if (running) return;
    const tick = () => {
      m.speed *= 0.975;
      if (m.speed < 0.12) m.speed = 0;
      m.far += m.speed;
      const style = scene.current?.style;
      style?.setProperty("--near", `${-(m.far % LOOP)}px`);
      style?.setProperty("--back", `${-((m.far * 0.3) % LOOP)}px`);
      style?.setProperty("--spin", `${(m.far * 1.4) % 360}deg`);
      style?.setProperty("--step", String(m.speed ? Math.sin(m.far / 24) * Math.min(1, m.speed / 2.5) : 0));
      if (m.speed) m.frame = requestAnimationFrame(tick);
    };
    m.frame = requestAnimationFrame(tick);
  };

  const act = () => {
    play(`sport-${sport}`);
    setCount({ ...count, [sport]: count[sport] + (sport === "walk" ? 20 : 1) });
    if (!calm && (sport === "bike" || sport === "walk")) roll();
  };
  const n = count[sport];

  return (
    <Room id="afuera" wall="#5cc3f0" floor="#2f9e8f">
      <svg ref={scene} className="field" viewBox="0 0 640 520" aria-hidden>
        <defs>
          <clipPath id="field-frame"><rect width="640" height="520" rx="28" /></clipPath>
        </defs>
        <g clipPath="url(#field-frame)">
          <rect width="640" height="520" fill="#a9e4ec" />
          <circle cx="520" cy="90" r="44" fill="#ffd23f" />
          <g className="field__back" fill="#5fb8a0">{[0, LOOP].map((x) => <path key={x} transform={`translate(${x} 0)`} d="M0 400 V300 Q90 180 200 280 Q300 150 430 270 Q540 210 640 300 V400 Z" />)}</g>
          <rect y="392" width="640" height="128" fill={sport === "padel" ? "#2747d9" : sport === "football" ? "#43b970" : "#f0bf6a"} />
          {(sport === "bike" || sport === "walk") && (
            <g className="field__near">
              {[0, LOOP].map((x) => (
                <g key={x} transform={`translate(${x} 0)`}>
                  <path d="M70 392 v-120 M390 392 v-96" stroke="#7a4526" strokeWidth="14" /><circle cx="70" cy="236" r="52" fill="#1f7a5c" /><circle cx="390" cy="264" r="44" fill="#2f9e8f" />
                  <path d="M220 392 v-40 h70 v40 M220 366 h70" stroke="#fff" strokeWidth="9" fill="none" />
                  <path d="M20 492 h80 M180 492 h80 M340 492 h80 M500 492 h80" stroke="#fff6e0" strokeWidth="8" />
                </g>
              ))}
            </g>
          )}
          {sport === "bike" && <g transform="translate(0 22)"><Bike /></g>}
          {sport === "walk" && <Fer x={210} y={58} h={410} solo={false} />}
          {sport === "padel" && (
            <g>
              <path d="M516 150 h124 v262 h-124 z" fill="#fff" opacity=".45" /><path d="M516 150 v262 M578 150 v262 M516 236 h124 M516 322 h124" stroke="#14213d" strokeWidth="6" /><path d="M0 470 h640" stroke="#fff" strokeWidth="6" />
              <Fer x={90} y={68} h={400} />
              <g key={`r${n}`} className={n ? "racket" : undefined}><path d="M202 322 l26 -28" stroke="#14213d" strokeWidth="13" strokeLinecap="round" /><ellipse cx="250" cy="266" rx="34" ry="40" transform="rotate(42 250 266)" fill="#e5383b" stroke="#14213d" strokeWidth="6" /><g fill="#14213d"><circle cx="240" cy="258" r="4" /><circle cx="256" cy="256" r="4" /><circle cx="246" cy="274" r="4" /><circle cx="262" cy="272" r="4" /></g></g>
              <g key={`b${n}`} className={n ? "ball ball--padel" : undefined}><circle cx="296" cy="252" r="13" fill="#d8f04a" stroke="#14213d" strokeWidth="3" /></g>
            </g>
          )}
          {sport === "football" && (
            <g>
              <g key={`g${n}`} className={n ? "goal" : undefined}><path d="M470 212 h190 M470 250 h190 M470 290 h190 M470 330 h190 M470 370 h190 M500 200 v210 M540 200 v210 M580 200 v210 M620 200 v210" stroke="#fff" strokeWidth="3" opacity=".8" /><path d="M462 412 v-218 h190" fill="none" stroke="#fff" strokeWidth="14" strokeLinejoin="round" /></g>
              <g key={`k${n}`} className={n ? "kick" : undefined}><Fer x={70} y={68} h={400} /></g>
              <g key={`b${n}`} className={n ? "ball ball--football" : undefined}><circle cx="290" cy="444" r="22" fill="#fff" stroke="#14213d" strokeWidth="4" /><path d="M290 433 l10 7 l-4 12 h-12 l-4 -12 z" fill="#14213d" /></g>
            </g>
          )}
        </g>
        <rect x="6" y="6" width="628" height="508" rx="26" fill="none" stroke="#fff6e0" strokeWidth="12" />
      </svg>
      <p className="toy__tag field__count" role="status">{n > 0 && `${sports.units[sport]}: ${n}`}</p>
      <div className="room__controls">
        <button type="button" className="press" onClick={act}>{sports.actions[sport]}</button>
        <div className="chips" role="group" aria-label={sports.group}>
          {SPORTS.map((s) => <button key={s} type="button" aria-pressed={sport === s} onClick={() => setSport(s)}>{sports.names[s]}</button>)}
        </div>
      </div>
    </Room>
  );
}

function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 402)`}>
      <circle r="66" fill="none" stroke="#14213d" strokeWidth="11" />
      <g className="spin" stroke="#cfd6e4" strokeWidth="4"><path d="M0 -60 V60 M-60 0 H60 M-42 -42 L42 42 M-42 42 L42 -42" /></g>
      <circle r="9" fill="#14213d" />
    </g>
  );
}

function Bike() {
  return (
    <g>
      <Wheel x={200} /><Wheel x={436} />
      <g transform="translate(306 402)"><g className="spin"><path d="M0 0 L0 -30" stroke="#6b7284" strokeWidth="9" strokeLinecap="round" /><rect x="-16" y="-37" width="32" height="9" rx="4" fill="#14213d" /></g></g>
      <path d="M200 402 L262 288 L396 288 L306 402 Z M306 402 L254 268 M436 402 L388 250" fill="none" stroke="#e5383b" strokeWidth="13" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M228 264 h52" stroke="#14213d" strokeWidth="15" strokeLinecap="round" /><path d="M384 246 h32 q18 4 10 24" fill="none" stroke="#14213d" strokeWidth="11" strokeLinecap="round" />
      <g className="ride__leg"><path d="M262 250 L334 304 L310 384" fill="none" stroke="#e8d3a8" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" /><path d="M306 388 h34" stroke="#fff" strokeWidth="17" strokeLinecap="round" /></g>
      <path d="M262 246 L314 150" stroke="#2f9e8f" strokeWidth="62" strokeLinecap="round" />
      <path d="M318 158 L350 214 L402 242" fill="none" stroke="#e9b18a" strokeWidth="21" strokeLinecap="round" strokeLinejoin="round" /><path d="M318 158 L336 190" stroke="#237e72" strokeWidth="28" strokeLinecap="round" />
      <g transform="translate(212 -14)"><AvatarHead age="experto" /><path d="M76 66 q4 -50 54 -50 q48 2 48 48 q-50 -14 -102 2 z" fill="#ffd23f" stroke="#14213d" strokeWidth="5" /><path d="M108 24 l8 26 M134 20 l4 28" stroke="#14213d" strokeWidth="6" strokeLinecap="round" /></g>
    </g>
  );
}
