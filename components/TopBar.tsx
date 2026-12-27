"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ME } from "@/content/profile";
import { useLang, useUi } from "@/lib/client";
import { href } from "@/lib/routes";

export default function TopBar() {
  const lang = useLang();
  const { nav } = useUi();
  const pathname = usePathname();
  const other = lang === "es" ? "en" : "es";

  return (
    <header className="topbar">
      <Link href={href(lang, "home")} className="topbar__name">Fer Pérez</Link>
      <nav aria-label={nav.quick}>
        <Link href={href(lang, "summary")} className="topbar__hurry" aria-current={pathname === href(lang, "summary") ? "page" : undefined} data-umami-event="hurry">{nav.hurry}</Link>
        <a className="topbar__extra" href="/cv/fernando-perez-short.pdf" target="_blank" rel="noopener" data-umami-event="cv-download" data-umami-event-format="short">CV</a>
        <a className="topbar__extra" href={`mailto:${ME.email}`} data-umami-event="social-click" data-umami-event-network="email">{nav.write}</a>
        <Link
          href={pathname.replace(/^\/(es|en)/, `/${other}`)}
          hrefLang={other} lang={other} scroll={false}
          data-umami-event="language-toggle" data-umami-event-to={other}
          onClick={() => { document.cookie = `lang=${other}; path=/; max-age=31536000; samesite=lax`; }}
        >
          {nav.other}
        </Link>
      </nav>
    </header>
  );
}
