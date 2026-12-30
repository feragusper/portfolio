import type { MetadataRoute } from "next";
import { LANGS } from "@/content/types";
import { SITE_URL } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(LANGS.map((l) => [l, `${SITE_URL}/${l}`]));
  return LANGS.map((lang) => ({ url: `${SITE_URL}/${lang}`, alternates: { languages } }));
}
