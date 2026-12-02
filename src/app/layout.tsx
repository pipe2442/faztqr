import type { Metadata } from "next";
import { Figtree, Geist_Mono } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Free Permanent QR Code Generator | FaztQR",
  description:
    "Create free static QR codes for links, text, Wi-Fi and WhatsApp. Permanent, never expiring, with no sign-up and no redirects. Customize colors and logo, and download as PNG or SVG.",
  keywords: [
    "QR code generator",
    "free QR code",
    "permanent QR code",
    "static QR code",
    "Wi-Fi QR code",
    "WhatsApp QR code",
  ],
};

// Aplica el tema guardado antes del primer pintado para evitar el parpadeo.
const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem("theme")==="dark"?"dark":"light"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${figtree.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
