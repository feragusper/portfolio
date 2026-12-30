"use client";

import Link from "next/link";
import { ME } from "@/content/profile";
import type { Lang } from "@/content/types";
import { UI } from "@/content/ui";

/** The top bar. `path` is the page without its language, so that switching language stays on it. */
export default function Bar({ lang, path = "" }: { lang: Lang; path?: string }) {
  const other = lang === "es" ? "en" : "es";
  return (
    <header className="site__bar">
      <Link className="site__name" href={`/${lang}`}>{ME.name}</Link>
      <nav aria-label={UI.sections[lang]}>
        <Link href={`/${lang}#projects`}>{UI.projects[lang]}</Link>
        <Link href={`/${lang}#experience`}>{UI.experience[lang]}</Link>
        <Link href={`/${lang}#contact`}>{UI.contact[lang]}</Link>
        <Link href={`/${other}${path}`} hrefLang={other} lang={other} data-umami-event="language-toggle" data-umami-event-to={other}
          onClick={() => { document.cookie = `lang=${other}; path=/; max-age=31536000; samesite=lax`; }}>{other.toUpperCase()}</Link>
      </nav>
    </header>
  );
}
