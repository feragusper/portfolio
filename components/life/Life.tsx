"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ROOMS, type RoomId } from "@/content/life";
import { useLang, useUi } from "@/lib/client";
import Avatar from "../Avatar";
import Hallway from "./Hallway";
import Kitchen from "./Kitchen";
import Living from "./Living";
import Nursery from "./Nursery";
import Outside from "./Outside";
import Workshop from "./Workshop";

/** Window of each room in the front of the house, in floor plan order. */
const WINDOWS: { id: RoomId; wall: string; art: ReactNode }[] = [
  { id: "cuarto", wall: "#2a2f6e", art: <><circle cx="96" cy="18" r="9" fill="#ffd23f" /><path d="M34 34 v36 M86 34 v36 M34 46 h52 M34 62 h52 M47 46 v16 M60 46 v16 M73 46 v16" stroke="#ffd23f" strokeWidth="5" strokeLinecap="round" /></> },
  { id: "pasillo", wall: "#ff8fa3", art: <><rect x="18" y="14" width="50" height="34" fill="#2747d9" stroke="#fff6e0" strokeWidth="4" /><path d="M26 22 h12 l-4 9 h-6 z M44 22 h16 l-4 16 h-7 z" fill="#ffd23f" /><rect x="78" y="22" width="26" height="30" fill="#fff" stroke="#7a4526" strokeWidth="4" /><path d="M83 44 q8 -22 16 -12" stroke="#e5383b" strokeWidth="3" fill="none" /></> },
  { id: "living", wall: "#ff9d7a", art: <><rect x="26" y="26" width="68" height="44" rx="4" fill="#7a4526" /><rect x="22" y="44" width="76" height="13" fill="#fff" /><path d="M32 44 v8 M42 44 v8 M56 44 v8 M66 44 v8 M76 44 v8 M88 44 v8" stroke="#14213d" strokeWidth="5" /></> },
  { id: "cocina", wall: "#ffc247", art: <><path d="M28 46 h64 v24 h-64 z" fill="#c9643c" /><path d="M24 44 h72" stroke="#14213d" strokeWidth="6" strokeLinecap="round" /><path d="M42 70 q-4 -14 8 -20 q2 7 6 6 q0 -6 6 -10 q14 10 12 24 z" fill="#ff7b3d" /><path d="M40 38 h16 M64 38 h16" stroke="#8f4a2c" strokeWidth="9" strokeLinecap="round" /></> },
  { id: "taller", wall: "#6fe0c1", art: <><path d="M30 12 v28 M60 12 v24 M88 12 v22" stroke="#7a4526" strokeWidth="6" /><path d="M20 12 h20 v10 h-20 z" fill="#6b7284" /><path d="M54 32 h12 v14 h-12 z" fill="#e5383b" /><circle cx="88" cy="38" r="9" fill="#2747d9" /><path d="M14 60 h92 M24 60 v12 M96 60 v12" stroke="#14213d" strokeWidth="7" strokeLinecap="round" /></> },
  { id: "afuera", wall: "#5cc3f0", art: <><path d="M0 58 q30 -26 60 -6 q30 -22 60 0 v20 h-120 z" fill="#2f9e8f" /><circle cx="44" cy="54" r="13" fill="none" stroke="#14213d" strokeWidth="4" /><circle cx="80" cy="54" r="13" fill="none" stroke="#14213d" strokeWidth="4" /><path d="M44 54 l10 -18 h20 l-13 18 z M80 54 l-8 -26 h7" fill="none" stroke="#e5383b" strokeWidth="4" strokeLinejoin="round" /></> },
];

/** The room in the middle of the screen, or null at the front of the house. */
function useCurrentRoom() {
  const [current, setCurrent] = useState<RoomId | null>(null);
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id === "casa" ? null : (e.target.id as RoomId));
    }, { rootMargin: "-50% 0px -50% 0px" });
    for (const id of ["casa", ...ROOMS.map((r) => r.id)]) {
      const el = document.getElementById(id);
      if (el) seen.observe(el);
    }
    return () => seen.disconnect();
  }, []);
  return current;
}

/** The house: pick a window or scroll through the rooms. */
export default function Life() {
  const lang = useLang();
  const { life } = useUi();
  const current = useCurrentRoom();
  const name = (id: RoomId) => ROOMS.find((r) => r.id === id)!.name[lang];
  return (
    <main id="main" tabIndex={-1} className="life">
      <section id="casa" className="house" aria-labelledby="casa-title">
        <div className="house__grass" aria-hidden />
        <div className="house__copy">
          <h1 id="casa-title">{life.title}</h1>
          <p>{life.intro}</p>
        </div>
        <div className="house__avatar" aria-hidden><Avatar age="experto" /></div>
        <nav className="house__front" aria-label={life.house}>
          <svg viewBox="0 0 400 100" aria-hidden><path d="M310 60 v-52 h34 v70 z" fill="#7a3b2e" /><path d="M200 4 L396 100 H4 Z" fill="#e5383b" /><path d="M200 4 L396 100 H352 L200 26 L48 100 H4 Z" fill="#b9262b" /><circle cx="200" cy="68" r="17" fill="#ffd23f" stroke="#fff6e0" strokeWidth="6" /></svg>
          <div>
            {WINDOWS.map((w) => (
              <a key={w.id} href={`#${w.id}`} style={{ background: w.wall }} data-umami-event="room" data-umami-event-room={w.id}>
                <svg viewBox="0 0 120 72" preserveAspectRatio="xMidYMax meet" aria-hidden>{w.art}</svg>
                <b>{name(w.id)}</b>
              </a>
            ))}
          </div>
        </nav>
      </section>

      <Living />
      <Workshop />
      <Kitchen />
      <Outside />
      <Hallway />
      <Nursery />

      <nav className="route route--rooms" aria-label={life.rooms} data-on={current !== null}>
        <a href="#casa" aria-label={life.house}><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden><path d="M10 2 L19 10 h-3 v8 h-12 v-8 h-3 z" fill="currentColor" /></svg></a>
        {ROOMS.map((r) => (
          <a key={r.id} href={`#${r.id}`} className="route__stop" aria-current={current === r.id ? "location" : undefined}><i aria-hidden /><span>{r.name[lang]}</span></a>
        ))}
      </nav>
    </main>
  );
}
