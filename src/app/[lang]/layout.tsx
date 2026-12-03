import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Figtree, Geist_Mono } from "next/font/google";
import { LOCALES, hasLocale, pathFor } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { geoScript } from "@/i18n/geoScript";
import "../globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Dominio público del sitio: se usa para canónicos y hreflang. Configúralo con NEXT_PUBLIC_SITE_URL.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://faztqr.app";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
      canonical: pathFor(lang),
      languages: { en: pathFor("en"), es: pathFor("es"), "x-default": pathFor("en") },
    },
    openGraph: { title: meta.title, description: meta.description, locale: lang === "es" ? "es_419" : "en_US", type: "website" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html
      lang={lang}
      className={`${figtree.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: geoScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
