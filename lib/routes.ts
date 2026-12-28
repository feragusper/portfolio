import type { Metadata } from "next";
import { LANGS, type Lang } from "@/content/types";
import { UI } from "@/content/ui";

export const SITE_URL = "https://feragusper.vercel.app";

/** Path of each page after the language prefix. */
export const PATHS = { home: "", work: "/trabajo", life: "/vida", summary: "/resumen", contact: "/contacto" } as const;
export type PageId = keyof typeof PATHS;

export const href = (lang: Lang, page: PageId) => `/${lang}${PATHS[page]}`;

export function pageMetadata(lang: Lang, page: PageId): Metadata {
  const { title, description } = UI[lang].meta[page];
  const image = { url: `/share/${lang}.png`, width: 1200, height: 630, alt: UI[lang].meta.home.title };
  return {
    title,
    description,
    alternates: {
      canonical: href(lang, page),
      languages: { ...Object.fromEntries(LANGS.map((l) => [l, href(l, page)])), "x-default": PATHS[page] || "/" },
    },
    openGraph: { title, description, url: href(lang, page), siteName: "Fernando Pérez", type: "website", locale: lang === "es" ? "es_ES" : "en_US", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
