"use client";

import {
  motion, useInView, useMotionValueEvent, useScroll, useSpring, useTransform, useVelocity,
  type MotionValue,
} from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState, type ComponentType, type CSSProperties, type RefObject } from "react";
import { CHAPTERS, getChapter, type ChapterId } from "@/content/chapters";
import { EXPERIENCE } from "@/content/experience";
import { getProduct } from "@/content/products";
import { ME } from "@/content/profile";
import type { Card, Stop } from "@/content/stop";
import { useLang, useUi } from "@/lib/client";
import { href } from "@/lib/routes";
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
  const from = "product" in source
    ? getProduct(source.product)
    : EXPERIENCE.find((j) => j.id === source.job)!;
  return {
    period: when?.[lang] ?? from.period,
    tags: tags ?? from.tags,
    link: "link" in from ? from.link : undefined,
  };
}

function Postcard({ card, id, name, chapter }: { card: Card; id: string; name: string; chapter: ChapterId }) {
  const lang = useLang();
  const { trip } = useUi();
  const ref = useRef<HTMLDialogElement>(null);
  const { period, tags, link } = describe(card, lang);
  return (
    <>
      <button type="button" className="card-open" onClick={() => ref.current?.showModal()} data-umami-event="postcard" data-umami-event-stop={id}>
        {trip.cards[chapter]}
      </button>
      <dialog ref={ref} className="postcard" aria-label={name} onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close(); }}>
        <div className="postcard__in">
          <p className="postcard__msg">{card.body[lang]}</p>
          <div className="postcard__to">
            <div className="postcard__stamp" aria-hidden><Avatar age={chapter} /></div>
            <h4>{name}</h4>
            <p>{card.role[lang]}</p>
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

function StopView({ scene, index, onEnter }: { scene: ChapterScene; index: number; onEnter?: () => void }) {
  const lang = useLang();
  const { trip } = useUi();
  const stop = scene.stops[index];
  const chapter = getChapter(scene.id);
  const name = stop.title?.[lang] ?? chapter.name[lang];
  const Toy = scene.toys[stop.id];
  const Heading = index === 0 ? "h2" : "h3";
  const theEnd = scene.id === "padre" && index === scene.stops.length - 1;
  return (
    <section className={`stop stop--${stop.id}`} aria-label={name} onFocusCapture={onEnter}>
      <div className="stop__copy">
        {index === 0 && <p className="stop__when">{`${chapter.from} - ${chapter.to ?? trip.today}`}</p>}
        <Heading className={index === 0 ? "stop__title stop__title--big" : "stop__title"}>{name}</Heading>
        <p>{stop.line[lang]}</p>
        {stop.card && <Postcard card={stop.card} id={stop.id} name={index === 0 ? stop.label[lang] : name} chapter={scene.id} />}
        {theEnd && (
          <div className="stop__end">
            <a className="card-open" href={`mailto:${ME.email}`} data-umami-event="social-click" data-umami-event-network="email">{trip.write}</a>
            <a className="card-open" href="/cv/fernando-perez-full.pdf" target="_blank" rel="noopener" data-umami-event="cv-download" data-umami-event-format="full">{trip.cv}</a>
            <Link className="card-open" href={href(lang, "home")}>{trip.back}</Link>
          </div>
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
        <div key={s.id} data-section={`${scene.id}-${s.id}`} className="calm__scene" style={{ background: scene.sky[i], color: scene.text[i], "--ground": scene.ground[i] } as CSSProperties}>
          <StopView scene={scene} index={i} />
        </div>
      ))}
    </div>
  );
}

/** The lead chapter ends at the flying board, not directly at the nomad chapter. */
function neighbours(id: ChapterId) {
  const i = CHAPTERS.findIndex((c) => c.id === id);
  return { prev: CHAPTERS[i - 1]?.id, next: id === "lider" ? "tablero" : CHAPTERS[i + 1]?.id };
}

export default function Trip({ scene }: { scene: ChapterScene }) {
  const { id, stops, Backdrop } = scene;
  const count = stops.length;
  const last = count - 1;
  const first = id === CHAPTERS[0].id;
  const { prev, next } = neighbours(id);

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
      aria-label={getChapter(id).name[lang]}
      style={{ height: `${count * STOP_VH + (next ? TAIL_VH : 0)}vh`, marginTop: first ? 0 : `-${TAIL_VH}vh` }}
    >
      <div ref={walk} className="trip__walk" style={{ height: `${count * STOP_VH}vh` }} aria-hidden />
      <motion.div className="trip__view" style={{ backgroundColor: sky, color: text, ...iris, "--ground": ground } as never}>
        <Backdrop pos={pos} />
        <div className="trip__ground" aria-hidden />

        <motion.div className="trip__world" style={{ x: worldX, width: `${count * 100}%` }}>
          <div className="trip__road" aria-hidden />
          {stops.map((s, i) => <StopView key={s.id} scene={scene} index={i} onEnter={() => enter(i)} />)}
        </motion.div>

        <motion.div className="trip__avatar" style={{ "--step": step, scaleX: facing } as never} aria-hidden>
          <Avatar age={id} />
        </motion.div>

        <nav className="route" aria-label={copy.stops}>
          {prev && <a href={`#${prev}`} aria-label={copy.prev}><Arrow back /></a>}
          {stops.map((s, i) => (
            <button key={s.id} type="button" aria-current={active === i ? "step" : undefined} onClick={() => goTo(i)}>
              <i aria-hidden /><span>{s.label[lang]}</span>
            </button>
          ))}
          {next && <a href={`#${next}`} aria-label={copy.next}><Arrow /></a>}
        </nav>
        {first && <p className="trip__hint" data-on={active === 0} aria-hidden>{copy.hint}</p>}
      </motion.div>
    </section>
  );
}

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={back ? "M12 4 L6 10 L12 16" : "M8 4 L14 10 L8 16"} />
    </svg>
  );
}
