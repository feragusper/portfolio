import { NextResponse, type NextRequest } from "next/server";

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
  const lang = pickLang(request);
  const { pathname, search } = request.nextUrl;
  // The old pet projects page now lives in the workshop.
  const path = pathname === "/projects" ? "/vida" : pathname === "/" ? "" : pathname;
  const target = new URL(`/${lang}${path}${search}`, request.url);
  if (pathname === "/projects") target.hash = "taller";
  const response = NextResponse.redirect(target);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = { matcher: ["/", "/projects", "/trabajo", "/vida", "/resumen", "/contacto"] };
