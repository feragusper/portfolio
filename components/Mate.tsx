"use client";

import { useState } from "react";
import { useUi } from "@/lib/client";
import { play } from "./story/play";

const INK = "#14213d";

/** Argentine hospitality: one press, one mate. */
export default function Mate() {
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
