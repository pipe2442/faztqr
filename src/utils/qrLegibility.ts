export type Legibility = "ok" | "inverted" | "low";

function channel(c: number): number {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  const n = parseInt(hex.replace("#", ""), 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

/** Relación de contraste WCAG entre dos colores #rrggbb. */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/**
 * low: contraste insuficiente para leerse de forma fiable.
 * inverted: puntos más claros que el fondo, que algunos lectores antiguos no leen.
 */
export function legibility(dots: string, bg: string): { level: Legibility; ratio: number } {
  const ratio = contrastRatio(dots, bg);
  if (ratio < 4) return { level: "low", ratio };
  if (luminance(dots) > luminance(bg)) return { level: "inverted", ratio };
  return { level: "ok", ratio };
}

/** Lado impreso en centímetros de un QR de `px` píxeles a 300 ppp. */
export function printSizeCm(px: number): number {
  return Math.round(((px / 300) * 2.54) * 10) / 10;
}
