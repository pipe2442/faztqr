import { en, type Dict } from "./en";
import { es } from "./es";
import type { Lang } from "./config";

const dictionaries: Record<Lang, Dict> = { en, es };
export const getDictionary = (lang: Lang): Dict => dictionaries[lang];
export type { Dict };
