/**
 * Prints the CVs and cover letters from content/ into public/cv.
 * Needs Google Chrome installed; set CHROME to use another Chromium.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { docFile, LETTERS, type DocId } from "../content/documents";
import { EXPERIENCE, type Job } from "../content/experience";
import { EDUCATION, LANGUAGES, ME, PROFILE } from "../content/profile";
import { SKILLS, TOP_SKILLS } from "../content/skills";
import { LANGS, type Lang } from "../content/types";
import { UI } from "../content/ui";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const ROOT = path.join(__dirname, "..");
const tmp = mkdtempSync(path.join(tmpdir(), "cv-"));

const T = {
  es: { today: "Actualidad", summary: "Perfil profesional", experience: "Experiencia laboral", skills: "Habilidades", education: "Educación", languages: "Idiomas", tech: "Tecnologías", bye: "Un saludo," },
  en: { today: "Present", summary: "Professional Summary", experience: "Work Experience", skills: "Skills", education: "Education", languages: "Languages", tech: "Technologies", bye: "Best regards," },
};
const TITLES: Record<DocId, Record<Lang, string>> = {
  "cv": { es: "CV", en: "CV" },
  "cv-ats": { es: "CV", en: "CV" },
  "letter-engineer": { es: "Carta de presentación", en: "Cover letter" },
  "letter-lead": { es: "Carta de presentación", en: "Cover letter" },
};

const JOBS = EXPERIENCE.filter((job) => job.bullets.length);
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
      <p><a href={`mailto:${ME.email}`}>{ME.email}</a></p>
      <p>{link(ME.linkedin)} | {link(ME.github)} | {link(ME.site)}</p>
      <h2>{t.summary}</h2>
      <p>{PROFILE[lang]}</p>
      <h2>{t.experience}</h2>
      {JOBS.map((job) => (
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

/* ── For people: the site's own type and single accent, on one page ── */
const PRETTY_CSS = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; print-color-adjust: exact; }
.sheet { width: 210mm; height: 296.8mm; overflow: hidden; padding: 13mm 16mm 12mm; display: flex; flex-direction: column; justify-content: space-between; background: #fff; color: #17171a; font: 400 8.7pt/1.33 "Instrument Sans", Arial, sans-serif; }
a { color: inherit; text-decoration: none; } ul { list-style: none; }
header { display: flex; justify-content: space-between; align-items: end; }
header h1 { font-size: 23pt; font-weight: 600; letter-spacing: -.01em; word-spacing: .1em; white-space: nowrap; line-height: 1.04; } header h1 span { display: block; color: #65656d; }
header div { text-align: right; color: #65656d; }
.pitch { font-size: 11pt; line-height: 1.4; max-width: 158mm; }
h2 { font-size: 8.7pt; font-weight: 600; } h2, .sheet--letter li b { justify-self: start; align-self: start; width: fit-content; padding: 0 1.8mm; border-radius: 3mm; background: #a5e0b5; }
.gig { display: grid; grid-template-columns: 33mm 1fr; padding: 1.7mm 0; border-top: .25mm solid #dedee3; break-inside: avoid; }
.gig > p { color: #65656d; } .gig h3 { font-size: 9.8pt; font-weight: 600; } .gig h3 span { font-weight: 400; color: #65656d; }
.pair { display: grid; grid-template-columns: 33mm 1fr; row-gap: 1.2mm; border-top: .25mm solid #dedee3; padding-top: 2.6mm; }
.sheet--letter { justify-content: flex-start; padding: 20mm 24mm; font-size: 11.4pt; line-height: 1.55; }
.sheet--letter header { margin-bottom: 18mm; } .sheet--letter h1 { font-size: 20pt; } .sheet--letter header div { font-size: 9.4pt; line-height: 1.45; }
.sheet--letter > p { margin-bottom: 4.6mm; } .sheet--letter ul { margin: 1mm 0 6mm; border-bottom: .25mm solid #dedee3; }
.sheet--letter li { display: grid; grid-template-columns: 33mm 1fr; padding: 2.6mm 0; border-top: .25mm solid #dedee3; } .sheet--letter li b { font-weight: 600; }
.sheet--letter .sign { font-weight: 600; font-size: 13pt; }`;

function Top({ lang }: { lang: Lang }) {
  return (
    <header>
      <h1>{ME.name}<span>{UI.headline[lang]}</span></h1>
      <div><p><a href={`mailto:${ME.email}`}>{ME.email}</a></p><p>{link(ME.linkedin)}</p><p>{link(ME.github)}</p><p>{link(ME.site)}</p></div>
    </header>
  );
}

function Gig({ job, lang }: { job: Job; lang: Lang }) {
  return (
    <div className="gig">
      <p>{`${year(job.from)} - ${year(job.to) ?? T[lang].today}`}</p>
      <div>
        <h3>{job.company}<span>{`, ${job.role[lang].replace(/ \(.*\)/, "")}`}</span></h3>
        <ul>{job.bullets.slice(0, 2).map((b) => <li key={b.en}>{b[lang]}</li>)}</ul>
      </div>
    </div>
  );
}

function Pretty({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <div className="sheet">
      <Top lang={lang} />
      <p className="pitch">{UI.intro[lang]}</p>
      <div><h2 style={{ marginBottom: "2mm" }}>{t.experience}</h2>{JOBS.map((job) => <Gig key={job.id} job={job} lang={lang} />)}</div>
      <div className="pair">
        <h2>{t.skills}</h2><p>{TOP_SKILLS.join(", ")}</p>
        <h2>{t.education}</h2><p>{`${EDUCATION.degree[lang]}, UADE (${EDUCATION.from} - ${EDUCATION.to})`}</p>
        <h2>{t.languages}</h2><p>{LANGUAGES.map((l) => `${l.name[lang]} (${l.level[lang]})`).join(", ")}</p>
      </div>
    </div>
  );
}

function Letter({ id, lang }: { id: keyof typeof LETTERS; lang: Lang }) {
  const l = LETTERS[id][lang];
  return (
    <div className="sheet sheet--letter">
      <Top lang={lang} />
      <p>{l.opening}</p>
      {l.body.map((p) => <p key={p}>{p}</p>)}
      <ul>{l.points.map(([k, v]) => <li key={k}><b>{k}</b><span>{v.charAt(0).toUpperCase() + v.slice(1)}</span></li>)}</ul>
      <p>{l.closing}</p>
      <p>{T[lang].bye}</p>
      <p className="sign">{ME.name}</p>
    </div>
  );
}

function print(id: DocId, lang: Lang, body: React.ReactElement, css: string, fonts = true) {
  const html = path.join(tmp, `${id}-${lang}.html`);
  writeFileSync(html, `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${ME.name} - ${TITLES[id][lang]}</title>
${fonts ? '<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&display=block" rel="stylesheet">' : ""}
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
