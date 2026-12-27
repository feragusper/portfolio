"use client";

import Link from "next/link";
import { useState } from "react";
import { useLang, useUi } from "@/lib/client";
import { href } from "@/lib/routes";
import { play } from "../story/play";
import Room, { Fer } from "./Room";

/** Like in real life, it is never the first thing you try. */
const TRIES = 3;

export default function Nursery() {
  const lang = useLang();
  const { nursery, life } = useUi();
  const [tried, setTried] = useState<number[]>([]);
  const asleep = tried.length >= TRIES;
  const minutes = String(tried.length * 14).padStart(2, "0");
  return (
    <Room
      id="cuarto" wall="#2a2f6e" floor="#151a45" dark
      extra={<Link className="card-open" href={href(lang, "work")}>{life.work}</Link>}
    >
      <div className="crib" data-asleep={asleep}>
        <svg viewBox="0 0 640 520" aria-hidden>
          <rect x="396" y="40" width="190" height="170" rx="16" fill="#fff6e0" /><rect x="410" y="54" width="162" height="142" rx="6" fill="#11153f" /><circle cx="524" cy="100" r="26" fill="#ffd23f" /><circle cx="512" cy="93" r="23" fill="#11153f" /><g fill="#fff6e0"><circle cx="440" cy="82" r="3" /><circle cx="470" cy="130" r="3" /><circle cx="434" cy="166" r="3" /><circle cx="552" cy="160" r="3" /></g><path d="M491 54 v142 M410 125 h162" stroke="#fff6e0" strokeWidth="9" />
          <rect x="252" y="66" width="112" height="54" rx="10" fill="#14213d" stroke="#fff6e0" strokeWidth="6" /><text x="308" y="103" textAnchor="middle" fontSize="30" fontWeight="700" fill="#ff5d73" className="crib__clock">3:{minutes}</text>
          <Fer x={34} y={92} h={428} />
          <g className="crib__baby">
            <circle cx="430" cy="318" r="56" fill="#f2c3a0" /><circle cx="376" cy="322" r="11" fill="#f2c3a0" /><circle cx="484" cy="322" r="11" fill="#f2c3a0" />
            <path d="M380 298 q8 -40 50 -40 q42 0 50 40 q-24 -18 -50 -16 q-26 -2 -50 16 z" fill="#7a4e36" /><path d="M430 260 q-2 -18 14 -16" stroke="#7a4e36" strokeWidth="7" fill="none" strokeLinecap="round" />
            {asleep
              ? <path d="M400 322 q9 8 18 0 M442 322 q9 8 18 0 M422 344 q8 6 16 0" stroke="#2b1b1e" strokeWidth="5" fill="none" strokeLinecap="round" />
              : <><path d="M402 326 l16 -8 M458 326 l-16 -8" stroke="#2b1b1e" strokeWidth="5" strokeLinecap="round" /><ellipse cx="430" cy="350" rx="17" ry="14" fill="#8f2130" /><path className="tear" d="M398 336 q8 12 0 17 q-8 -5 0 -17 M462 336 q8 12 0 17 q-8 -5 0 -17" fill="#5cc3f0" /></>}
          </g>
          <path d="M300 392 h262 v66 h-262 z" fill="#6fe0c1" /><path d="M300 392 q32 24 65 0 q33 24 66 0 q33 24 66 0 q33 24 65 0 v16 h-262 z" fill="#fff" />
          <path d="M286 300 v220 M576 300 v220" stroke="#ffd23f" strokeWidth="18" strokeLinecap="round" /><path d="M286 372 h290 M286 474 h290" stroke="#ffd23f" strokeWidth="14" /><path d="M328 372 v102 M370 372 v102 M412 372 v102 M454 372 v102 M496 372 v102 M538 372 v102" stroke="#ffd23f" strokeWidth="9" />
          {asleep
            ? <g className="float" fill="#ffd23f" fontWeight="800"><text x="492" y="286" fontSize="34">z</text><text x="516" y="256" fontSize="46">z</text><text x="548" y="222" fontSize="60">z</text></g>
            : <path className="wail" d="M506 300 l24 -12 M512 324 h28 M506 348 l24 12 M354 300 l-24 -12 M348 324 h-28 M354 348 l-24 12" stroke="#ff5d73" strokeWidth="8" strokeLinecap="round" />}
        </svg>
      </div>
      <p className="toy__tag crib__say" role="status">{asleep ? nursery.asleep : tried.length ? `${nursery.nope} ${nursery.crying}` : nursery.crying}</p>
      <div className="room__controls">
        {asleep
          ? <button type="button" className="press" onClick={() => setTried([])}>{nursery.again}</button>
          : (
            <div className="chips" role="group" aria-label={nursery.group}>
              {nursery.tricks.map((t, i) => <button key={t} type="button" disabled={tried.includes(i)} onClick={() => { setTried([...tried, i]); play("nursery"); }}>{t}</button>)}
            </div>
          )}
      </div>
    </Room>
  );
}
