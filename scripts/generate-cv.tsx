/**
 * Prints the CVs and cover letters from content/ into public/cv.
 * Needs Google Chrome installed; set CHROME to use another Chromium.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Avatar from "../components/Avatar";
import { CHAPTERS } from "../content/chapters";
import { docFile, LETTERS, type DocId } from "../content/documents";
import { EXPERIENCE, type Job } from "../content/experience";
import { EDUCATION, LANGUAGES, ME, PROFILE } from "../content/profile";
import { SKILLS, TOP_SKILLS } from "../content/skills";
import { PITCH } from "../content/summary";
import { LANGS, type Lang } from "../content/types";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const ROOT = path.join(__dirname, "..");
const siteCss = readFileSync(path.join(ROOT, "app/globals.css"), "utf8").replace(/@import[^;]+;/, "");
const tmp = mkdtempSync(path.join(tmpdir(), "cv-"));

const T = {
  es: { today: "Actualidad", summary: "Perfil profesional", experience: "Experiencia laboral", skills: "Habilidades", education: "Educación", languages: "Idiomas", tech: "Tecnologías", with: "Trabajo con", bye: "Un saludo," },
  en: { today: "Present", summary: "Professional Summary", experience: "Work Experience", skills: "Skills", education: "Education", languages: "Languages", tech: "Technologies", with: "I work with", bye: "Best regards," },
};
const TITLES: Record<DocId, Record<Lang, string>> = {
  "cv": { es: "CV", en: "CV" },
  "cv-ats": { es: "CV", en: "CV" },
  "letter-engineer": { es: "Carta de presentación", en: "Cover letter" },
  "letter-lead": { es: "Carta de presentación", en: "Cover letter" },
};
const COLORS = { aprendiz: "#b9c8ff", lider: "#6fe0c1", nomada: "#ff8a4c", experto: "#ffd23f" };

const year = (date?: string) => date?.slice(3);
const link = (address: string) => <a href={`https://${address.startsWith("linkedin") ? "www." : ""}${address}`}>{address}</a>;

/* ── ATS: one column, standard headings and font, no drawings, contact in the body ── */
const ATS_CSS = `
@page { size: A4; margin: 13mm 16mm; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font: 10pt/1.28 Arial, Helvetica, sans-serif; color: #000; font-variant-ligatures: none; hyphens: none; }
a { color: inherit; text-decoration: none; }
h1 { font-size: 20pt; line-height: 1.2; } h1 + p { font-size: 12pt; font-weight: bold; margin-bottom: 2pt; }
h2 { font-size: 13pt; margin: 9pt 0 4pt; border-bottom: .75pt solid #000; padding-bottom: 2pt; break-after: avoid; }
h3 { font-size: 11pt; } .job { margin-bottom: 6pt; break-inside: avoid; }
ul { list-style: none; margin: 1pt 0; } li { padding-left: 14pt; text-indent: -7pt; } .skills p { margin-bottom: 1pt; }`;

function Ats({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <>
      <h1>{ME.name}</h1>
      <p>{ME.title[lang]}</p>
      <p>{ME.location[lang]} | <a href={`mailto:${ME.email}`}>{ME.email}</a></p>
      <p>{link(ME.linkedin)} | {link(ME.github)} | {link(ME.site)}</p>
      <h2>{t.summary}</h2>
      <p>{PROFILE[lang]}</p>
      <h2>{t.experience}</h2>
      {EXPERIENCE.map((job) => (
        <div key={job.id} className="job">
          <h3>{job.role[lang]}</h3>
          <p>{`${job.company}, ${job.location[lang]} | ${job.from} - ${job.to ?? t.today}`}</p>
          <ul>{job.bullets.map((b) => <li key={b.en}>{`\u2022 ${b[lang]}`}</li>)}</ul>
          <p>{`${t.tech}: ${job.tags.join(", ")}`}</p>
        </div>
      ))}
      <h2>{t.skills}</h2>
      <div className="skills">{SKILLS.map((s) => <p key={s.label.en}><b>{s.label[lang]}:</b> {s.items.join(", ")}</p>)}</div>
      <h2>{t.education}</h2>
      <h3>{EDUCATION.degree[lang]}</h3>
      <p>{EDUCATION.school}</p>
      <p>{`${EDUCATION.from} - ${EDUCATION.to}`}</p>
      <h2>{t.languages}</h2>
      <p>{LANGUAGES.map((l) => `${l.name[lang]} (${l.level[lang]})`).join(", ")}</p>
    </>
  );
}

/* ── Illustrated: the site's own type, colours and character ── */
const PRETTY_CSS = `${siteCss}
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; animation: none !important; print-color-adjust: exact; }
body { width: 210mm; --font-display: "Bowlby One"; --font-body: "Figtree"; }
.sheet { --font-display: "Bowlby One"; --font-body: "Figtree"; position: relative; width: 210mm; height: 296.8mm; min-height: 0; overflow: hidden; background: #fff6e0; color: #14213d; font: 500 10pt/1.38 "Figtree"; display: flex; flex-direction: column; }
.sheet a { color: inherit; text-decoration: none; }
.top { position: relative; background: #ffd23f; padding: 13mm 62mm 9mm 15mm; }
.top h1 { font: 400 31pt/1 "Bowlby One"; white-space: nowrap; }
.top .what { font-size: 14pt; font-weight: 800; margin: 2.5mm 0 3mm; } .top .pitch { font-size: 11.5pt; font-weight: 600; }
.me { position: absolute; right: 17mm; bottom: -8mm; height: 57mm; aspect-ratio: 190 / 388; }
.stages { flex: 1; display: flex; flex-direction: column; }
.stage-row { flex: auto; display: grid; grid-template-columns: 52mm 1fr; }
.stage-row > div { padding: 4.5mm 15mm 4mm 7mm; display: flex; flex-direction: column; justify-content: center; gap: 2mm; } .stage-row > div:first-child { padding: 5mm 4mm 4mm 15mm; gap: 0; }
.stage-row h2 { font: 400 12.5pt/1.1 "Bowlby One"; } .stage-row h2 + p { font-weight: 700; }
.stage-row + .stage-row > div:last-child { border-top: .5mm solid #14213d22; }
.gig h3 { font: 800 10.5pt/1.3 "Figtree"; } .gig h3 span { font-weight: 500; } .gig p { line-height: 1.32; }
.foot { background: #14213d; color: #fff6e0; padding: 7mm 15mm 8mm; display: grid; grid-template-columns: 1fr 62mm; gap: 9mm; }
.foot h2 { font: 800 11pt/1.3 "Figtree"; color: #ffd23f; margin-bottom: 1.5mm; }
.letter { flex: 1; padding: 17mm 26mm 0 15mm; font-size: 12pt; line-height: 1.52; } .letter p { margin-bottom: 4.5mm; }
.letter ul { list-style: none; margin: 0 0 5.5mm; display: grid; gap: 2.5mm; } .letter li { padding: 2.6mm 5mm; border-radius: 3mm; } .letter li b { font-weight: 800; }
.sign { font: 700 27pt/1 "Caveat"; margin-top: 1mm; }
.foot--letter { display: flex; justify-content: space-between; gap: 5mm; font-weight: 600; font-size: 9.5pt; }`;

const Me = () => <div className="me"><Avatar age="experto" solo /></div>;

function Gig({ job, lang }: { job: Job; lang: Lang }) {
  return (
    <div className="gig">
      <h3>{job.company}<span>{`, ${job.role[lang].replace(/ \(.*\)/, "")}. `}<span style={{ whiteSpace: "nowrap" }}>{`${year(job.from)} - ${year(job.to) ?? T[lang].today}`}</span></span></h3>
      <p>{job.bullets[0][lang]}</p>
      {job.id === "rewe" && <p>{job.bullets[1][lang]}</p>}
    </div>
  );
}

function Pretty({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <div className="site sheet">
      <header className="top"><h1>{ME.name}</h1><p className="what">{ME.title[lang]}</p><p className="pitch">{PITCH[lang].replace(/^[^.]*\. /, "")}</p><Me /></header>
      <div className="stages">
        {[...CHAPTERS].reverse().map((c) => (
          <section key={c.id} className="stage-row">
            <div style={{ background: COLORS[c.id] }}><h2>{c.name[lang]}</h2><p>{`${c.from} - ${c.to ?? t.today}`}</p></div>
            <div>{EXPERIENCE.filter((j) => j.chapter === c.id).map((j) => <Gig key={j.id} job={j} lang={lang} />)}</div>
          </section>
        ))}
      </div>
      <footer className="foot">
        <div>
          <h2>{t.with}</h2><p>{TOP_SKILLS.join(", ")}</p>
          <h2 style={{ marginTop: "3mm" }}>{t.education}</h2><p>{`${EDUCATION.degree[lang]}, UADE (${EDUCATION.from} - ${EDUCATION.to}). ${LANGUAGES.map((l) => `${l.name[lang]} ${l.level[lang]}`).join(", ")}.`}</p>
        </div>
        <div><h2>{ME.location[lang]}</h2><p><a href={`mailto:${ME.email}`}>{ME.email}</a></p><p>{link(ME.linkedin)}</p><p>{link(ME.github)}</p><p>{link(ME.site)}</p></div>
      </footer>
    </div>
  );
}

function Letter({ id, lang }: { id: keyof typeof LETTERS; lang: Lang }) {
  const l = LETTERS[id][lang];
  return (
    <div className="site sheet">
      <header className="top"><h1>{ME.name}</h1><p className="what">{ME.title[lang]}</p><p className="pitch">{ME.location[lang]}</p><Me /></header>
      <div className="letter">
        <p>{l.opening}</p>
        {l.body.map((p) => <p key={p}>{p}</p>)}
        <ul>{l.points.map(([k, v], i) => <li key={k} style={{ background: ["#6fe0c1", "#ffd23f", "#ffb48a"][i] }}><b>{k}:</b> {v}</li>)}</ul>
        <p>{l.closing}</p>
        <p>{T[lang].bye}</p>
        <div className="sign">{ME.name}</div>
      </div>
      <footer className="foot foot--letter"><a href={`mailto:${ME.email}`}>{ME.email}</a>{link(ME.linkedin)}{link(ME.site)}</footer>
    </div>
  );
}

function print(id: DocId, lang: Lang, body: React.ReactElement, css: string, fonts = true) {
  const html = path.join(tmp, `${id}-${lang}.html`);
  writeFileSync(html, `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${ME.name} - ${TITLES[id][lang]}</title>
${fonts ? '<link href="https://fonts.googleapis.com/css2?family=Bowlby+One&family=Caveat:wght@700&family=Figtree:wght@500;600;700;800&display=block" rel="stylesheet">' : ""}
<style>${css}</style><body>${renderToStaticMarkup(body)}</body></html>`);
  execFileSync(CHROME, ["--headless=new", `--user-data-dir=${tmp}/profile`, "--virtual-time-budget=8000", "--no-pdf-header-footer", `--print-to-pdf=${path.join(ROOT, "public/cv", docFile(id, lang))}`, `file://${html}`], { stdio: "ignore", timeout: 60_000 });
}

mkdirSync(path.join(ROOT, "public/cv"), { recursive: true });
for (const lang of LANGS) {
  print("cv", lang, <Pretty lang={lang} />, PRETTY_CSS);
  print("cv-ats", lang, <Ats lang={lang} />, ATS_CSS, false);
  print("letter-engineer", lang, <Letter id="letter-engineer" lang={lang} />, PRETTY_CSS);
  print("letter-lead", lang, <Letter id="letter-lead" lang={lang} />, PRETTY_CSS);
}
rmSync(tmp, { recursive: true, force: true });
console.log("Done: public/cv");
