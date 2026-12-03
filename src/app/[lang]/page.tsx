import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronDown } from "lucide-react";
import QrGenerator from "@/components/QrGenerator";
import LanguageSwitch from "@/components/LanguageSwitch";
import { hasLocale, pathFor } from "@/i18n/config";
import { getDictionary } from "@/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);

  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href={pathFor(lang)} className="flex items-center gap-2.5">
            <Image src="/logo.png" alt="" width={36} height={36} priority className="h-9 w-9 rounded-[10px] border border-line" />
            <span className="text-xl font-bold tracking-[-0.01em]">FaztQR</span>
          </Link>
          <nav className="flex items-center gap-2 sm:gap-3">
            <span className="hidden rounded-full bg-accent-soft px-3 py-1.5 text-sm font-semibold text-accent-text md:inline">
              {d.header.free}
            </span>
            <a href="#faq" className="px-2 text-sm font-medium text-muted transition hover:text-ink">
              {d.header.faq}
            </a>
            <LanguageSwitch lang={lang} label={d.header.language} />
          </nav>
        </div>
      </header>

      <main>
        <QrGenerator lang={lang} dict={d} />
      </main>

      <section id="faq" className="scroll-mt-6">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-16">
          <h2 className="text-3xl font-bold leading-tight tracking-[-0.01em] text-balance">{d.faq.title}</h2>
          <div className="divide-y divide-line border-y border-line">
            {d.faq.items.map(({ q, a }) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium [&::-webkit-details-marker]:hidden">
                  {q}
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </summary>
                <p className="mt-3 max-w-[62ch] leading-relaxed text-muted">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span className="text-base font-bold text-ink">FaztQR</span>
          <span>{d.footer}</span>
        </div>
      </footer>
    </>
  );
}
