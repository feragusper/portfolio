"use client";

import { useState, type ReactNode } from "react";
import { PROJECTS, TOOLBOX_URL } from "@/content/projects";
import { useLang, useUi } from "@/lib/client";
import Avatar from "../Avatar";
import { play } from "../story/play";
import Room from "./Room";

const LINKS = ["live", "site", "code", "press"] as const;

/** Drawings by project name. A project without one gets the wrench. */
const TOOLS: Record<string, ReactNode> = {
  SmokeAnalytics: <><path d="M22 4 h16 l2 14 h-20 z M20 42 h20 l-2 14 h-16 z" fill="#2747d9" /><rect x="14" y="14" width="32" height="32" rx="10" fill="#14213d" /><path d="M20 36 v-6 M27 36 v-13 M34 36 v-9 M40 36 v-4" stroke="#6fe0c1" strokeWidth="4" strokeLinecap="round" /></>,
  "Calendar Insights": <><rect x="8" y="12" width="44" height="42" rx="5" fill="#fff" /><path d="M8 17 a5 5 0 0 1 5 -5 h34 a5 5 0 0 1 5 5 v8 h-44 z" fill="#e5383b" /><path d="M19 6 v10 M41 6 v10" stroke="#14213d" strokeWidth="5" strokeLinecap="round" /><path d="M15 32 h12 v6 h-12 z M15 42 h22 v6 h-22 z" fill="#2747d9" /><path d="M31 32 h14 v6 h-14 z" fill="#ffd23f" /></>,
  Labulog: <><path d="M38 38 l14 14" stroke="#7a4526" strokeWidth="9" strokeLinecap="round" /><circle cx="25" cy="25" r="19" fill="#14213d" /><circle cx="25" cy="25" r="13" fill="#8fe3dc" /><path d="M18 22 h14 v9 h-14 z M22 22 v-4 h6 v4" fill="none" stroke="#14213d" strokeWidth="3" strokeLinejoin="round" /></>,
  "Comidas Pérez Edelberg": <><path d="M10 26 h40 v18 a10 10 0 0 1 -10 10 h-20 a10 10 0 0 1 -10 -10 z" fill="#e5383b" /><path d="M2 32 h8 M50 32 h8" stroke="#14213d" strokeWidth="6" strokeLinecap="round" /><path d="M8 24 q22 -16 44 0 z" fill="#cfd6e4" /><circle cx="30" cy="12" r="4" fill="#14213d" /></>,
  Barrani: <><ellipse cx="29" cy="32" rx="21" ry="16" fill="#ff8fa3" /><path d="M14 42 v12 h7 v-8 M36 46 v8 h7 v-13" fill="#ff8fa3" /><path d="M16 18 l2 -8 l9 7 z" fill="#e5738a" /><rect x="4" y="29" width="9" height="11" rx="4" fill="#e5738a" /><circle cx="17" cy="28" r="2.4" fill="#14213d" /><path d="M27 20 h13" stroke="#14213d" strokeWidth="3.4" strokeLinecap="round" /><circle cx="34" cy="9" r="7" fill="#ffd23f" /></>,
  TuneVid: <><path d="M14 6 v14 a11 11 0 0 0 22 0 v-14 M25 31 v8 a12 12 0 0 0 24 0 v-5" fill="none" stroke="#14213d" strokeWidth="5" strokeLinecap="round" /><circle cx="49" cy="29" r="7" fill="#e5383b" /><circle cx="49" cy="29" r="3" fill="#fff" /></>,
  Harmonia: <><path d="M23 30 l-11 24" stroke="#14213d" strokeWidth="8" strokeLinecap="round" /><circle cx="32" cy="18" r="14" fill="#cfd6e4" /><path d="M20 12 q12 10 25 4 M20 22 q12 8 24 3 M28 5 q-3 14 2 27 M38 6 q-2 14 0 24" stroke="#6b7284" strokeWidth="2.4" fill="none" /><path d="M20 26 l10 8" stroke="#e5383b" strokeWidth="6" strokeLinecap="round" /></>,
  "Shared Bookmarks": <><path d="M10 6 h20 v44 l-10 -9 l-10 9 z" fill="#ff7b3d" /><path d="M30 12 h20 v44 l-10 -9 l-10 9 z" fill="#2f9e8f" /></>,
};
const WRENCH = <path d="M40 6 a13 13 0 0 0 -15 17 l-19 19 a6 6 0 0 0 9 9 l19 -19 a13 13 0 0 0 17 -15 l-9 7 l-8 -2 l-2 -8 z" fill="#6b7284" />;

export default function Workshop() {
  const lang = useLang();
  const { life } = useUi();
  const [picked, setPicked] = useState(0);
  return (
    <Room
      id="taller" wall="#6fe0c1" floor="#23786c"
      extra={
        <a className="toolbox" href={TOOLBOX_URL} target="_blank" rel="noopener noreferrer" data-umami-event="project-link" data-umami-event-project="Toolbox">
          <svg viewBox="0 0 120 84" aria-hidden><path d="M42 26 v-12 h36 v12" fill="none" stroke="#14213d" strokeWidth="9" strokeLinejoin="round" /><g className="toolbox__lid"><path d="M8 40 v-6 a10 10 0 0 1 10 -10 h84 a10 10 0 0 1 10 10 v6 z" fill="#e5383b" /></g><path d="M4 40 h112 v34 a8 8 0 0 1 -8 8 h-96 a8 8 0 0 1 -8 -8 z" fill="#c22a30" /><rect x="50" y="33" width="20" height="18" rx="4" fill="#ffd23f" /></svg>
          <b>{life.toolbox}</b>
        </a>
      }
    >
      <div className="pegs">
        <div className="pegs__fer" aria-hidden><Avatar age="experto" solo /></div>
        <div className="pegs__board" role="group" aria-label={life.tools}>
          {PROJECTS.map((p, i) => (
            <button key={p.name} type="button" aria-pressed={picked === i} onClick={() => { setPicked(i); play("workshop"); }}>
              <svg viewBox="0 0 60 60" aria-hidden>{TOOLS[p.name] ?? WRENCH}</svg>
              <span>{p.name}</span>
            </button>
          ))}
        </div>
        {/* Every project stays in the page so search engines find the links. */}
        <div className="pegs__bench">
          {PROJECTS.map((p, i) => {
            const links = LINKS.filter((k) => p.links[k]);
            return (
              <article key={p.name} hidden={picked !== i}>
                <h3>{p.name}</h3>
                <p>{p.tagline[lang]}</p>
                <div>
                  {links.map((k) => (
                    <a key={k} href={p.links[k]} target="_blank" rel="noopener noreferrer" aria-label={`${life.links[k]}: ${p.name}`} data-umami-event="project-link" data-umami-event-project={p.name} data-umami-event-type={k}>{life.links[k]}</a>
                  ))}
                  {links.length === 0 && <span>{life.private}</span>}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </Room>
  );
}
