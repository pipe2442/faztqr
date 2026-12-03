"use client";

import Link from "next/link";
import { LOCALES, pathFor, type Lang } from "@/i18n/config";

// Elegir idioma a mano guarda una cookie: desde entonces manda sobre la detección automática.
function remember(lang: Lang) {
  try {
    document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`;
  } catch {
    /* sin cookies: el enlace sigue funcionando */
  }
}

export default function LanguageSwitch({ lang, label }: { lang: Lang; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex rounded-[10px] bg-well p-1 text-sm font-semibold">
      {LOCALES.map((l) => {
        const active = l === lang;
        return (
          <Link
            key={l}
            href={pathFor(l)}
            hrefLang={l}
            lang={l}
            aria-current={active ? "true" : undefined}
            onClick={() => remember(l)}
            className={`rounded-lg px-2.5 py-1.5 uppercase transition ${
              active ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink"
            }`}
          >
            {l}
          </Link>
        );
      })}
    </div>
  );
}
