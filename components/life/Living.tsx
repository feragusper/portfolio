"use client";

import { useInView } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent as KeyEvent } from "react";
import { MUSIC } from "@/content/life";
import { useLang, useUi } from "@/lib/client";
import { play } from "../story/play";
import { playNotes, TUNES, voicing, wakeSound, type Style } from "./music";
import Room, { Fer } from "./Room";

const FIRST = 60;
/** Computer keys, one per piano key from middle C up. */
const LETTERS = "awsedftgyhujkolp;'";
const BLACK = [1, 3, 6, 8, 10];
const isBlack = (midi: number) => BLACK.includes(midi % 12);
const KEYS = Array.from(LETTERS, (letter, i) => ({ midi: FIRST + i, letter }));
const WHITES = KEYS.filter((k) => !isBlack(k.midi)).length;
/** Left edge of each key, in white key widths. */
const place = (midi: number) => {
  const before = KEYS.filter((k) => k.midi < midi && !isBlack(k.midi)).length;
  return isBlack(midi) ? before - 0.32 : before;
};

const LOOK: Record<Style, { wall: string; floor: string; case: string; dark: boolean }> = {
  classical: { wall: "#ff9d7a", floor: "#7a3b2e", case: "#7a4526", dark: false },
  jazz: { wall: "#2b2f8f", floor: "#161a4d", case: "#e5383b", dark: true },
  tango: { wall: "#a3203a", floor: "#3d0f1e", case: "#14213d", dark: true },
};
const STYLES: Style[] = ["classical", "jazz", "tango"];

type Rising = { id: number; left: number };

export default function Living() {
  const lang = useLang();
  const { piano } = useUi();
  const [style, setStyle] = useState<Style>("classical");
  const [sound, setSound] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [lit, setLit] = useState<number[]>([]);
  const [rising, setRising] = useState<Rising[]>([]);
  const [memory, setMemory] = useState(MUSIC.length - 1);
  const scene = useRef<HTMLDivElement>(null);
  const live = useInView(scene, { amount: 0.4 });
  const timers = useRef<number[]>([]);
  const count = useRef(0);
  /** Key under the pressed pointer, so sliding plays each key once. */
  const held = useRef<number | null>(null);

  const strike = useCallback((midis: number[], seconds: number) => {
    if (sound) playNotes(midis, seconds, style);
    setLit((now) => [...now, ...midis]);
    window.setTimeout(() => setLit((now) => {
      const left = [...now];
      for (const m of midis) left.splice(left.indexOf(m), 1);
      return left;
    }), 240);
    const top = Math.max(...midis);
    const id = count.current++;
    setRising((now) => [...now.slice(-9), { id, left: Math.min(98, Math.max(2, ((place(Math.min(top, FIRST + KEYS.length - 1)) + 0.5) / WHITES) * 100)) }]);
  }, [sound, style]);

  const stop = useCallback(() => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
    setPlaying(false);
  }, []);

  // Leaving the room, or changing how it sounds, ends the tune.
  useEffect(() => stop, [stop, live, style, sound]);

  const demo = () => {
    if (playing) return stop();
    play("piano-demo");
    const { beat, notes } = TUNES[style];
    setPlaying(true);
    timers.current = notes.map(([at, midis, beats]) => window.setTimeout(() => strike(midis, Math.max(0.35, beats * beat * 1.3)), at * beat * 1000));
    const end = Math.max(...notes.map(([at, , beats]) => at + beats));
    timers.current.push(window.setTimeout(() => setPlaying(false), end * beat * 1000));
  };

  const press = useCallback((midi: number) => {
    strike(voicing(midi, style), style === "tango" ? 0.5 : 1.4);
  }, [strike, style]);

  // Letters play while the piano is on screen.
  useEffect(() => {
    if (!live) return;
    const down = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const key = KEYS.find((k) => k.letter === e.key.toLowerCase());
      if (key) press(key.midi);
    };
    window.addEventListener("keydown", down);
    return () => window.removeEventListener("keydown", down);
  }, [live, press]);

  useEffect(() => {
    const release = () => { held.current = null; };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    return () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, []);

  // One tab stop for the whole keyboard; arrows move between keys.
  const move = (e: KeyEvent<HTMLDivElement>) => {
    const by = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!by) return;
    e.preventDefault();
    const all = [...e.currentTarget.querySelectorAll("button")];
    all[(all.indexOf(e.target as HTMLButtonElement) + by + all.length) % all.length]?.focus();
  };

  const look = LOOK[style];
  return (
    <Room
      id="living" wall={look.wall} floor={look.floor} dark={look.dark}
      extra={
        <div className="memories">
          <div role="group" aria-label={piano.story}>
            {MUSIC.map((m, i) => (
              <button key={m.id} type="button" aria-pressed={memory === i} aria-label={m.when[lang]} onClick={() => { setMemory(i); play(`music-${m.id}`); }}>
                <svg viewBox="0 0 60 60" aria-hidden>{PICTURES[m.id]}</svg>
              </button>
            ))}
          </div>
          <p role="status"><b>{MUSIC[memory].when[lang]}.</b> {MUSIC[memory].text[lang]}</p>
        </div>
      }
    >
      <div ref={scene} className="piano">
        <svg viewBox="0 0 640 520" aria-hidden>
          {DECOR[style]}
          <g className={playing ? "piano__fer piano__fer--on" : "piano__fer"}><Fer x={226} y={6} h={410} /></g>
          <path d="M70 440 v80 M570 440 v80" stroke="#14213d" strokeWidth="18" strokeLinecap="round" />
          <rect x="14" y="244" width="612" height="206" rx="16" fill={look.case} />
          <rect x="24" y="256" width="592" height="16" rx="8" fill="#fff" opacity=".25" />
        </svg>
        <div className="piano__notes" aria-hidden>
          {rising.map((r) => <i key={r.id} style={{ left: `${r.left}%` }}>{r.id % 3 ? "♪" : "♫"}</i>)}
        </div>
        <div className="piano__keys" role="group" aria-label={piano.keys} onKeyDown={move}>
          {KEYS.map(({ midi, letter }, i) => (
            <button
              key={midi} type="button" tabIndex={i ? -1 : 0} data-black={isBlack(midi)} data-lit={lit.includes(midi)}
              aria-label={piano.notes[midi % 12]}
              style={{ left: `${(place(midi) / WHITES) * 100}%`, width: `${((isBlack(midi) ? 0.64 : 1) / WHITES) * 100}%` }}
              onPointerDown={(e) => { e.currentTarget.releasePointerCapture(e.pointerId); held.current = midi; press(midi); }}
              onPointerEnter={() => { if (held.current !== null && held.current !== midi) { held.current = midi; press(midi); } }}
              onClick={(e) => { if (e.detail === 0) press(midi); }}
            >
              <span aria-hidden>{letter}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="room__controls">
        <button type="button" className="press" aria-pressed={sound} onClick={() => { wakeSound(); setSound(!sound); play("piano-sound"); }}>{sound ? piano.soundOff : piano.soundOn}</button>
        <div className="chips" role="group" aria-label={piano.styleGroup}>
          {STYLES.map((s) => <button key={s} type="button" aria-pressed={style === s} onClick={() => { setStyle(s); play(`piano-${s}`); }}>{piano.styles[s]}</button>)}
        </div>
        <div className="chips"><button type="button" onClick={demo}>{playing ? piano.stop : piano.demo}</button></div>
      </div>
    </Room>
  );
}

const PICTURES = {
  lessons: <><rect width="60" height="60" fill="#6fe0c1" /><path d="M20 50 l6 -38 h8 l6 38 z" fill="#7a4526" /><path d="M30 44 l9 -26" stroke="#14213d" strokeWidth="3" strokeLinecap="round" /><circle cx="35" cy="29" r="4" fill="#ffd23f" /></>,
  band: <><rect width="60" height="60" fill="#8c5bd6" /><g transform="rotate(38 30 34)"><rect x="27" y="4" width="6" height="30" fill="#7a4526" /><rect x="25" y="1" width="10" height="7" rx="2" fill="#14213d" /><path d="M30 32 c13 -4 14 8 9 11 c7 6 0 15 -9 14 c-9 1 -16 -8 -9 -14 c-5 -3 -4 -15 9 -11 z" fill="#e5383b" /><circle cx="30" cy="45" r="4" fill="#14213d" /></g></>,
  tour: <><rect width="60" height="60" fill="#5cc3f0" /><rect y="46" width="60" height="14" fill="#2f9e8f" /><path d="M8 22 q0 -5 5 -5 h27 q5 0 8 6 l5 11 v12 h-45 z" fill="#ffd23f" /><path d="M39 21 h3 q3 0 5 4 l3 8 h-11 z M13 21 h9 v9 h-9 z M26 21 h9 v9 h-9 z" fill="#14213d" /><circle cx="19" cy="47" r="6" fill="#14213d" /><circle cx="43" cy="47" r="6" fill="#14213d" /></>,
  duo: <><rect width="60" height="60" fill="#ffd23f" /><rect x="6" y="36" width="24" height="7" fill="#14213d" /><path d="M9 43 v13 M27 43 v13" stroke="#14213d" strokeWidth="3" /><path d="M8 36 h20 v-4 h-20 z" fill="#fff" /><path d="M46 56 v-28" stroke="#14213d" strokeWidth="3" /><path d="M39 56 h14" stroke="#14213d" strokeWidth="3" strokeLinecap="round" /><rect x="40" y="12" width="12" height="18" rx="6" fill="#e5383b" /><path d="M20 8 l2.4 6 l6 2.4 l-6 2.4 l-2.4 6 l-2.4 -6 l-6 -2.4 l6 -2.4 z" fill="#2747d9" /></>,
};

const DECOR: Record<Style, React.ReactNode> = {
  classical: (
    <g>
      <rect x="452" y="20" width="150" height="190" rx="75" fill="#fff" /><rect x="464" y="32" width="126" height="166" rx="63" fill="#8fe3dc" /><path d="M464 160 q40 -50 70 -10 q30 -30 56 10 v0 q-6 38 -63 38 q-57 0 -63 -38 z" fill="#2f9e8f" /><path d="M527 32 v166" stroke="#fff" strokeWidth="8" />
      <path d="M96 244 v-70 M60 170 q0 30 36 30 q36 0 36 -30" fill="none" stroke="#f7b928" strokeWidth="9" strokeLinecap="round" />
      {[60, 96, 132].map((x) => <g key={x}><rect x={x - 6} y="128" width="12" height="42" fill="#fff6e0" /><path className="candle" d={`M${x} 98 q12 16 0 28 q-12 -12 0 -28`} fill="#ffd23f" /></g>)}
    </g>
  ),
  jazz: (
    <g>
      <circle cx="540" cy="86" r="52" fill="#ffd23f" /><circle cx="518" cy="74" r="48" fill="#2b2f8f" />
      <g className="neon" fill="none" stroke="#ff5d73" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"><path d="M70 90 v52 q0 22 -22 22 M96 164 l18 -74 l18 74 M103 140 h22" /><path d="M150 90 h32 l-32 74 h32 M200 90 h26 l-26 74 h26" stroke="#6fe0c1" /></g>
    </g>
  ),
  tango: (
    <g>
      <path d="M96 244 v-170 q0 -30 30 -30 h14" fill="none" stroke="#14213d" strokeWidth="12" strokeLinecap="round" /><path d="M122 50 h42 l-8 48 h-26 z" fill="#ffd23f" /><path d="M116 50 h54 l-12 -16 h-30 z" fill="#14213d" /><path d="M130 98 h26 l60 146 h-150 z" fill="#ffd23f" opacity=".2" />
      <g className="bandoneon"><rect x="462" y="116" width="30" height="96" rx="6" fill="#14213d" /><path d="M492 122 l12 -8 l12 8 l12 -8 l12 8 l12 -8 l12 8 v84 l-12 8 l-12 -8 l-12 8 l-12 -8 l-12 8 l-12 -8 z" fill="#fff6e0" /><path d="M504 114 v100 M528 114 v100 M552 114 v100" stroke="#a3203a" strokeWidth="4" /><rect x="564" y="116" width="30" height="96" rx="6" fill="#14213d" /><g fill="#ffd23f"><circle cx="477" cy="140" r="4" /><circle cx="477" cy="160" r="4" /><circle cx="477" cy="180" r="4" /><circle cx="579" cy="140" r="4" /><circle cx="579" cy="160" r="4" /><circle cx="579" cy="180" r="4" /></g></g>
    </g>
  ),
};
