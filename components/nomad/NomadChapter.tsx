"use client";

import {
  motion, useMotionValueEvent, useScroll, useSpring, useTransform, useVelocity,
} from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { STOPS, type Stop, type StopId } from "@/content/nomad";
import { CHAPTERS } from "@/content/chapters";
import { getProduct } from "@/content/products";
import { useCalm, useLang, useUi } from "@/lib/client";
import { href } from "@/lib/routes";
import { track } from "@/lib/umami";
import Avatar from "../Avatar";
import { Board, Building, Malaga, Table, Tv, Wallet } from "./toys";

const TOYS: Record<StopId, ComponentType> = {
  board: Board, tv: Tv, wallet: Wallet, table: Table, door: Building, home: Malaga,
};

const CHAPTER = CHAPTERS.find((c) => c.id === "nomada")!;
const LAST = STOPS.length - 1;
const AT = STOPS.map((_, i) => i);
// The trip is also one full day: morning, noon, afternoon, sunset, night, dawn.
const SKY = ["#8fe3dc", "#5cc3f0", "#ffd23f", "#ff8a4c", "#1d2a63", "#ffb59e"];
const GROUND = ["#ff7b3d", "#f2c14e", "#2f9e8f", "#a8324a", "#111a40", "#f2c14e"];
const TEXT = ["#14213d", "#14213d", "#14213d", "#14213d", "#fff6e0", "#14213d"];

// Each stop holds still for a while so its toy can be used without the world moving.
const HOLD = 0.055;
const IN: number[] = [];
const OUT: number[] = [];
STOPS.forEach((_, i) => {
  const c = i / LAST;
  if (i > 0) { IN.push(c - HOLD); OUT.push(i); }
  if (i < LAST) { IN.push(c + HOLD); OUT.push(i); }
});

function Postcard({ stop }: { stop: Stop }) {
  const lang = useLang();
  const { trip } = useUi();
  const ref = useRef<HTMLDialogElement>(null);
  if (!stop.card) return null;
  const { role, body, product } = stop.card;
  const { period, tags, link } = getProduct(product);
  return (
    <>
      <button type="button" className="card-open" onClick={() => ref.current?.showModal()} data-umami-event="postcard" data-umami-event-stop={stop.id}>
        {trip.postcard}
      </button>
      <dialog ref={ref} className="postcard" aria-label={stop.title[lang]} onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close(); }}>
        <div className="postcard__in">
          <p className="postcard__msg">{body[lang]}</p>
          <div className="postcard__to">
            <div className="postcard__stamp" aria-hidden><Avatar age="nomada" /></div>
            <h3>{stop.title[lang]}</h3>
            <p>{role[lang]}</p>
            <p>{period}</p>
            <p>{tags.join(", ")}</p>
            {link && <p><a href={link} target="_blank" rel="noopener noreferrer">Google Play</a></p>}
          </div>
          <button type="button" className="postcard__close" onClick={() => ref.current?.close()}>{trip.close}</button>
        </div>
      </dialog>
    </>
  );
}

function StopView({ stop, index, onEnter }: { stop: Stop; index: number; onEnter?: () => void }) {
  const lang = useLang();
  const { trip } = useUi();
  const Toy = TOYS[stop.id];
  const Heading = index === 0 ? "h1" : "h2";
  return (
    <section className={`stop stop--${stop.id}`} aria-label={stop.title[lang]} onFocusCapture={onEnter}>
      <div className="stop__copy">
        {index === 0 && <p className="stop__when">{CHAPTER.from} - {CHAPTER.to}</p>}
        <Heading>{stop.title[lang]}</Heading>
        <p>{stop.line[lang]}</p>
        <Postcard stop={stop} />
        {index === LAST && <Link href={href(lang, "home")} className="card-open">{trip.back}</Link>}
      </div>
      <div className="stop__toy"><Toy /></div>
    </section>
  );
}

function Hills() {
  return (
    <>
      <path d="M0 200 L120 70 L190 140 L290 30 L420 170 L520 90 L640 200 L760 110 L860 180 L980 60 L1110 190 L1200 200 V260 H0 Z" />
    </>
  );
}
function Town() {
  return (
    <path d="M0 260 V200 h60 v-60 h50 v30 h40 v-90 l20 -30 l20 30 v90 h70 q50 -70 100 0 h40 v-50 h60 v50 h50 v-110 h14 v-20 h10 v20 h14 v110 h80 q90 -90 180 0 h60 v-70 l35 -28 l35 28 v70 h60 v-40 h70 v40 h52 V260 H0 Z" />
  );
}

export default function NomadChapter() {
  const calm = useCalm();
  return calm ? <CalmTrip /> : <MovingTrip />;
}

/** Reduced motion: same stops and toys, stacked, no scroll-driven world. */
function CalmTrip() {
  return (
    <main className="calm">
      {STOPS.map((s, i) => (
        <div key={s.id} style={{ background: SKY[i], color: TEXT[i], "--ground": GROUND[i] } as React.CSSProperties} className="calm__scene">
          <StopView stop={s} index={i} />
        </div>
      ))}
    </main>
  );
}

function MovingTrip() {
  const lang = useLang();
  const { trip: copy } = useUi();
  const trip = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: trip, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.6 });
  const pos = useTransform(smooth, IN, OUT);

  const worldX = useTransform(pos, (p) => `${(-p / STOPS.length) * 100}%`);
  const hillsX = useTransform(pos, (p) => `${-p * 7}%`);
  const townX = useTransform(pos, (p) => `${-p * 12}%`);
  const sky = useTransform(pos, AT, SKY);
  const ground = useTransform(pos, AT, GROUND);
  const text = useTransform(pos, AT, TEXT);
  const sunX = useTransform(pos, [0, 3.6], ["53%", "61%"]);
  const sunY = useTransform(pos, [0, 1.3, 2.4, 3.7], ["34%", "10%", "18%", "88%"]);
  const moonY = useTransform(pos, [3.3, 4, 4.4, 5], ["90%", "13%", "13%", "-30%"]);
  const stars = useTransform(pos, [3.4, 4, 4.3, 4.8], [0, 1, 1, 0]);

  // Walk cycle: phase comes from distance, amplitude from speed, so feet stop when the world does.
  const speed = useVelocity(pos);
  const effort = useSpring(useTransform(speed, (v) => Math.min(1, Math.abs(v) * 2.2)), { stiffness: 160, damping: 24 });
  const step = useTransform(() => Math.sin(pos.get() * Math.PI * 2 * 3.5) * effort.get());
  const facing = useSpring(1, { stiffness: 260, damping: 26 });
  useMotionValueEvent(speed, "change", (v) => {
    if (v > 0.05) facing.set(1);
    else if (v < -0.05) facing.set(-1);
  });
  useMotionValueEvent(pos, "change", (p) => {
    const next = Math.round(p);
    if (next !== active) setActive(next);
  });

  // Report each stop once per visit, when the walk reaches it.
  const seen = useRef(new Set<StopId>());
  useEffect(() => {
    const { id } = STOPS[active];
    if (seen.current.has(id)) return;
    seen.current.add(id);
    track("section-view", { section: id });
  }, [active]);

  const goTo = (i: number) => {
    const el = trip.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (i / LAST) * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <main ref={trip} className="trip" style={{ height: `${STOPS.length * 125}vh` }}>
      <motion.div className="trip__view" style={{ backgroundColor: sky, color: text, "--ground": ground } as never}>
        <motion.div className="trip__stars" style={{ opacity: stars }} aria-hidden />
        <motion.div className="trip__sun" style={{ left: sunX, top: sunY }} aria-hidden />
        <motion.div className="trip__moon" style={{ top: moonY }} aria-hidden />
        <div className="trip__plane" aria-hidden>
          <svg viewBox="0 0 120 50"><path d="M8 26 q50 -16 104 0 q-50 12 -104 0z" fill="#fff" /><path d="M56 22 l-20 -20 h12 l28 20 z M56 30 l-20 18 h12 l28 -18 z M14 24 l-10 -14 h9 l12 13 z" fill="#e5383b" /></svg>
        </div>
        <motion.svg className="trip__far" style={{ x: hillsX }} viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden><Hills /></motion.svg>
        <motion.svg className="trip__mid" style={{ x: townX }} viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden><Town /></motion.svg>
        <div className="trip__ground" aria-hidden />

        <motion.div className="trip__world" style={{ x: worldX, width: `${STOPS.length * 100}%` }}>
          <div className="trip__road" aria-hidden />
          {STOPS.map((s, i) => (
            <StopView key={s.id} stop={s} index={i} onEnter={() => { if (i !== active) goTo(i); }} />
          ))}
        </motion.div>

        <motion.div className="trip__avatar" style={{ "--step": step, scaleX: facing } as never} aria-hidden>
          <Avatar age="nomada" />
        </motion.div>

        <nav className="route" aria-label={copy.stops}>
          {STOPS.map((s, i) => (
            <button key={s.id} type="button" aria-current={active === i ? "step" : undefined} onClick={() => goTo(i)}>
              <i aria-hidden /><span>{s.label[lang]}</span>
            </button>
          ))}
        </nav>
        <p className="trip__hint" data-on={active === 0} aria-hidden>{copy.hint}</p>
      </motion.div>
    </main>
  );
}
