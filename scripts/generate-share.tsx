/**
 * Draws the share images and the icons with the site's own avatar and styles.
 * Needs Google Chrome installed; set CHROME to use another Chromium.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Avatar, { AvatarHead } from "../components/Avatar";
import { CHAPTERS } from "../content/chapters";
import { ME } from "../content/profile";
import { LANGS, type Lang } from "../content/types";
import { UI } from "../content/ui";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const ROOT = path.join(__dirname, "..");
const css = readFileSync(path.join(ROOT, "app/globals.css"), "utf8").replace(/@import[^;]+;/, "");
const tmp = mkdtempSync(path.join(tmpdir(), "share-"));

const WALLS = ["#2747d9", "#6fe0c1", "#ff7b3d", "#ffd23f"];

function shoot(name: string, body: React.ReactElement, width: number, height: number, out: string) {
  const html = path.join(tmp, `${name}.html`);
  writeFileSync(html, `<!doctype html><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Bowlby+One&family=Figtree:wght@700&display=block" rel="stylesheet">
<style>${css}
* { box-sizing: border-box; margin: 0; animation: none !important; } body { width: ${width}px; height: ${height}px; overflow: hidden; }
.site { --font-display: "Bowlby One"; --font-body: "Figtree"; min-height: 0; }
</style>${renderToStaticMarkup(body)}`);
  execFileSync(CHROME, ["--headless=new", "--hide-scrollbars", "--force-device-scale-factor=1", `--user-data-dir=${tmp}/profile`, `--window-size=${width},${height}`, "--virtual-time-budget=8000", `--screenshot=${out}`, `file://${html}`], { stdio: "ignore", timeout: 60_000 });
}

function Share({ lang }: { lang: Lang }) {
  const [one, many] = UI[lang].home.title;
  return (
    <div className="site" style={{ width: 1200, height: 630, overflow: "hidden", display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
      {CHAPTERS.map((c, i) => (
        <div key={c.id} style={{ position: "relative", background: WALLS[i], height: 630 }}>
          <div style={{ position: "absolute", inset: "auto 0 0", height: 96, background: "#14213d" }} />
          <div style={{ position: "absolute", left: 62, bottom: 58, width: 176, height: 359 }}><Avatar age={c.id} /></div>
          <b style={{ position: "absolute", left: 0, right: 0, bottom: 14, textAlign: "center", color: "#fff6e0", fontSize: 26 }}>{c.from}</b>
        </div>
      ))}
      <div style={{ position: "absolute", top: 40, left: 48, right: 48, background: "#fff6e0", borderRadius: 18, padding: "20px 32px 22px" }}>
        <h1 style={{ fontSize: 58, whiteSpace: "nowrap" }}>{one} {many}</h1>
        <p style={{ fontSize: 28, fontWeight: 700, marginTop: 8 }}>{ME.name}, {ME.title[lang]}</p>
      </div>
    </div>
  );
}

const head = <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#ffd23f" /><g transform="translate(-20 -6) scale(.42)"><AvatarHead age="experto" /></g></svg>;

mkdirSync(path.join(ROOT, "public/share"), { recursive: true });
for (const lang of LANGS) shoot(lang, <Share lang={lang} />, 1200, 630, path.join(ROOT, `public/share/${lang}.png`));
writeFileSync(path.join(ROOT, "app/icon.svg"), renderToStaticMarkup(head).replace('<rect width="64" height="64"', '<rect width="64" height="64" rx="14"'));
shoot("apple", <div style={{ width: 180, height: 180 }}>{head}</div>, 180, 180, path.join(ROOT, "app/apple-icon.png"));
rmSync(tmp, { recursive: true, force: true });
console.log("Done: public/share, app/icon.svg, app/apple-icon.png");
