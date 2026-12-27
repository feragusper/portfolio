"use client";

import { PROJECTS, TOOLBOX_URL } from "@/content/projects";
import { useLang, useUi } from "@/lib/client";

const LINKS = ["live", "site", "code", "press"] as const;

/** For now the house only has its workshop; the other rooms come later. */
export default function Life() {
  const lang = useLang();
  const { life } = useUi();
  return (
    <main className="life">
      <header>
        <h1>{life.title}</h1>
        <p>{life.intro}</p>
      </header>
      <section id="taller" data-section="workshop" aria-labelledby="taller-title">
        <h2 id="taller-title">{life.workshop}</h2>
        <p>{life.workshopLine}</p>
        <a className="press" href={TOOLBOX_URL} target="_blank" rel="noopener noreferrer" data-umami-event="project-link" data-umami-event-project="Toolbox">{life.toolbox}</a>
        <ul className="tools">
          {PROJECTS.map((p) => {
            const links = LINKS.filter((k) => p.links[k]);
            return (
              <li key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.tagline[lang]}</p>
                <div>
                  {links.map((k) => (
                    <a key={k} href={p.links[k]} target="_blank" rel="noopener noreferrer" aria-label={`${life.links[k]}: ${p.name}`} data-umami-event="project-link" data-umami-event-project={p.name} data-umami-event-type={k}>{life.links[k]}</a>
                  ))}
                  {links.length === 0 && <span>{life.private}</span>}
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
