"use client";

import { DOCS, docUrl } from "@/content/documents";
import { useLang, useUi } from "@/lib/client";

/** CVs and cover letters as sheets of paper on the table. */
export default function Documents() {
  const lang = useLang();
  const { contact } = useUi();
  const other = lang === "es" ? "en" : "es";
  return (
    <ul className="papers" aria-label={contact.docs}>
      {DOCS.map((d) => (
        <li key={d.id} className="papers__sheet" style={{ "--tint": d.color } as React.CSSProperties}>
          <a href={docUrl(d.id, lang)} target="_blank" rel="noopener" data-umami-event="cv-download" data-umami-event-format={`${d.id}-${lang}`}>
            <span className={`papers__art papers__art--${d.kind}`} aria-hidden><i /><i /><i /><i /></span>
            <b>{d.title[lang]}</b>
            <span>{d.note[lang]}</span>
          </a>
          <a className="papers__other" href={docUrl(d.id, other)} hrefLang={other} target="_blank" rel="noopener" aria-label={`${d.title[lang]}, ${contact.other}`} data-umami-event="cv-download" data-umami-event-format={`${d.id}-${other}`}>{contact.other}</a>
        </li>
      ))}
    </ul>
  );
}
