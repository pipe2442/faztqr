import { NextResponse, type NextRequest } from "next/server";
import { ES_COUNTRIES } from "@/i18n/config";

// Elige el idioma de quien entra por "/" y deja el resto de rutas tal cual.
//   1. Cookie "lang" (elección manual con el selector EN/ES).
//   2. País por IP (Vercel o Cloudflare) o, sin eso, el deducido por zona horaria en el navegador.
//   3. Idioma del navegador.
// El inglés vive en "/" (se reescribe a /en) y el español en /es.
function pickLang(req: NextRequest, country: string): "en" | "es" {
  const saved = req.cookies.get("lang")?.value;
  if (saved === "en" || saved === "es") return saved;
  if (ES_COUNTRIES.has(country)) return "es";
  const first = (req.headers.get("accept-language") ?? "").split(",")[0]?.trim().toLowerCase() ?? "";
  return first.startsWith("es") ? "es" : "en";
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // /en es la ruta interna del inglés: la URL pública es "/".
  if (pathname === "/en") {
    const url = req.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url, 308);
  }

  // País por IP si la plataforma lo informa; si no, el que dedujo el navegador por su zona horaria (cookie "ctry").
  const country = (
    req.headers.get("x-vercel-ip-country") ??
    req.headers.get("cf-ipcountry") ??
    req.cookies.get("ctry")?.value ??
    ""
  ).toUpperCase();
  const lang = pickLang(req, country);

  const url = req.nextUrl.clone();
  url.pathname = lang === "es" ? "/es" : "/en";
  const res = lang === "es" ? NextResponse.redirect(url) : NextResponse.rewrite(url);

  // El país sirve para preseleccionar el prefijo en WhatsApp. No identifica a la persona.
  if (/^[A-Z]{2}$/.test(country)) {
    res.cookies.set("ctry", country, { path: "/", maxAge: 60 * 60 * 24 * 30, sameSite: "lax" });
  }
  // La respuesta depende de la cookie, el país y el idioma del navegador.
  res.headers.set("Vary", "Cookie, Accept-Language");
  return res;
}

export const config = { matcher: ["/", "/en"] };
