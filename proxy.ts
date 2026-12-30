import { NextResponse, type NextRequest } from "next/server";
import { OLD_PAGES } from "@/lib/old-pages";

/** Sends URLs without a language to /es or /en: saved choice first, then the browser's preference. */
function pickLang(request: NextRequest): "es" | "en" {
  const saved = request.cookies.get("lang")?.value;
  if (saved === "es" || saved === "en") return saved;

  const preferred = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { lang: tag.split("-")[0], q: q ? Number(q.split("=")[1]) : 1 };
    })
    .filter(({ lang, q }) => (lang === "es" || lang === "en") && q > 0)
    .sort((a, b) => b.q - a.q)[0];
  return preferred?.lang === "es" ? "es" : "en";
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const target = new URL(`/${pickLang(request)}${search}`, request.url);
  target.hash = OLD_PAGES[pathname] ?? "";
  const response = NextResponse.redirect(target);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = { matcher: ["/", "/projects", "/trabajo", "/vida", "/resumen", "/contacto"] };
