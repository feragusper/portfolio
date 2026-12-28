"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { CHAPTERS, type ChapterId } from "@/content/chapters";
import { useLang, useUi } from "@/lib/client";
import { href } from "@/lib/routes";
import Avatar from "./Avatar";

type Side = "work" | "life" | null;

function WorkRoom() {
  return (
    <svg viewBox="0 0 200 320" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <rect width="200" height="320" fill="#ffd23f" />
      <circle cx="140" cy="80" r="34" fill="#ff7b3d" />
      <path d="M0 230 L50 150 L90 210 L130 130 L200 240 V320 H0 Z" fill="#2f9e8f" />
      <g className="float"><path d="M30 92 l58 -16 l-20 34 l-10 -14 z" fill="#fff" /><path d="M88 76 l-30 20 l4 14 z" fill="#cfd6e4" /></g>
      <rect x="34" y="244" width="132" height="10" rx="4" fill="#7a4526" />
      <path d="M50 254 v66 M150 254 v66" stroke="#7a4526" strokeWidth="9" />
      <rect x="66" y="196" width="66" height="44" rx="5" fill="#14213d" />
      <path d="M78 210 h24 M78 220 h38 M78 230 h18" stroke="#6fe0c1" strokeWidth="4" strokeLinecap="round" />
      <rect x="58" y="238" width="82" height="7" rx="3" fill="#cfd6e4" />
    </svg>
  );
}

function LifeRoom() {
  return (
    <svg viewBox="0 0 200 320" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <rect width="200" height="320" fill="#6fe0c1" />
      <rect y="272" width="200" height="48" fill="#2f9e8f" />
      <path d="M28 190 h120 v90 h-120 z" fill="#14213d" />
      <path d="M20 224 h136 v18 h-136 z" fill="#fff" />
      <path d="M36 224 v11 M50 224 v11 M64 224 v11 M86 224 v11 M100 224 v11 M122 224 v11 M136 224 v11" stroke="#14213d" strokeWidth="7" />
      <g className="float" fill="#e5383b"><circle cx="60" cy="140" r="11" /><rect x="67" y="92" width="5" height="50" /><path d="M67 92 q26 4 20 28 q-4 -12 -20 -12 z" /></g>
      <g className="float float--late" fill="#ffd23f"><circle cx="128" cy="112" r="9" /><rect x="133" y="70" width="5" height="44" /></g>
    </svg>
  );
}

export default function Home() {
  const lang = useLang();
  const { home, nav } = useUi();
  const [age, setAge] = useState<ChapterId>("experto");
  const [near, setNear] = useState<Side>(null);
  const stage = useRef<HTMLElement>(null);

  const look = (x: number) => {
    const w = window.innerWidth;
    stage.current?.style.setProperty("--look", String(((x / w) * 2 - 1).toFixed(2)));
  };
  const approach = (side: Side) => ({
    onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType === "mouse") setNear(side); },
    onPointerLeave: () => setNear(null),
    onFocus: () => setNear(side),
    onBlur: () => setNear(null),
  });

  return (
    <main id="main" tabIndex={-1} ref={stage} className="home" data-near={near ?? "none"} onPointerMove={(e) => look(e.clientX)}>
      <div className="home__wall home__wall--work" aria-hidden />
      <div className="home__wall home__wall--life" aria-hidden />

      <h1 className="home__title">
        <span>{home.title[0]}</span>
        <span>{home.title[1]}</span>
      </h1>

      <Link href={href(lang, "work")} className="door door--work" data-umami-event="door" data-umami-event-door="work" {...approach("work")}>
        <span className="door__room"><WorkRoom /></span>
        <span className="door__leaf"><b>{home.work}</b><i aria-hidden /></span>
      </Link>

      <Link href={href(lang, "life")} className="door door--life" data-umami-event="door" data-umami-event-door="life" {...approach("life")}>
        <span className="door__room"><LifeRoom /></span>
        <span className="door__leaf"><b>{home.life}</b><i aria-hidden /></span>
      </Link>

      <Link href={href(lang, "contact")} className="home__letter" data-umami-event="door" data-umami-event-door="contact">
        <svg viewBox="0 0 60 42" aria-hidden><rect width="60" height="42" rx="5" fill="#fff" /><path d="M2 3 L30 25 L58 3" fill="none" stroke="#14213d" strokeWidth="4" strokeLinejoin="round" /><circle cx="30" cy="25" r="7" fill="#e5383b" /></svg>
        <span>{nav.contact}</span>
      </Link>

      <div className="home__floor" aria-hidden />
      <div className="home__avatar">
        <div className="home__turn">
          <Avatar key={age} age={age} className="pop" title={home.avatar} />
        </div>
      </div>

      <div className="ages" role="group" aria-label={home.ages}>
        {CHAPTERS.map((a) => (
          <button key={a.id} type="button" aria-pressed={age === a.id} onClick={() => setAge(a.id)}>
            <b>{a.name[lang]}</b><span>{a.from}</span>
          </button>
        ))}
      </div>
    </main>
  );
}
