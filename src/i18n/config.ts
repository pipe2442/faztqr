export const LOCALES = ["en", "es"] as const;
export type Lang = (typeof LOCALES)[number];
export const hasLocale = (v: string): v is Lang => (LOCALES as readonly string[]).includes(v);

// Países que reciben la página en español: LATAM hispanohablante y España.
// Brasil recibe inglés hasta que exista una versión en portugués.
export const ES_COUNTRIES = new Set([
  "AR", "BO", "CL", "CO", "CR", "CU", "DO", "EC", "SV", "ES", "GT", "HN",
  "MX", "NI", "PA", "PY", "PE", "PR", "UY", "VE",
]);

// País (ISO) -> prefijo telefónico de la lista de WhatsApp.
export const DIAL_BY_COUNTRY: Record<string, string> = {
  AR: "54", BO: "591", BR: "55", CL: "56", CO: "57", CR: "506", CU: "53",
  DO: "1809", EC: "593", SV: "503", ES: "34", US: "1", GT: "502", HN: "504",
  MX: "52", NI: "505", PA: "507", PY: "595", PE: "51", UY: "598", VE: "58",
};

// Ruta de cada idioma: el inglés vive en "/" (la ruta interna es /en).
export const pathFor = (lang: Lang) => (lang === "en" ? "/" : `/${lang}`);
