"use client";

import { useCalm, useUi } from "@/lib/client";
import Contact from "../Contact";
import Flip from "./Flip";
import { LIDER } from "./lider";
import { NOMADA } from "./nomada";
import { EXPERTO } from "./experto";
import { APRENDIZ } from "./aprendiz";
import Trip, { CalmTrip } from "./Trip";

const end = LIDER.stops.length - 1;
const FROM = { sky: LIDER.sky[end], ground: LIDER.ground[end] };
const TO = { sky: NOMADA.sky[0], ground: NOMADA.ground[0] };

/** The whole career as one walk: four chapters, the moment the board flies and a table to sit down and talk. */
export default function Story() {
  const { home } = useUi();
  const Chapter = useCalm() ? CalmTrip : Trip;
  return (
    <main id="main" tabIndex={-1} className="story">
      <h1 className="sr-only">{home.work}</h1>
      <Chapter scene={APRENDIZ} />
      <Chapter scene={LIDER} />
      <Flip from={FROM} to={TO} />
      <Chapter scene={NOMADA} />
      <Chapter scene={EXPERTO} />
      <Contact />
    </main>
  );
}
