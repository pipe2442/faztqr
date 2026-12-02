import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import QrGenerator from "@/components/QrGenerator";
import ThemeToggle from "@/components/ThemeToggle";

const FAQ = [
  {
    q: "Do the codes expire?",
    a: "No. The content is stored inside the code itself, with no servers or redirects in between. It keeps working as long as the destination it points to exists, even if this site disappears.",
  },
  {
    q: "Do they work offline?",
    a: "The code can be scanned without a connection. If it contains a link, opening the page still needs internet. Text and Wi-Fi network details can be read without it.",
  },
  {
    q: "How is this different from a dynamic QR code?",
    a: "A dynamic QR points to a short link you can change later, but it stops working when you stop paying. A static one can't be edited, and in exchange it is free and permanent.",
  },
  {
    q: "Which format should I download for printing?",
    a: "SVG for print shops and large signs, because it scales without losing sharpness. PNG at 1024 px or more for documents and screens.",
  },
  {
    q: "Can I put my logo in the center?",
    a: "Yes. When you upload it we switch on high error correction so the code stays scannable. Always test with your phone before printing.",
  },
];

export default function Home() {
  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/logo.png" alt="" width={36} height={36} priority className="h-9 w-9 rounded-[10px] border border-line" />
            <span className="text-xl font-bold tracking-[-0.01em]">FaztQR</span>
          </Link>
          <nav className="flex items-center gap-3">
            <span className="hidden rounded-full bg-accent-soft px-3 py-1.5 text-sm font-semibold text-accent-text sm:inline">
              Free · No sign-up
            </span>
            <a href="#faq" className="px-2 text-sm font-medium text-muted transition hover:text-ink">
              FAQ
            </a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main>
        <QrGenerator />
      </main>

      <section id="faq" className="scroll-mt-6">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-16">
          <h2 className="text-3xl font-bold leading-tight tracking-[-0.01em] text-balance">
            Frequently asked questions
          </h2>
          <div className="divide-y divide-line border-y border-line">
            {FAQ.map(({ q, a }) => (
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
          <span>Everything is generated in your browser. Your data never leaves your device.</span>
        </div>
      </footer>
    </>
  );
}
