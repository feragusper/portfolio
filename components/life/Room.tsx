"use client";

import type { CSSProperties, ReactNode } from "react";
import { ROOMS, type RoomId } from "@/content/life";
import { useLang } from "@/lib/client";
import Avatar, { type Age } from "../Avatar";

type RoomProps = {
  id: RoomId;
  wall: string;
  floor: string;
  /** Light text, for dark walls. */
  dark?: boolean;
  /** Extra content under the text. */
  extra?: ReactNode;
  children: ReactNode;
};

/** One full-screen room: text on the wall, scene standing on the floor. Lights go on as it scrolls in. */
export default function Room({ id, wall, floor, dark = false, extra, children }: RoomProps) {
  const lang = useLang();
  const room = ROOMS.find((r) => r.id === id)!;
  return (
    <section
      id={id} data-section={room.section} className={`room room--${id}`} data-dark={dark}
      aria-labelledby={`${id}-title`} style={{ "--wall": wall, "--boards": floor } as CSSProperties}
    >
      <div className="room__floor" aria-hidden />
      <div className="room__copy">
        <h2 id={`${id}-title`}>{room.title[lang]}</h2>
        <p>{room.line[lang]}</p>
        {extra}
      </div>
      <div className="room__scene">{children}</div>
      <div className="room__lights" aria-hidden />
    </section>
  );
}

/** The avatar inside an SVG scene, placed by its top left corner and height. */
export function Fer({ x, y, h, age = "experto", solo = true }: { x: number; y: number; h: number; age?: Age; solo?: boolean }) {
  return (
    <svg x={x} y={y} width={(h * 190) / 388} height={h} viewBox="0 0 190 388" overflow="visible">
      <Avatar age={age} solo={solo} />
    </svg>
  );
}
