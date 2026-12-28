"use client";

import { animate, motion, useInView, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef } from "react";
import { useCalm, useUi } from "@/lib/client";
import { track } from "@/lib/umami";
import Avatar from "../Avatar";
import { INK, useIris } from "./Trip";

/** Position in the chart (%), color, and where each box flies: x (vw), y (svh), turn, final size. */
const BOXES = [
  { x: 37, y: 6, c: "#e5383b", fly: [-34, -20, -300, 3.2] },
  { x: 4, y: 38, c: "#27406f", fly: [-90, -34, -420, 2.2] },
  { x: 37, y: 38, c: "#27406f", fly: [-24, -95, 380, 1.6] },
  { x: 70, y: 38, c: "#27406f", fly: [46, -72, 300, 2.4] },
  { x: 0, y: 72, c: "#2f9e8f", fly: [-88, 22, 500, 2.8] },
  { x: 25, y: 72, c: "#2f9e8f", fly: [-52, -90, -360, 1.4] },
  { x: 50, y: 72, c: "#2f9e8f", fly: [12, 74, 280, 3.4] },
  { x: 75, y: 72, c: "#2f9e8f", fly: [60, 14, -460, 2] },
];

function Box({ box, label, index, p }: { box: (typeof BOXES)[number]; label: string; index: number; p: MotionValue<number> }) {
  const start = 0.2 + index * 0.022;
  const [dx, dy, turn, size] = box.fly;
  // Up first, then away: the hop makes it read as a flip and not as a slide.
  const x = useTransform(p, [start, start + 0.42], ["0vw", `${dx}vw`]);
  const y = useTransform(p, [start, start + 0.12, start + 0.42], ["0vh", `${-14 + dy * 0.2}vh`, `${dy}vh`]);
  const rotate = useTransform(p, [start, start + 0.42], [0, turn]);
  const scale = useTransform(p, [start, start + 0.42], [1, size]);
  const opacity = useTransform(p, [start + 0.36, start + 0.44], [1, 0]);
  return (
    <motion.span className="flip__box" style={{ left: `${box.x}%`, top: `${box.y}%`, background: box.c, x, y, rotate, scale, opacity }}>
      {label}
    </motion.span>
  );
}

/** `onFlip` plays the rest of the scene and walks into the next chapter. */
function Scene({ p, onFlip }: { p: MotionValue<number>; onFlip?: () => void }) {
  const { flip } = useUi();
  const lines = useTransform(p, [0.17, 0.22], [1, 0]);
  const board = useTransform(p, [0.18, 0.3, 0.62], [0, -16, 96]);
  const boardY = useTransform(p, [0.3, 0.62], ["0vh", "110vh"]);
  const copy = useTransform(p, [0.42, 0.55], [1, 0]);
  const button = useTransform(p, [0.12, 0.2], [1, 0]);
  const shown = useTransform(button, (v) => (v > 0 ? "visible" : "hidden"));
  const onward = useTransform(p, [0.72, 0.8], [0, 1]);
  const onwardShown = useTransform(onward, (v) => (v > 0 ? "visible" : "hidden"));
  // The avatar jumps, turns edge-on, and lands as the nomad.
  const jump = useTransform(p, [0.18, 0.26, 0.5, 0.62, 0.74], ["0svh", "-4svh", "0svh", "-16svh", "0svh"]);
  const turn = useTransform(p, [0.54, 0.62, 0.7], [1, 0, 1]);
  const before = useTransform(p, (v) => (v < 0.62 ? 1 : 0));
  const after = useTransform(p, (v) => (v < 0.62 ? 0 : 1));
  const step = useTransform(p, [0.18, 0.26, 0.46], [0, 1, 0]);
  return (
    <>
      <div className="trip__ground" aria-hidden />
      <motion.div className="stop__copy" style={{ opacity: copy }}>
        <h2 className="stop__title">{flip.title}</h2>
        <p>{flip.line}</p>
      </motion.div>
      <div className="flip__chart" aria-hidden>
        <motion.div className="flip__board" style={{ rotate: board, y: boardY }}>
          <motion.svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ opacity: lines }}>
            <path d="M50 22 V38 M17 38 V30 H83 V38 M17 54 V63 M12 72 V63 H37 V72 M83 54 V63 M62 72 V63 H87 V72" fill="none" stroke={INK} strokeWidth="4" vectorEffect="non-scaling-stroke" />
          </motion.svg>
        </motion.div>
        <div className="flip__boxes">
          {BOXES.map((b, i) => <Box key={i} box={b} index={i} label={flip.boxes[i]} p={p} />)}
        </div>
      </div>
      <motion.div className="trip__avatar" style={{ y: jump, scaleX: turn, "--step": step } as never} aria-hidden>
        <motion.div className="flip__who" style={{ opacity: before }}><Avatar age="lider" /></motion.div>
        <motion.div className="flip__who" style={{ opacity: after }}><Avatar age="nomada" /></motion.div>
      </motion.div>
      {onFlip && (
        <motion.div className="flip__action" style={{ opacity: button, visibility: shown }}>
          <button type="button" className="press" onClick={onFlip}>{flip.action}</button>
        </motion.div>
      )}
      {/* For whoever scrolled here by hand, or stopped the ride. */}
      {onFlip && (
        <motion.div className="flip__action" style={{ opacity: onward, visibility: onwardShown }}>
          <button type="button" className="press" onClick={onFlip}>{flip.next}</button>
        </motion.div>
      )}
    </>
  );
}

/** Between lead and nomad: the org chart flies off as you scroll. `from` and `to` match its neighbours. */
export default function Flip({ from, to }: { from: { sky: string; ground: string }; to: { sky: string; ground: string } }) {
  const calm = useCalm();
  return calm ? <CalmFlip sky={to.sky} ground={to.ground} /> : <MovingFlip from={from} to={to} />;
}

function CalmFlip({ sky, ground }: { sky: string; ground: string }) {
  const midAir = useMotionValue(0.4);
  return (
    <section id="tablero" className="calm calm__scene" style={{ background: sky, "--ground": ground } as React.CSSProperties}>
      <Scene p={midAir} />
    </section>
  );
}

function MovingFlip({ from, to }: { from: { sky: string; ground: string }; to: { sky: string; ground: string } }) {
  const section = useRef<HTMLElement>(null);
  const run = useRef<HTMLDivElement>(null);
  const live = useInView(section, { margin: "-50% 0px -50% 0px" });
  const iris = useIris(section);
  const { scrollYProgress } = useScroll({ target: run, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.6 });
  const sky = useTransform(p, [0.2, 0.7], [from.sky, to.sky]);
  const ground = useTransform(p, [0.2, 0.7], [from.ground, to.ground]);

  const reported = useRef(false);
  useEffect(() => {
    if (!live || reported.current) return;
    reported.current = true;
    track("section-view", { section: "tablero" });
  }, [live]);

  // One press flips the board and carries on into the next chapter. Any scroll of the visitor's takes over.
  const ride = useRef<{ stop: () => void } | null>(null);
  useEffect(() => {
    const letGo = () => ride.current?.stop();
    const events = ["wheel", "touchstart", "keydown"] as const;
    events.forEach((e) => window.addEventListener(e, letGo, { passive: true }));
    return () => { letGo(); events.forEach((e) => window.removeEventListener(e, letGo)); };
  }, []);

  const flip = () => {
    const next = document.getElementById("nomada");
    if (!next) return;
    track("toy", { toy: "tablero" });
    const from = window.scrollY;
    const to = next.getBoundingClientRect().top + from;
    ride.current?.stop();
    ride.current = animate(from, to, {
      duration: Math.max(1.2, ((to - from) / window.innerHeight) * 1.5),
      ease: [0.3, 0, 0.5, 1],
      onUpdate: (top) => window.scrollTo({ top, behavior: "instant" }),
    });
  };

  return (
    <section ref={section} id="tablero" className="trip flip" data-live={live} style={{ height: "400vh", marginTop: "-100vh" }}>
      <div ref={run} className="trip__walk" style={{ height: "300vh" }} aria-hidden />
      <motion.div className="trip__view" style={{ backgroundColor: sky, ...iris, "--ground": ground } as never}>
        <Scene p={p} onFlip={flip} />
      </motion.div>
    </section>
  );
}
