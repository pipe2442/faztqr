"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type QRCodeStyling from "qr-code-styling";
import type { CornerSquareType, DotType, Options } from "qr-code-styling";
import {
  Check,
  ChevronDown,
  CircleCheck,
  Download,
  ImagePlus,
  Link as LinkIcon,
  MessageCircle,
  ShieldCheck,
  TriangleAlert,
  Type,
  Wifi,
  X,
} from "lucide-react";
import {
  formatUrl,
  formatWhatsApp,
  formatWifi,
  type WifiSecurity,
} from "@/utils/qrFormatters";
import { legibility, printSizeCm } from "@/utils/qrLegibility";
import { DIAL_BY_COUNTRY, type Lang } from "@/i18n/config";
import type { Dict } from "@/i18n";

type QrType = "url" | "text" | "wifi" | "whatsapp";

const ICON = { strokeWidth: 1.75 } as const;

const INTENTS: { id: QrType; Icon: typeof LinkIcon }[] = [
  { id: "url", Icon: LinkIcon },
  { id: "wifi", Icon: Wifi },
  { id: "whatsapp", Icon: MessageCircle },
  { id: "text", Icon: Type },
];

const ROYAL = "#1d4ed8";
const INK = "#111111";

// Colores de un toque. "Inverted" es el único con fondo oscuro.
const PALETTES = [
  { id: "black" as const, dots: INK, corners: INK, bg: "#ffffff" },
  { id: "blue" as const, dots: ROYAL, corners: ROYAL, bg: "#ffffff" },
  { id: "berry" as const, dots: "#be185d", corners: "#be185d", bg: "#ffffff" },
  { id: "orange" as const, dots: "#c2410c", corners: "#c2410c", bg: "#ffffff" },
  { id: "inverted" as const, dots: "#ffffff", corners: "#ffffff", bg: INK },
];

// Dibujo de cada estilo: cuatro módulos como los que verá el código.
function DotGlyph({ shape }: { shape: string }) {
  return (
    <span className="grid grid-cols-2 gap-[3px]" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className={`h-[7px] w-[7px] bg-current ${shape}`} />
      ))}
    </span>
  );
}

function CornerGlyph({ shape }: { shape: string }) {
  return <span className={`block h-[17px] w-[17px] border-[3px] border-current ${shape}`} aria-hidden />;
}

const DOT_TYPES: { value: DotType; glyph: React.ReactNode }[] = [
  { value: "square", glyph: <DotGlyph shape="" /> },
  { value: "rounded", glyph: <DotGlyph shape="rounded-[2px]" /> },
  { value: "dots", glyph: <DotGlyph shape="rounded-full" /> },
  { value: "classy-rounded", glyph: <DotGlyph shape="rounded-tr-[4px] rounded-bl-[4px]" /> },
];

const CORNER_TYPES: { value: CornerSquareType; glyph: React.ReactNode }[] = [
  { value: "square", glyph: <CornerGlyph shape="" /> },
  { value: "extra-rounded", glyph: <CornerGlyph shape="rounded-[6px]" /> },
  { value: "dot", glyph: <CornerGlyph shape="rounded-full" /> },
];

const COUNTRY_CODES = ["54", "591", "55", "56", "57", "506", "53", "1809", "593", "503", "34", "1", "502", "504", "52", "505", "507", "595", "51", "598", "58"];

// El país detectado por el servidor viaja en una cookie; se lee sin provocar diferencias de hidratación.
const noopSubscribe = () => () => {};
function readDetectedDial(): string | null {
  const m = document.cookie.match(/(?:^|;\s*)ctry=([A-Z]{2})/);
  return (m && DIAL_BY_COUNTRY[m[1]]) || null;
}

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

// La vista previa se dibuja al doble de su tamaño visible para que se vea nítida.
const PREVIEW_SIZE = 560;
const PLACEHOLDER_DATA = "https://faztqr.app";
const DOWNLOAD_SIZES = [512, 1024, 2048] as const;
type DownloadSize = (typeof DOWNLOAD_SIZES)[number];

// Forma: superficies 16px, controles 10px.
const inputCls =
  "w-full rounded-[10px] border border-line bg-surface px-3.5 py-3 text-base text-ink placeholder:text-muted/70 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25 disabled:cursor-not-allowed disabled:opacity-50";
const labelCls = "mb-2 block text-sm font-semibold text-ink";

interface Style {
  dotsColor: string;
  cornersColor: string;
  bgColor: string;
  dotsType: DotType;
  cornersType: CornerSquareType;
  logo: string | null;
}

function buildOptions(data: string, style: Style, size: number): Options {
  return {
    width: size,
    height: size,
    type: "canvas",
    data,
    margin: 8,
    image: style.logo ?? undefined,
    qrOptions: { errorCorrectionLevel: style.logo ? "H" : "M" },
    imageOptions: { crossOrigin: "anonymous", margin: 6, imageSize: 0.35 },
    dotsOptions: { color: style.dotsColor, type: style.dotsType },
    cornersSquareOptions: { color: style.cornersColor, type: style.cornersType },
    cornersDotOptions: { color: style.cornersColor },
    backgroundOptions: { color: style.bgColor },
  };
}

function Segmented<T extends string | number>({
  label,
  options,
  value,
  onChange,
  tone = "light",
}: {
  label: string;
  options: { value: T; label: string; glyph?: React.ReactNode }[];
  value: T;
  onChange: (v: T) => void;
  tone?: "light" | "panel";
}) {
  const onPanel = tone === "panel";
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={`grid auto-cols-fr grid-flow-col gap-1 rounded-[10px] p-1 ${onPanel ? "bg-surface" : "bg-well"}`}
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={`tnum rounded-lg px-2 text-sm font-semibold transition active:scale-[0.98] ${
              o.glyph ? "flex flex-col items-center gap-1.5 py-2.5 text-xs" : "py-2"
            } ${
              active
                ? onPanel
                  ? "bg-accent-soft text-accent-text"
                  : "bg-surface text-ink shadow-sm"
                : "text-muted hover:text-ink"
            }`}
          >
            {o.glyph}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function Select({
  id,
  value,
  onChange,
  children,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputCls} appearance-none pr-10`}
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
        {...ICON}
        aria-hidden
      />
    </div>
  );
}

function Step({ n, title }: { n: number; title: string }) {
  return (
    <h2 className="mb-4 flex items-center gap-3 text-lg font-bold tracking-[-0.01em] text-ink">
      <span className="tnum grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent-soft text-sm font-bold text-accent-text">
        {n}
      </span>
      {title}
    </h2>
  );
}

export default function QrGenerator({ lang, dict: d }: { lang: Lang; dict: Dict }) {
  // Contenido
  const [type, setType] = useState<QrType>("url");
  const [url, setUrl] = useState("");
  const [text, setText] = useState("");
  const [ssid, setSsid] = useState("");
  const [wifiPass, setWifiPass] = useState("");
  const [security, setSecurity] = useState<WifiSecurity>("WPA");
  const [hidden, setHidden] = useState(false);
  const [countryChoice, setCountryChoice] = useState<string | null>(null);
  const detectedDial = useSyncExternalStore(noopSubscribe, readDetectedDial, () => null);
  const country = countryChoice ?? detectedDial ?? (lang === "es" ? "52" : "1");
  const [phone, setPhone] = useState("");
  const [waMessage, setWaMessage] = useState("");

  // Estilo
  const [dotsColor, setDotsColor] = useState(INK);
  const [cornersColor, setCornersColor] = useState(INK);
  const [bgColor, setBgColor] = useState("#ffffff");
  const [dotsType, setDotsType] = useState<DotType>("square");
  const [cornersType, setCornersType] = useState<CornerSquareType>("square");
  const [logo, setLogo] = useState<string | null>(null);
  const [logoName, setLogoName] = useState("");
  const [size, setSize] = useState<DownloadSize>(1024);
  const [busy, setBusy] = useState<"png" | "svg" | null>(null);
  const [done, setDone] = useState<"png" | "svg" | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const qrRef = useRef<QRCodeStyling | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const value = useMemo(() => {
    switch (type) {
      case "url":
        return formatUrl(url);
      case "text":
        return text.trim();
      case "wifi":
        return formatWifi({ ssid, password: wifiPass, security, hidden });
      case "whatsapp":
        return formatWhatsApp(country, phone, waMessage);
    }
  }, [type, url, text, ssid, wifiPass, security, hidden, country, phone, waMessage]);

  const style = useMemo<Style>(
    () => ({ dotsColor, cornersColor, bgColor, dotsType, cornersType, logo }),
    [dotsColor, cornersColor, bgColor, dotsType, cornersType, logo],
  );

  const hasValue = value.length > 0;
  const intentText = d.intents[type];
  const countryOptions = useMemo(
    () =>
      COUNTRY_CODES.map((code) => ({ code, label: `${d.countries[code]} (+${code})` })).sort((a, b) =>
        a.label.localeCompare(b.label, lang),
      ),
    [d, lang],
  );
  const options = useMemo(
    () => buildOptions(hasValue ? value : PLACEHOLDER_DATA, style, PREVIEW_SIZE),
    [hasValue, value, style],
  );
  const read = useMemo(() => legibility(dotsColor, bgColor), [dotsColor, bgColor]);
  const ratioText = read.ratio.toLocaleString(lang, { maximumFractionDigits: 1 });
  const cm = printSizeCm(size).toLocaleString(lang, { maximumFractionDigits: 1 });
  const inch = (size / 300).toLocaleString(lang, { maximumFractionDigits: 1 });

  // Crea la instancia la primera vez (solo cliente) y después solo la actualiza.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!qrRef.current) {
        const { default: QRCodeStylingCtor } = await import("qr-code-styling");
        if (cancelled || qrRef.current || !containerRef.current) return;
        const qr = new QRCodeStylingCtor(options);
        qr.append(containerRef.current);
        qrRef.current = qr;
        return;
      }
      qrRef.current.update(options);
    })();
    return () => {
      cancelled = true;
    };
  }, [options]);

  // Limpieza al desmontar.
  useEffect(() => {
    const container = containerRef.current;
    return () => {
      qrRef.current = null;
      container?.replaceChildren();
    };
  }, []);

  function onLogoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setLogo(typeof reader.result === "string" ? reader.result : null);
      setLogoName(file.name);
    };
    reader.readAsDataURL(file);
  }

  function removeLogo() {
    setLogo(null);
    setLogoName("");
    if (fileRef.current) fileRef.current.value = "";
  }

  function applyPalette(p: (typeof PALETTES)[number]) {
    setDotsColor(p.dots);
    setCornersColor(p.corners);
    setBgColor(p.bg);
  }

  async function download(extension: "png" | "svg") {
    if (!hasValue || busy) return;
    setBusy(extension);
    try {
      // Instancia aparte a la resolución elegida: la vista previa no parpadea.
      const { default: QRCodeStylingCtor } = await import("qr-code-styling");
      const hiRes = new QRCodeStylingCtor(buildOptions(value, style, size));
      await hiRes.download({ name: "qr-code", extension });
      setDone(extension);
      setTimeout(() => setDone(null), 2200);
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
      <div className="mx-auto max-w-2xl pb-8 pt-10 text-center sm:pb-10 sm:pt-14">
        <h1 className="text-[clamp(2.25rem,1.6rem+2.4vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.025em] text-balance">
          {d.hero.title}
        </h1>
        <p className="mx-auto mt-4 max-w-[46ch] text-lg leading-relaxed text-muted text-balance">
          {d.hero.subtitle}
        </p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_25rem]">
        {/* Pasos: qué compartir, datos, color */}
        <div className="rounded-2xl bg-surface p-5 shadow-card sm:p-8">
          <section>
            <Step n={1} title={d.steps.what} />
            <div role="radiogroup" aria-label={d.steps.what} className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {INTENTS.map(({ id, Icon }) => {
                const active = type === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setType(id)}
                    className={`flex flex-col items-center gap-2 rounded-xl border px-2 py-3.5 text-sm font-semibold transition active:scale-[0.98] ${
                      active
                        ? "border-accent bg-accent text-on-accent"
                        : "border-line bg-surface text-ink hover:border-accent hover:text-accent-text"
                    }`}
                  >
                    <Icon className="h-6 w-6" {...ICON} aria-hidden />
                    {d.intents[id].title}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-sm text-muted">{intentText.hint}</p>
          </section>

          <section className="mt-9">
            <Step n={2} title={d.steps.details} />

            {type === "url" && (
              <div>
                <label htmlFor="url" className={labelCls}>{d.url.label}</label>
                <input
                  id="url"
                  type="text"
                  inputMode="url"
                  autoComplete="off"
                  placeholder={d.url.placeholder}
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className={inputCls}
                />
                <p className="mt-2 text-sm text-muted">
                  {d.url.helpBefore}<span className="font-mono text-ink">https://</span>{d.url.helpAfter}
                </p>
              </div>
            )}

            {type === "text" && (
              <div>
                <label htmlFor="text" className={labelCls}>{d.text.label}</label>
                <textarea
                  id="text"
                  rows={4}
                  placeholder={d.text.placeholder}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className={`${inputCls} resize-y`}
                />
              </div>
            )}

            {type === "wifi" && (
              <div className="grid gap-5">
                <div>
                  <label htmlFor="ssid" className={labelCls}>{d.wifi.ssid}</label>
                  <input
                    id="ssid"
                    type="text"
                    autoComplete="off"
                    value={ssid}
                    onChange={(e) => setSsid(e.target.value)}
                    className={inputCls}
                  />
                  <p className="mt-2 text-sm text-muted">{d.wifi.ssidHelp}</p>
                </div>
                <div>
                  <label htmlFor="wifi-pass" className={labelCls}>{d.wifi.pass}</label>
                  <input
                    id="wifi-pass"
                    type="text"
                    autoComplete="off"
                    disabled={security === "nopass"}
                    value={security === "nopass" ? "" : wifiPass}
                    onChange={(e) => setWifiPass(e.target.value)}
                    className={inputCls}
                  />
                  <p className="mt-2 text-sm text-muted">{d.wifi.passHelp}</p>
                </div>
                <details className="group">
                  <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-accent-text">
                    {d.wifi.options}
                    <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" {...ICON} aria-hidden />
                  </summary>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="wifi-security" className={labelCls}>{d.wifi.security}</label>
                      <Select id="wifi-security" value={security} onChange={(v) => setSecurity(v as WifiSecurity)}>
                        <option value="WPA">{d.wifi.wpa}</option>
                        <option value="WEP">{d.wifi.wep}</option>
                        <option value="nopass">{d.wifi.none}</option>
                      </Select>
                    </div>
                    <label className="flex items-center gap-2.5 text-sm text-ink sm:mt-8">
                      <input
                        type="checkbox"
                        checked={hidden}
                        onChange={(e) => setHidden(e.target.checked)}
                        className="h-4 w-4 rounded border-line accent-[var(--accent)]"
                      />
                      {d.wifi.hidden}
                    </label>
                  </div>
                </details>
              </div>
            )}

            {type === "whatsapp" && (
              <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <div>
                  <label htmlFor="wa-country" className={labelCls}>{d.whatsapp.country}</label>
                  <Select id="wa-country" value={country} onChange={setCountryChoice}>
                    {countryOptions.map((c) => (
                      <option key={c.code} value={c.code}>{c.label}</option>
                    ))}
                  </Select>
                </div>
                <div>
                  <label htmlFor="wa-phone" className={labelCls}>{d.whatsapp.number}</label>
                  <input
                    id="wa-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="off"
                    placeholder={d.whatsapp.numberPlaceholder}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={inputCls}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="wa-message" className={labelCls}>{d.whatsapp.message}</label>
                  <textarea
                    id="wa-message"
                    rows={3}
                    placeholder={d.whatsapp.messagePlaceholder}
                    value={waMessage}
                    onChange={(e) => setWaMessage(e.target.value)}
                    className={`${inputCls} resize-y`}
                  />
                  <p className="mt-2 text-sm text-muted">
                    {d.whatsapp.messageHelp}
                  </p>
                </div>
              </div>
            )}
          </section>

          <section className="mt-9">
            <Step n={3} title={d.steps.color} />
            <div className="flex flex-wrap items-center gap-3" role="group" aria-label={d.colors.group}>
              {PALETTES.map((p) => {
                const active = p.dots === dotsColor && p.corners === cornersColor && p.bg === bgColor;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => applyPalette(p)}
                    aria-pressed={active}
                    aria-label={d.colors.names[p.id]}
                    title={d.colors.names[p.id]}
                    className={`grid h-11 w-11 place-items-center rounded-full border border-line transition active:scale-95 ${
                      active ? "ring-2 ring-accent ring-offset-2 ring-offset-surface" : "hover:border-muted"
                    }`}
                  >
                    <span
                      className="grid h-7 w-7 place-items-center rounded-full"
                      style={{ backgroundColor: p.bg === "#ffffff" ? p.dots : p.bg }}
                    >
                      {p.bg !== "#ffffff" && <span className="h-3 w-3 rounded-full bg-white" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mb-2 mt-6 text-sm font-semibold text-ink">{d.colors.custom}</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {(
                [
                  [d.colors.dots, dotsColor, setDotsColor],
                  [d.colors.corners, cornersColor, setCornersColor],
                  [d.colors.background, bgColor, setBgColor],
                ] as const
              ).map(([label, color, set]) => (
                <label key={label} className="flex items-center gap-3 rounded-[10px] border border-line bg-surface px-3 py-2">
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => set(e.target.value)}
                    aria-label={cap(d.colors.aria.replace("{label}", label.toLowerCase()))}
                    className="h-8 w-8 shrink-0"
                  />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink">{label}</span>
                    <span className="block font-mono text-xs uppercase text-muted">{color}</span>
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section className="mt-9">
            <Step n={4} title={d.steps.style} />
            <div className="space-y-6">
              <div>
                <span className={labelCls}>{d.shapes.dotShape}</span>
                <Segmented label={d.shapes.dotAria} options={DOT_TYPES.map((o, i) => ({ ...o, label: d.shapes.dots[i] }))} value={dotsType} onChange={setDotsType} />
              </div>
              <div>
                <span className={labelCls}>{d.shapes.cornerShape}</span>
                <Segmented label={d.shapes.cornerAria} options={CORNER_TYPES.map((o, i) => ({ ...o, label: d.shapes.corners[i] }))} value={cornersType} onChange={setCornersType} />
              </div>
              <div>
                <span className={labelCls}>{d.logo.label}</span>
                <input
                  ref={fileRef}
                  id="logo"
                  type="file"
                  accept="image/png,image/svg+xml,image/jpeg"
                  onChange={onLogoChange}
                  className="sr-only"
                />
                {logo ? (
                  <div className="flex items-center gap-3 rounded-xl border border-line p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={logo} alt={d.logo.alt} className="h-11 w-11 rounded-lg border border-line bg-well object-contain p-1" />
                    <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink">{logoName}</span>
                    <button
                      type="button"
                      onClick={removeLogo}
                      className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-semibold text-muted transition hover:bg-well hover:text-ink"
                    >
                      <X className="h-4 w-4" {...ICON} aria-hidden />
                      {d.logo.remove}
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="logo"
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-muted/50 px-4 py-3.5 transition hover:border-accent hover:bg-accent-soft focus-within:outline focus-within:outline-2 focus-within:outline-accent"
                  >
                    <ImagePlus className="h-5 w-5 shrink-0 text-accent-text" {...ICON} aria-hidden />
                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-semibold text-ink">{d.logo.upload}</span>
                      <span className="block text-sm text-muted">{d.logo.hint}</span>
                    </span>
                  </label>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* Vista previa y descarga */}
        <aside aria-label={d.preview.aria} className="rounded-2xl bg-well p-5 sm:p-6 lg:sticky lg:top-6">
          <div className="settle rounded-2xl bg-surface p-4 shadow-card">
            <div
              ref={containerRef}
              role="img"
              aria-label={d.preview.qrAria}
              className="aspect-square w-full overflow-hidden rounded-lg [&>canvas]:h-full [&>canvas]:w-full"
            />
          </div>

          <p
            title={hasValue ? value : undefined}
            className={`mt-4 truncate text-center ${hasValue ? "font-mono text-xs text-muted" : "text-sm font-medium text-muted"}`}
          >
            {hasValue ? value : intentText.empty}
          </p>

          <div className="mt-5">
            <Segmented
              tone="panel"
              label={d.preview.sizeAria}
              options={DOWNLOAD_SIZES.map((s) => ({ value: s, label: `${s} px` }))}
              value={size}
              onChange={setSize}
            />
            <p className="tnum mt-2 text-center text-sm text-muted">
              {d.preview.printsBefore}<span className="font-semibold text-ink">{cm} × {cm} cm</span> ({inch} {d.preview.inUnit}){d.preview.printsAfter}
            </p>
          </div>

          {hasValue && (
            <p
              className={`mt-4 flex items-start gap-2 rounded-[10px] px-3 py-2.5 text-sm leading-snug ${
                read.level === "ok" ? "text-muted" : "bg-warn-soft text-warn"
              }`}
              role="status"
            >
              {read.level === "ok" ? (
                <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" {...ICON} aria-hidden />
              ) : (
                <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" {...ICON} aria-hidden />
              )}
              <span className="tnum">
                {read.level === "ok" && d.status.ok.replace("{ratio}", ratioText)}
                {read.level === "inverted" && d.status.inverted}
                {read.level === "low" && d.status.low.replace("{ratio}", ratioText)}
              </span>
            </p>
          )}

          <button
            onClick={() => download("png")}
            disabled={!hasValue || busy !== null}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3.5 text-base font-bold text-on-accent transition hover:bg-accent-hover active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-line disabled:text-muted disabled:hover:bg-line disabled:active:scale-100"
          >
            {done === "png" ? (
              <Check className="h-5 w-5" {...ICON} aria-hidden />
            ) : (
              <Download className="h-5 w-5" {...ICON} aria-hidden />
            )}
            {busy === "png" ? d.download.busy : done === "png" ? d.download.done : d.download.png}
          </button>
          <button
            onClick={() => download("svg")}
            disabled={!hasValue || busy !== null}
            className="mx-auto mt-3 flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-semibold text-accent-text underline underline-offset-4 transition hover:text-accent active:scale-[0.98] disabled:cursor-not-allowed disabled:text-muted disabled:no-underline disabled:active:scale-100"
          >
            {done === "svg" ? <Check className="h-4 w-4" {...ICON} aria-hidden /> : null}
            {busy === "svg" ? d.download.busy : done === "svg" ? d.download.done : d.download.svg}
          </button>

          <p className="mt-4 flex items-center justify-center gap-2 text-center text-sm font-medium text-muted">
            <ShieldCheck className="h-4 w-4 shrink-0" {...ICON} aria-hidden />
            {d.badge}
          </p>
        </aside>
      </div>
    </div>
  );
}
