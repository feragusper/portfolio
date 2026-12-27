import type { Metadata } from "next";
import { LANGS } from "@/content/types";
import { UI } from "@/content/ui";
import { fontVars } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = { title: "404. Fernando Pérez" };

/** The URL has no valid language here, so the page speaks both. */
export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body className={`site lost ${fontVars}`}>
        <main>
          {LANGS.map((lang) => (
            <section key={lang} lang={lang}>
              <h1>{UI[lang].notFound.title}</h1>
              <p>{UI[lang].notFound.line}</p>
              <a className="card-open" href={`/${lang}`}>{UI[lang].notFound.back}</a>
            </section>
          ))}
        </main>
      </body>
    </html>
  );
}
