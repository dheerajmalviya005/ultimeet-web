import en from "./locales/en.json";
import hi from "./locales/hi.json";

export const SUPPORTED_LANGS = ["en", "hi"];
export const DEFAULT_LANG = "en";

const DICTS = { en, hi };

export function normalizeLang(l) {
  return SUPPORTED_LANGS.includes(l) ? l : DEFAULT_LANG;
}

export function getDict(lang) {
  return DICTS[normalizeLang(lang)] || DICTS.en;
}

export function pick(obj, path) {
  if (!obj) return undefined;
  const parts = String(path).split(".");
  let cur = obj;
  for (const p of parts) {
    if (cur && typeof cur === "object" && p in cur) cur = cur[p];
    else return undefined;
  }
  return cur;
}

export function tFromDict(dict, key, fallback = "") {
  const val = pick(dict, key);
  if (typeof val === "string" || typeof val === "number") return String(val);
  return fallback || key;
}

export function getFromDict(dict, key, fallback = undefined) {
  const val = pick(dict, key);
  return val === undefined ? fallback : val;
}
