"use client";

import Link from "next/link";
import { useState } from "react";
import { CHAPTERS } from "@/content/chapters";
import { docUrl } from "@/content/documents";
import { ME } from "@/content/profile";
import { CALL_ME, PITCH, STAGES } from "@/content/summary";
import { useLang, useUi } from "@/lib/client";
import { href } from "@/lib/routes";
import { track } from "@/lib/umami";
import Avatar from "./Avatar";

const TIMES = [10, 30, 60];

/** You say how long you have; the page says only what fits in that time. */
export default function Summary() {
  const lang = useLang();
  const { summary, contact } = useUi();
  const [level, setLevel] = useState(1);
  return (
    <main id="main" tabIndex={-1} className="hurry" data-level={level}>
      <div className="hurry__ask">
        <h1>{summary.title}</h1>
        <div className="hurry__times" role="group" aria-label={summary.title}>
          {summary.times.map((label, i) => (
            <button key={label} type="button" aria-pressed={level === i} onClick={() => { setLevel(i); track("toy", { toy: `hurry-${TIMES[i]}` }); }}>{label}</button>
          ))}
        </div>
        {/* The sand runs for as long as you said you had. */}
        <div className="hurry__clock" aria-hidden><i key={level} style={{ animationDuration: `${TIMES[level]}s` }} /></div>
      </div>

      <div className="hurry__run" aria-hidden><Avatar age="experto" solo /></div>

      <div className="hurry__say">
        <p className="hurry__pitch">{PITCH[lang]}</p>
        <p className="hurry__go">
          <a className="press" href={`mailto:${ME.email}`} data-umami-event="social-click" data-umami-event-network="email">{contact.write}</a>
          <a className="hurry__link" href={docUrl("cv", lang)} target="_blank" rel="noopener" data-umami-event="cv-download" data-umami-event-format={`cv-${lang}`}>{summary.cv}</a>
          <Link className="hurry__link" href={href(lang, "contact")}>{summary.more}</Link>
        </p>

        <section hidden={level < 1}>
          <h2>{summary.call}</h2>
          <ul className="hurry__cards">
            {CALL_ME.map((c) => (
              <li key={c.color} style={{ background: c.color }}><b>{c.title[lang]}</b><span>{c.proof[lang]}</span></li>
            ))}
          </ul>
        </section>

        <section hidden={level < 2}>
          <h2>{summary.road}</h2>
          <ol className="hurry__stages">
            {CHAPTERS.map((c) => (
              <li key={c.id}>
                <Link href={`${href(lang, "work")}#${c.id}`}><i>{c.from}</i><b>{c.name[lang]}</b><span>{STAGES[c.id][lang]}</span></Link>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}
