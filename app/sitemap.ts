import type { MetadataRoute } from "next";
import { LANGS } from "@/content/types";
import { WORK } from "@/content/work";
import { SITE_URL } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...WORK.map((w) => `/${w.id}`)].flatMap((path) => {
    const languages = Object.fromEntries(LANGS.map((l) => [l, `${SITE_URL}/${l}${path}`]));
    return LANGS.map((lang) => ({ url: languages[lang], alternates: { languages } }));
  });
}
