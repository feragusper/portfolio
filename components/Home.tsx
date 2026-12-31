"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { docUrl } from "@/content/documents";
import { EXPERIENCE } from "@/content/experience";
import { ME } from "@/content/profile";
import { TOOLBOX_URL } from "@/content/projects";
import { SKILLS } from "@/content/skills";
import type { Lang } from "@/content/types";
import { UI } from "@/content/ui";
import { STRENGTHS, WORK } from "@/content/work";
import Bar from "./Bar";
import Hobbies from "./Hobbies";
import Logo from "./Logo";
import Screen, { HERO, SHAPES } from "./Screen";

const year = (date?: string) => date?.slice(3);

export default function Home({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);

  /** The project crossing the middle of the window decides what the device shows. */
  useEffect(() => {
    const items = [...list.current!.children];
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(items.indexOf(e.target)); }),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.forEach((item) => seen.observe(item));
    return () => seen.disconnect();
  }, []);

  return (
    <>
      <Bar lang={lang} />

      <main id="main" tabIndex={-1}>
        <section className="site__hero">
          <h1>{ME.name}{" "}<span>{UI.headline[lang]}</span></h1>
          <p>{UI.intro[lang]}</p>
          <p className="site__go">
            <a className="site__button" href={`mailto:${ME.email}`} data-umami-event="social-click" data-umami-event-network="email">{UI.write[lang]}</a>
            <a className="site__link" href={docUrl("cv", lang)} data-umami-event="cv-download" data-umami-event-format={`cv-${lang}`} target="_blank" rel="noopener">{UI.cv[lang]}</a>
          </p>
          <div className="site__lineup" aria-hidden>
            {HERO.map((id) => <div key={id} className="device" data-shape={SHAPES[id]}><Screen id={id} lang={lang} /></div>)}
          </div>
        </section>

        <section id="projects" data-section="projects" className="site__work">
          <h2>{UI.work[lang]}</h2>
          <p className="site__some">{UI.some[lang]}</p>
          <div className="site__cols">
            <div className="site__stage" aria-hidden>
              <div className="device" data-shape={SHAPES[WORK[active].id]}>
                {WORK.map((w, i) => <Screen key={w.id} id={w.id} lang={lang} on={i === active} />)}
              </div>
            </div>
            <div ref={list}>
              {WORK.map((w, i) => (
                <article key={w.id} data-on={i === active}>
                  <div className="site__inline" aria-hidden><div className="device" data-shape={SHAPES[w.id]}><Screen id={w.id} lang={lang} /></div></div>
                  <h3><Logo work={w} /></h3>
                  <p className="site__what">{w.what[lang]}</p>
                  <p className="site__mine">{w.mine[lang]}</p>
                  <p className="site__year">{w.year}</p>
                  <Link className="site__link" href={`/${lang}/${w.id}`} aria-label={`${UI.more[lang]}: ${w.name}`} data-umami-event="case-open" data-umami-event-case={w.id}>{UI.more[lang]}</Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="site__help">
          <h2>{UI.strengths[lang]}</h2>
          <div>{STRENGTHS.map((h) => <div key={h.title.en}><h3>{h.title[lang]}</h3><p>{h.body[lang]}</p></div>)}</div>
        </section>

        <section id="experience" data-section="experience" className="site__path">
          <h2>{UI.experience[lang]}</h2>
          <div>
            {EXPERIENCE.map((job, i) => (
              <details key={job.id} name="job" open={i === 0}>
                <summary>
                  <span className="site__years">{year(job.from)} – {year(job.to) ?? UI.now[lang]}</span>
                  <b>{job.company}</b><span>{job.role[lang]}</span><i aria-hidden />
                </summary>
                <div><ul>{job.bullets.map((b) => <li key={b.en}>{b[lang]}</li>)}</ul><p className="site__tags">{job.tags.join(", ")}</p></div>
              </details>
            ))}
          </div>
        </section>

        <section className="site__path">
          <h2>{UI.stack[lang]}</h2>
          <dl>{SKILLS.map((s) => <div key={s.label.en}><dt>{s.label[lang]}</dt><dd>{s.items.join(", ")}</dd></div>)}</dl>
        </section>

        <section id="own" data-section="own" className="site__path">
          <h2>{UI.own[lang]}</h2>
          <div className="site__prose">
            <p>{UI.passion[lang]}</p>
            <a className="site__link" href={TOOLBOX_URL} data-umami-event="project-link" data-umami-event-project="Toolbox" target="_blank" rel="noopener">{UI.toolbox[lang]}</a>
          </div>
        </section>

        <section id="hobbies" data-section="hobbies" className="site__hobbies">
          <h2>{UI.hobbies[lang]}</h2>
          <Hobbies lang={lang} />
        </section>

        <section id="contact" data-section="contact" className="site__contact">
          <h2>{UI.talk[lang]}</h2>
          <a className="site__mail" href={`mailto:${ME.email}`} data-umami-event="social-click" data-umami-event-network="email">{ME.email}</a>
          <p>
            <a className="site__link" href={`https://${ME.linkedin}`} data-umami-event="social-click" data-umami-event-network="linkedin" target="_blank" rel="noopener">LinkedIn</a>
            <a className="site__link" href={`https://${ME.github}`} data-umami-event="social-click" data-umami-event-network="github" target="_blank" rel="noopener">GitHub</a>
            <a className="site__link" href={docUrl("cv", lang)} data-umami-event="cv-download" data-umami-event-format={`cv-${lang}`} target="_blank" rel="noopener">{UI.cv[lang]}</a>
            <a className="site__link" href={docUrl("cv-ats", lang)} data-umami-event="cv-download" data-umami-event-format={`cv-ats-${lang}`} target="_blank" rel="noopener">{UI.cvAts[lang]}</a>
          </p>
          <p>{UI.speaks[lang]}</p>
        </section>
      </main>
    </>
  );
}
