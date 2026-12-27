import type { MetadataRoute } from "next";
import { LANGS } from "@/content/types";
import { href, PATHS, SITE_URL, type PageId } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(PATHS) as PageId[]).flatMap((page) =>
    LANGS.map((lang) => ({
      url: `${SITE_URL}${href(lang, page)}`,
      alternates: { languages: Object.fromEntries(LANGS.map((l) => [l, `${SITE_URL}${href(l, page)}`])) },
    })),
  );
}
