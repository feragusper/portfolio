"use client";

import { motion, useTransform } from "framer-motion";
import { useState } from "react";
import { getChapter } from "@/content/chapters";
import { NOMADA_STOPS, type NomadaStop } from "@/content/stops-nomada";
import { useLang, useUi } from "@/lib/client";
import { CREAM, INK, type BackdropProps, type ChapterScene } from "./Trip";
import { play } from "./play";


/* ── The laptop that takes off ────────────────────────── */
function Laptop() {
  const { toys } = useUi();
  const [trips, setTrips] = useState(0);
  return (
    <div className="toy laptop">
      <div className="laptop__screen">
        <code>{"fun main() {"}<br />&nbsp;&nbsp;{toys.travel}<br />{"}"}</code>
        <output>{trips > 0 && `> ${toys.output}`}</output>
      </div>
      <div className="laptop__base" aria-hidden />
      {trips > 0 && <div key={trips} className="laptop__plane" aria-hidden><Plane /></div>}
      <button type="button" className="press" onClick={() => { setTrips(trips + 1); play("laptop"); }}>{toys.run}</button>
    </div>
  );
}

function Plane() {
  return <svg viewBox="0 0 120 50"><path d="M8 26 q50 -16 104 0 q-50 12 -104 0z" fill="#fff" /><path d="M56 22 l-20 -20 h12 l28 20 z M56 30 l-20 18 h12 l28 -18 z M14 24 l-10 -14 h9 l12 13 z" fill="#e5383b" /></svg>;
}

/* ── Giant TV ─────────────────────────────────────────── */
/* Same order as toys.channels in content/ui.ts. */
const CHANNELS = [
    <svg key="space" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice"><rect width="160" height="90" fill="#14213d" />
        <g fill="#fff"><circle cx="20" cy="18" r="1.4" /><circle cx="52" cy="70" r="1" /><circle cx="134" cy="16" r="1.6" /><circle cx="146" cy="62" r="1" /><circle cx="36" cy="44" r="1" /></g>
        <g className="tv-spin"><circle cx="82" cy="46" r="23" fill="#ff7b3d" /><path d="M60 40 q22 9 44 0 M61 54 q20 8 42 0" stroke="#ffd23f" strokeWidth="4" fill="none" /></g>
        <ellipse cx="82" cy="46" rx="42" ry="9" fill="none" stroke="#6fe0c1" strokeWidth="4" transform="rotate(-16 82 46)" strokeDasharray="100 30" /></svg>,
    <svg key="aircraft" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice"><rect width="160" height="90" fill="#5cc3f0" />
        <g fill="#fff" className="tv-drift"><ellipse cx="34" cy="66" rx="24" ry="8" /><ellipse cx="128" cy="24" rx="20" ry="7" /></g>
        <g className="float"><path d="M34 48 q50 -20 96 -2 q-40 14 -96 2 z" fill="#e5383b" /><path d="M72 28 h20 l6 32 h-14 z" fill="#ffd23f" /><path d="M34 48 l-8 -16 h10 l10 13 z" fill="#ffd23f" /><rect x="129" y="30" width="3" height="32" rx="1.5" fill="#14213d" /></g></svg>,
    <svg key="wildlife" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice"><rect width="160" height="90" fill="#ffd23f" /><circle cx="122" cy="34" r="18" fill="#ff7b3d" /><rect y="70" width="160" height="20" fill="#2f9e8f" />
        <g className="tv-walk" fill="#27406f"><rect x="42" y="30" width="56" height="34" rx="16" /><circle cx="102" cy="36" r="15" /><path d="M112 38 q12 8 8 28" stroke="#27406f" strokeWidth="7" fill="none" strokeLinecap="round" /><rect x="48" y="56" width="10" height="20" /><rect x="80" y="56" width="10" height="20" /><ellipse cx="96" cy="36" rx="8" ry="11" fill="#3f5fa8" /><circle cx="108" cy="33" r="1.8" fill="#fff" /></g></svg>,
];

function Tv() {
  const { toys } = useUi();
  const [channel, setChannel] = useState(0);
  const next = () => { setChannel((channel + 1) % CHANNELS.length); play("tv"); };
  return (
    <div className="toy tv">
      <div className="tv__antenna" aria-hidden />
      <div className="tv__box">
        <div key={channel} className="tv__screen" aria-hidden>{CHANNELS[channel]}</div>
        <div className="tv__side" aria-hidden><i style={{ rotate: `${channel * 120}deg` }} /><i /><u /><u /><u /></div>
      </div>
      <div className="tv__legs" aria-hidden />
      <button type="button" className="press" onClick={next}>
        {toys.channel}<span aria-live="polite">: {toys.channels[channel]}</span>
      </button>
    </div>
  );
}

/* ── Fingerprint payment ──────────────────────────────── */
function Wallet() {
  const { toys } = useUi();
  const [paid, setPaid] = useState(0);
  return (
    <div className="toy wallet">
      <div className="wallet__phone">
        <span className="wallet__label" role="status">
          {paid ? toys.paid : toys.coffee}
        </span>
        <svg viewBox="0 0 60 50" className="wallet__cup" aria-hidden><path d="M10 14 h32 v18 a12 12 0 0 1 -12 12 h-8 a12 12 0 0 1 -12 -12 z" fill="#fff" /><path d="M42 18 h5 a6 6 0 0 1 0 14 h-6" fill="none" stroke="#fff" strokeWidth="4" /><path d="M20 9 q-3 -4 0 -7 M30 9 q-3 -4 0 -7" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" /></svg>
        <button
          type="button" className="wallet__finger" aria-label={toys.pay}
          onClick={() => { setPaid(paid + 1); play("wallet"); }}
        >
          <svg viewBox="0 0 48 48" aria-hidden fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M10 30 v-6 a14 14 0 0 1 28 0 v5 M16 36 v-12 a8 8 0 0 1 16 0 v10 M24 24 v16 M12 14 a17 17 0 0 1 24 0" /></svg>
        </button>
        {paid > 0 && (
          <span key={paid} className="wallet__coins" aria-hidden>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}
          </span>
        )}
      </div>
    </div>
  );
}

/* ── Restaurant booking ───────────────────────────────── */
function Table() {
  const { toys } = useUi();
  const [slot, setSlot] = useState<string | null>(null);
  return (
    <div className="toy diner" data-set={slot !== null}>
      <svg viewBox="0 0 420 330" className="diner__art" aria-hidden>
        <path d="M10 40 Q110 96 210 44 T410 40" fill="none" stroke="#14213d" strokeWidth="3" />
        {[40, 88, 136, 184, 236, 284, 332, 380].map((x, i) => (
          <circle key={x} className="bulb" cx={x} cy={[54, 72, 74, 60, 40, 28, 28, 38][i]} r="8" style={{ transitionDelay: `${i * 70}ms` }} />
        ))}
        <path d="M22 40 V330 M398 40 V330" stroke="#14213d" strokeWidth="7" />
        <g className="diner__chair"><path d="M70 190 v138 M70 252 h54 v76" stroke="#27406f" strokeWidth="9" fill="none" strokeLinejoin="round" /></g>
        <path d="M206 226 V322 M166 326 h80" stroke="#14213d" strokeWidth="10" strokeLinecap="round" />
        <path d="M106 214 h204 l-12 46 q-14 10 -26 0 q-14 10 -28 0 q-14 10 -28 0 q-14 10 -28 0 q-14 10 -28 0 q-12 8 -28 0 z" fill="#fff" />
        <path d="M106 214 h204 l-3 12 h-198 z" fill="#e5383b" />
        <g className="diner__food">
          <ellipse cx="176" cy="211" rx="40" ry="7" fill="#cfd6e4" />
          <path d="M146 208 a30 24 0 0 1 60 0 z" fill="#f7b928" />
          <path d="M156 200 q8 -10 16 0 M176 198 q8 -10 16 0" stroke="#e5383b" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M252 168 h28 q0 24 -14 24 q-14 0 -14 -24 z M266 192 v18 M256 212 h20" fill="#a01f3c" stroke="#a01f3c" strokeWidth="4" />
          <rect x="222" y="176" width="9" height="36" fill="#fff" /><path className="flame" d="M226 156 q8 12 0 19 q-8 -7 0 -19 z" fill="#ffd23f" />
        </g>
      </svg>
      <div className="chips" role="group" aria-label={toys.pickTime}>
        {["20:30", "21:00", "22:15"].map((s) => (
          <button key={s} type="button" aria-pressed={slot === s} onClick={() => { setSlot(slot === s ? null : s); play("table"); }}>{s}</button>
        ))}
      </div>
      <p className="diner__ok" role="status">
        {slot && toys.booked + slot}
      </p>
    </div>
  );
}

/* ── Smart building ───────────────────────────────────── */
function Building() {
  const { toys } = useUi();
  const [open, setOpen] = useState(false);
  return (
    <div className="toy building" data-open={open}>
      <div className="building__body">
        <div className="building__windows" aria-hidden>
          {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ transitionDelay: `${((i * 5) % 12) * 70}ms` }} />)}
        </div>
        <div className="building__entry">
          <div className="building__inside" aria-hidden>
            <svg viewBox="0 0 60 60"><path d="M14 58 q-4 -26 10 -28 l-2 -14 l8 6 h8 l8 -6 l-1 18 q8 6 4 24 z" fill="#14213d" /><circle cx="30" cy="28" r="2" fill="#ffd23f" /><circle cx="40" cy="28" r="2" fill="#ffd23f" /><path className="tail" d="M14 56 q-12 -4 -8 -18" stroke="#14213d" strokeWidth="5" fill="none" strokeLinecap="round" /></svg>
          </div>
          <div className="building__leaf" aria-hidden />
          <button type="button" className="building__intercom" aria-pressed={open} onClick={() => { setOpen(!open); play("door"); }}>
            <i aria-hidden /><span>{open ? toys.close : toys.open}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Málaga ───────────────────────────────────────────── */
function Malaga() {
  const lang = useLang();
  const { toys } = useUi();
  return (
    <div className="toy malaga">
      <svg viewBox="0 0 420 340" aria-hidden>
        <path d="M250 340 V150 h140 v190 z" fill="#fff" /><path d="M238 152 L320 96 L402 152 z" fill="#e5383b" />
        <path d="M296 340 v-74 a24 24 0 0 1 48 0 v74 z" fill="#27406f" />
        <rect x="270" y="176" width="34" height="40" rx="4" fill="#5cc3f0" /><rect x="336" y="176" width="34" height="40" rx="4" fill="#5cc3f0" />
        <path d="M266 220 h42 M332 220 h42" stroke="#2f9e8f" strokeWidth="9" /><g fill="#ff5d73"><circle cx="274" cy="214" r="6" /><circle cx="288" cy="211" r="6" /><circle cx="300" cy="214" r="6" /><circle cx="342" cy="213" r="6" /><circle cx="358" cy="211" r="6" /></g>
        <path d="M212 340 q10 -110 -6 -190" stroke="#7a4526" strokeWidth="13" fill="none" />
        <g className="palm" fill="#1f7a5c"><path d="M206 150 q-60 -40 -96 14 q56 -14 96 -14z" /><path d="M206 150 q-34 -72 -84 -52 q54 12 84 52z" /><path d="M206 150 q10 -74 66 -62 q-46 16 -66 62z" /><path d="M206 150 q50 -30 82 18 q-44 -16 -82 -18z" /></g>
        <path d="M60 340 v-120" stroke="#7a4526" strokeWidth="9" /><path d="M10 206 h96 l18 20 l-18 20 h-96 z" fill="#ffd23f" />
        <text x="61" y="232" textAnchor="middle" fontSize="17" fill="#14213d" className="sign-text">MÁLAGA</text>
      </svg>
      <a href="#experto" className="malaga__next">{toys.next + getChapter("experto").name[lang]}</a>
    </div>
  );
}

/** The trip is also one full day: morning, noon, afternoon, sunset, night, dawn. */
function Backdrop({ pos }: BackdropProps) {
  const farX = useTransform(pos, (p) => `${-p * 7}%`);
  const midX = useTransform(pos, (p) => `${-p * 12}%`);
  const sunX = useTransform(pos, [0, 3.6], ["53%", "61%"]);
  const sunY = useTransform(pos, [0, 1.3, 2.4, 3.7], ["34%", "10%", "18%", "88%"]);
  const moonY = useTransform(pos, [3.3, 4, 4.4, 5], ["90%", "13%", "13%", "-30%"]);
  const stars = useTransform(pos, [3.4, 4, 4.3, 4.8], [0, 1, 1, 0]);
  return (
    <div aria-hidden>
      <motion.div className="trip__stars" style={{ opacity: stars }} />
      <motion.div className="trip__sun" style={{ left: sunX, top: sunY }} />
      <motion.div className="trip__moon" style={{ top: moonY }} />
      <div className="trip__plane"><Plane /></div>
      <motion.svg className="trip__far" style={{ x: farX }} viewBox="0 0 1200 260" preserveAspectRatio="none">
        <path d="M0 200 L120 70 L190 140 L290 30 L420 170 L520 90 L640 200 L760 110 L860 180 L980 60 L1110 190 L1200 200 V260 H0 Z" />
      </motion.svg>
      <motion.svg className="trip__mid" style={{ x: midX }} viewBox="0 0 1200 260" preserveAspectRatio="none">
        <path d="M0 260 V200 h60 v-60 h50 v30 h40 v-90 l20 -30 l20 30 v90 h70 q50 -70 100 0 h40 v-50 h60 v50 h50 v-110 h14 v-20 h10 v20 h14 v110 h80 q90 -90 180 0 h60 v-70 l35 -28 l35 28 v70 h60 v-40 h70 v40 h52 V260 H0 Z" />
      </motion.svg>
    </div>
  );
}

export const NOMADA: ChapterScene<NomadaStop> = {
  id: "nomada",
  stops: NOMADA_STOPS,
  toys: { laptop: Laptop, tv: Tv, wallet: Wallet, table: Table, door: Building, home: Malaga },
  sky: ["#8fe3dc", "#5cc3f0", "#ffd23f", "#ff8a4c", "#1d2a63", "#ffb59e"],
  ground: ["#ff7b3d", "#f2c14e", "#2f9e8f", "#a8324a", "#111a40", "#f2c14e"],
  text: [INK, INK, INK, INK, CREAM, INK],
  Backdrop,
};
