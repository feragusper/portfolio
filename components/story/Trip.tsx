"use client";

import {
  motion, useInView, useMotionValueEvent, useScroll, useSpring, useTransform, useVelocity,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState, type ComponentType, type CSSProperties, type RefObject } from "react";
import { CHAPTERS, getChapter, type ChapterId } from "@/content/chapters";
import { EXPERIENCE } from "@/content/experience";
import { getProduct } from "@/content/products";
import type { Card, Stop } from "@/content/stop";
import { useLang, useUi } from "@/lib/client";
import { track } from "@/lib/umami";
import Avatar from "../Avatar";

export type BackdropProps = { pos: MotionValue<number> };

/** Everything that makes one chapter different from another. Color lists have one entry per stop. */
export type ChapterScene<Id extends string = string> = {
  id: ChapterId;
  stops: Stop<Id>[];
  toys: Record<Id, ComponentType>;
  sky: string[];
  ground: string[];
  text: string[];
  Backdrop: ComponentType<BackdropProps>;
};

/** Scroll distance per stop, and the extra tail in which the next scene opens on top. */
const STOP_VH = 125;
const TAIL_VH = 100;

/** Where the avatar stands; scenes open as a circle from here. */
const IRIS = "36% 64%";

/**
 * Opens a scene over the previous one while that one is still pinned.
 * The section is still scrolling up at that point, so `y` cancels it and the scene looks fixed.
 */
export function useIris(section: RefObject<HTMLElement | null>, first = false) {
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "start start"] });
  const clipPath = useTransform(scrollYProgress, (v) => (first || v >= 1 ? "none" : `circle(${(v * 150).toFixed(2)}% at ${IRIS})`));
  const y = useTransform(scrollYProgress, (v) => (first ? "0svh" : `${(v - 1) * 100}svh`));
  return { clipPath, y };
}

export const INK = "#14213d";
export const CREAM = "#fff6e0";

function describe({ source, when, tags }: Card, lang: "es" | "en") {
  const from = !source ? undefined
    : "product" in source ? getProduct(source.product)
    : EXPERIENCE.find((j) => j.id === source.job)!;
  return {
    period: when?.[lang] ?? (from && ("period" in from ? from.period : `${from.from.slice(3)} - ${from.to?.slice(3)}`)),
    tags: tags ?? from?.tags ?? [],
    link: from && "link" in from ? from.link : undefined,
  };
}

type Project = { stop: Stop; go: () => void };

/** With `projects`, the card is the overview of a whole stage and each project is a way in. */
function Postcard({ card, id, name, chapter, projects }: { card: Card; id: string; name: string; chapter: ChapterId; projects?: Project[] }) {
  const lang = useLang();
  const { trip } = useUi();
  const ref = useRef<HTMLDialogElement>(null);
  const { period, tags, link } = describe(card, lang);
  return (
    <>
      <button type="button" className="card-open" onClick={() => ref.current?.showModal()} data-umami-event="postcard" data-umami-event-stop={id}>
        {projects ? trip.whole : trip.cards[chapter]}
      </button>
      <dialog ref={ref} className="postcard" aria-label={name} onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close(); }}>
        <div className="postcard__in">
          <div>
            <p className="postcard__msg">{card.body[lang]}</p>
            {card.mine && (
              <div className="postcard__mine">
                <h5>{trip.mine}</h5>
                <p>{card.mine[lang]}</p>
              </div>
            )}
            {projects && (
              <ul className="postcard__projects" aria-label={trip.projects}>
                {projects.map(({ stop, go }) => (
                  <li key={stop.id}>
                    <button type="button" onClick={() => { ref.current?.close(); go(); }}>
                      <b>{stop.title?.[lang] ?? stop.label[lang]}</b><span>{stop.card?.role[lang]}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="postcard__to">
            <div className="postcard__stamp" aria-hidden><Avatar age={chapter} solo /></div>
            <h4>{name}</h4>
            <p className="postcard__fact"><RoleIcon /><span className="sr-only">{trip.role}: </span><span>{card.role[lang]}</span></p>
            <p className="postcard__fact"><DateIcon /><span className="sr-only">{trip.when}: </span><span>{period}</span></p>
            {link && <p className="postcard__fact"><StoreIcon /><a href={link} target="_blank" rel="noopener noreferrer">Google Play</a></p>}
            {tags.length > 0 && <ul className="cloud" aria-label={trip.skills}>{tags.map((t) => <li key={t}>{t}</li>)}</ul>}
          </div>
          <button type="button" className="postcard__close" onClick={() => ref.current?.close()}>{trip.close}</button>
        </div>
      </dialog>
    </>
  );
}

function StopView({ scene, index, onEnter, onGo }: { scene: ChapterScene; index: number; onEnter?: () => void; onGo: (index: number) => void }) {
  const lang = useLang();
  const { trip } = useUi();
  const stop = scene.stops[index];
  const chapter = getChapter(scene.id);
  const name = stop.title?.[lang] ?? chapter.name[lang];
  const Toy = scene.toys[stop.id];
  const Heading = index === 0 ? "h2" : "h3";
  const projects = index === 0
    ? scene.stops.flatMap((s, i) => (s.under ? [{ stop: s, go: () => onGo(i) }] : []))
    : undefined;
  return (
    <section className={`stop stop--${stop.id}`} aria-label={name} onFocusCapture={onEnter}>
      <div className="stop__copy">
        {index === 0 && <p className="stop__when">{`${chapter.tag[lang]}, ${chapter.from} - ${chapter.to ?? trip.today}`}</p>}
        {stop.under && <p className="stop__when">{stop.under[lang]}</p>}
        <Heading className={index === 0 ? "stop__title stop__title--big" : "stop__title"}>{name}</Heading>
        <p>{stop.line[lang]}</p>
        {stop.card && <Postcard card={stop.card} id={stop.id} name={index === 0 ? stop.label[lang] : name} chapter={scene.id} projects={projects} />}
        {projects && (
          <ul className="stop__projects" aria-label={trip.projects}>
            {projects.map(({ stop: s, go }) => <li key={s.id}><button type="button" onClick={go}>{s.label[lang]}</button></li>)}
          </ul>
        )}
      </div>
      <div className="stop__toy"><Toy /></div>
    </section>
  );
}

/** Reduced motion: same stops and toys, stacked, no scroll-driven world. */
export function CalmTrip({ scene }: { scene: ChapterScene }) {
  return (
    <div id={scene.id} data-chapter={scene.id} className="calm">
      {scene.stops.map((s, i) => (
        <div key={s.id} id={`${scene.id}-${s.id}`} data-section={`${scene.id}-${s.id}`} className="calm__scene" style={{ background: scene.sky[i], color: scene.text[i], "--ground": scene.ground[i] } as CSSProperties}>
          <StopView scene={scene} index={i} onGo={(n) => document.getElementById(`${scene.id}-${scene.stops[n].id}`)?.scrollIntoView()} />
        </div>
      ))}
    </div>
  );
}

/** The lead chapter ends at the flying board, and the last one at the contact section. */
function neighbours(id: ChapterId) {
  const i = CHAPTERS.findIndex((c) => c.id === id);
  return { prev: CHAPTERS[i - 1]?.id, next: id === "lider" ? "tablero" : CHAPTERS[i + 1]?.id ?? "contacto" };
}

export default function Trip({ scene }: { scene: ChapterScene }) {
  const { id, stops, Backdrop } = scene;
  const count = stops.length;
  const last = count - 1;
  const first = id === CHAPTERS[0].id;
  const { prev, next } = neighbours(id);
  // The contact section follows in normal flow, so the last chapter needs no tail.
  const tail = next === "contacto" ? 0 : TAIL_VH;

  const lang = useLang();
  const { trip: copy } = useUi();
  const section = useRef<HTMLElement>(null);
  const walk = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const live = useInView(section, { margin: "-50% 0px -50% 0px" });

  const iris = useIris(section, first);
  const { scrollYProgress } = useScroll({ target: walk, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.6 });
  // Each stop holds still for a while so its toy can be used without the world moving.
  const pos = useTransform(smooth, (v) => {
    const hold = 0.275;
    const at = v * last;
    const from = Math.min(Math.floor(at), last);
    const t = (at - from - hold) / (1 - 2 * hold);
    return Math.min(last, from + Math.min(1, Math.max(0, t)));
  });

  const marks = stops.map((_, i) => i);
  const worldX = useTransform(pos, (p) => `${(-p / count) * 100}%`);
  const sky = useTransform(pos, marks, scene.sky);
  const ground = useTransform(pos, marks, scene.ground);
  const text = useTransform(pos, marks, scene.text);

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
    const now = Math.round(p);
    if (now !== active) setActive(now);
  });

  // Report each stop once per visit, when the walk reaches it.
  const seen = useRef(new Set<string>());
  useEffect(() => {
    const name = `${id}-${stops[active].id}`;
    if (!live || seen.current.has(name)) return;
    seen.current.add(name);
    track("section-view", { section: name });
  }, [active, live, id, stops]);

  const goTo = (i: number) => {
    const el = walk.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (i / last) * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };
  const enter = (i: number) => {
    const box = walk.current?.getBoundingClientRect();
    const pinned = box && box.top <= 1 && box.bottom >= window.innerHeight - 1;
    if (i !== active || !pinned) goTo(i);
  };

  return (
    <section
      ref={section} id={id} data-chapter={id} data-live={live} className="trip"
      style={{ height: `${count * STOP_VH + tail}vh`, marginTop: first ? 0 : `-${TAIL_VH}vh` }}
    >
      <div ref={walk} className="trip__walk" style={{ height: `${count * STOP_VH}vh` }} aria-hidden />
      <motion.div className="trip__view" style={{ backgroundColor: sky, color: text, ...iris, "--ground": ground } as never}>
        <Backdrop pos={pos} />
        <div className="trip__ground" aria-hidden />

        <motion.div className="trip__world" style={{ x: worldX, width: `${count * 100}%` }}>
          <div className="trip__road" aria-hidden />
          {stops.map((s, i) => <StopView key={s.id} scene={scene} index={i} onEnter={() => enter(i)} onGo={goTo} />)}
        </motion.div>

        <motion.div className="trip__avatar" style={{ "--step": step, scaleX: facing } as never} aria-hidden>
          <Avatar age={id} solo />
        </motion.div>

        <nav className="route route--stage" aria-label={`${copy.stops}: ${getChapter(id).name[lang]}`}>
          {prev && <a href={`#${prev}`} aria-label={copy.prev}><Arrow back /></a>}
          {/* The stage is the whole bar; what happened in it goes underneath. */}
          <div className="route__stage">
            <button type="button" className="route__name" aria-current={active === 0 ? "step" : undefined} onClick={() => goTo(0)}>{getChapter(id).name[lang]}</button>
            <div className="route__subs">
              {stops.map((s, i) => i > 0 && (
                <button key={s.id} type="button" aria-current={active === i ? "step" : undefined} onClick={() => goTo(i)}><span>{s.label[lang]}</span></button>
              ))}
            </div>
          </div>
          <a href={`#${next}`} aria-label={copy.next}><Arrow /></a>
        </nav>
        {first && <p className="trip__hint" data-on={active === 0} aria-hidden>{copy.hint}</p>}
      </motion.div>
    </section>
  );
}

const LINE = { viewBox: "0 0 24 24", width: 22, height: 22, fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

function RoleIcon() {
  return <svg {...LINE}><rect x="3" y="8" width="18" height="12" rx="2.5" /><path d="M9 8 V5.5 A1.5 1.5 0 0 1 10.5 4 h3 A1.5 1.5 0 0 1 15 5.5 V8 M3 13 H21 M12 12 v2.5" /></svg>;
}

function DateIcon() {
  return <svg {...LINE}><rect x="3" y="5" width="18" height="16" rx="2.5" /><path d="M3 10.5 H21 M8 3 V7 M16 3 V7 M8 15.5 h3" /></svg>;
}

function StoreIcon() {
  return <svg {...LINE}><path d="M6 4 L19.5 12 L6 20 Z" /></svg>;
}

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={back ? "M12 4 L6 10 L12 16" : "M8 4 L14 10 L8 16"} />
    </svg>
  );
}
