/**
 * Draws the share images and the icons with the site's own screens and styles.
 * Needs Google Chrome installed; set CHROME to use another Chromium.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Screen, { SHAPES } from "../components/Screen";
import { ME } from "../content/profile";
import { LANGS, type Lang } from "../content/types";
import { UI } from "../content/ui";
import type { ScreenId } from "../content/work";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const ROOT = path.join(__dirname, "..");
const css = readFileSync(path.join(ROOT, "app/globals.css"), "utf8").replace(/@import[^;]+;/, "");
const tmp = mkdtempSync(path.join(tmpdir(), "share-"));

function shoot(name: string, body: React.ReactElement, width: number, height: number, out: string) {
  const html = path.join(tmp, `${name}.html`);
  writeFileSync(html, `<!doctype html><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@500;600&display=block" rel="stylesheet">
<style>${css}
* { box-sizing: border-box; margin: 0; animation: none !important; } body { width: ${width}px; height: ${height}px; overflow: hidden; }
* { transition: none !important; } .site { --font-sans: "Instrument Sans"; }
</style>${renderToStaticMarkup(body)}`);
  execFileSync(CHROME, ["--headless=new", "--hide-scrollbars", "--force-device-scale-factor=1", `--user-data-dir=${tmp}/profile`, `--window-size=${width},${height}`, "--virtual-time-budget=8000", `--screenshot=${out}`, `file://${html}`], { stdio: "ignore", timeout: 60_000 });
}

const SPOTS: [ScreenId, React.CSSProperties][] = [["swiftkey", { left: 90, top: 330 }], ["mercadolibre", { right: 90, top: 330 }], ["gulfstream", { left: 290, top: 276 }]];

function Share({ lang }: { lang: Lang }) {
  return (
    <div className="site" style={{ position: "relative", width: 1200, height: 630, overflow: "hidden", background: "#fff", textAlign: "center" }}>
      <h1 style={{ fontSize: 84, letterSpacing: "-.045em", lineHeight: 1, paddingTop: 58 }}>{ME.name}<span style={{ display: "block", color: "#65656d" }}>{UI.headline[lang]}</span></h1>
      {SPOTS.map(([id, spot]) => (
        <div key={id} className="device" data-shape={SHAPES[id]} style={{ position: "absolute", ...spot, "--tall": "540px", "--wide": "620px" } as React.CSSProperties}><Screen id={id} lang={lang} /></div>
      ))}
    </div>
  );
}

/** An F with one stroke in the accent: my part of the work, as in the screens. Sits on a 4-unit grid, so it stays sharp at 16 px. */
const Icon = ({ radius }: { radius: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx={radius} fill="#17171a" /><path d="M16 12H48V24H28V52H16Z" fill="#fff" /><rect x="28" y="28" width="16" height="12" fill="#a5e0b5" /></svg>
);

mkdirSync(path.join(ROOT, "public/share"), { recursive: true });
for (const lang of LANGS) shoot(lang, <Share lang={lang} />, 1200, 630, path.join(ROOT, `public/share/${lang}.png`));
writeFileSync(path.join(ROOT, "app/icon.svg"), renderToStaticMarkup(<Icon radius={15} />));
shoot("apple", <div style={{ width: 180, height: 180 }}><Icon radius={0} /></div>, 180, 180, path.join(ROOT, "app/apple-icon.png"));
rmSync(tmp, { recursive: true, force: true });
console.log("Done: public/share, app/icon.svg, app/apple-icon.png");
