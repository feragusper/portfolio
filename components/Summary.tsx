"use client";

import Link from "next/link";
import { EXPERIENCE } from "@/content/experience";
import { EDUCATION, ME } from "@/content/profile";
import { SUMMARY_FACTS, SUMMARY_JOBS, SUMMARY_SKILLS } from "@/content/summary";
import { useLang, useUi } from "@/lib/client";
import { href } from "@/lib/routes";
import Avatar from "./Avatar";

const CVS = ["short", "full", "ats"] as const;

/** "Apr 2025 — Present" becomes 2025 and nothing; the reader's word for today fills the gap. */
const years = (period: string) => {
  const [from, to] = period.match(/\d{4}/g) ?? [];
  return { from, to };
};

/** Everything a recruiter needs, printed on one boarding pass. */
export default function Summary() {
  const lang = useLang();
  const { summary } = useUi();
  return (
    <main id="main" tabIndex={-1} className="hurry">
      <div className="hurry__run" aria-hidden><Avatar age="padre" /></div>
      <article className="ticket">
        <header className="ticket__head">
          <div>
            <h1>{ME.name}</h1>
            <p>{summary.role}</p>
          </div>
          <p className="ticket__now"><span>{summary.now}</span><b>REWE digital, Málaga</b></p>
        </header>

        <div className="ticket__main">
          <ul className="ticket__facts">
            {SUMMARY_FACTS.map((f) => <li key={f.text.en}><b>{f.big}</b><span>{f.text[lang]}</span></li>)}
          </ul>

          <h2>{summary.route}</h2>
          <ol className="ticket__jobs">
            {EXPERIENCE.map((job) => {
              const { from, to } = years(job.period);
              const { role, known } = SUMMARY_JOBS[job.id];
              return (
                <li key={job.id}>
                  <span className="ticket__when">{from} - {to ?? summary.today}</span>
                  <b>{job.company.replace(/ \(.*\)/, "")}{known && <i>{known}</i>}</b>
                  <span>{role[lang]}</span>
                </li>
              );
            })}
          </ol>

          <h2>{summary.luggage}</h2>
          <ul className="ticket__skills">{SUMMARY_SKILLS.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>

        <div className="ticket__stub">
          <h2>{summary.contact}</h2>
          <a className="press" href={`mailto:${ME.email}`} data-umami-event="social-click" data-umami-event-network="email">{summary.write}</a>
          <p className="ticket__links">
            <a href={`https://www.${ME.linkedin}`} target="_blank" rel="noopener noreferrer" data-umami-event="social-click" data-umami-event-network="linkedin">LinkedIn</a>
            <a href={`https://${ME.github}`} target="_blank" rel="noopener noreferrer" data-umami-event="social-click" data-umami-event-network="github">GitHub</a>
          </p>
          <h2>{summary.cvs}</h2>
          <ul className="ticket__cvs">
            {CVS.map((format) => (
              <li key={format}>
                <a href={`/cv/fernando-perez-${format}.pdf`} target="_blank" rel="noopener" data-umami-event="cv-download" data-umami-event-format={format}>
                  <b>{summary.cv[format][0]}</b><span>{summary.cv[format][1]}</span>
                </a>
              </li>
            ))}
          </ul>
          <dl>
            <dt>{summary.languages}</dt><dd>{summary.spoken}</dd>
            <dt>{summary.studies}</dt><dd>{summary.degree}, UADE ({EDUCATION.period.replace(" — ", "-")})</dd>
          </dl>
          <Link className="ticket__story" href={href(lang, "work")}>{summary.story}</Link>
        </div>
      </article>
    </main>
  );
}
