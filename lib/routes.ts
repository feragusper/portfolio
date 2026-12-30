import type { Metadata } from "next";
import { LANGS, type Lang } from "@/content/types";
import { UI } from "@/content/ui";
import type { Work } from "@/content/work";

export const SITE_URL = "https://feragusper.vercel.app";

export function pageMetadata(lang: Lang, work?: Work): Metadata {
  const path = work ? `/${work.id}` : "";
  const title = work ? `${work.name}. Fernando Pérez` : UI.title[lang], description = work ? work.what[lang] : UI.intro[lang], url = `/${lang}${path}`;
  const image = { url: `/share/${lang}.png`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical: url, languages: { ...Object.fromEntries(LANGS.map((l) => [l, `/${l}${path}`])), "x-default": work ? `/en${path}` : "/" } },
    openGraph: { title, description, url, siteName: "Fernando Pérez", type: "website", locale: lang === "es" ? "es_ES" : "en_US", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
