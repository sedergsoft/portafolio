export type Lang = "es" | "en" | "ru";

type LangApi = {
  t: (key: string, lang?: Lang) => string;
  getLang: () => Lang;
  setLang: (lang: Lang, persist?: boolean) => void;
  chatAnswer: (lang: Lang, text: string) => string;
  CHIPS?: Record<Lang, string[]>;
};

declare global {
  interface Window {
    __sedergLang?: Lang;
    __sedergOpenChat?: () => void;
    SEDERG_I18N?: LangApi;
  }
}

export const LANGS = [
  { code: "es", label: "Español", short: "ES", flag: "🇪🇸" },
  { code: "en", label: "English", short: "EN", flag: "🇬🇧" },
  { code: "ru", label: "Русский", short: "RU", flag: "🇷🇺" },
] as const satisfies ReadonlyArray<{
  code: Lang;
  label: string;
  short: string;
  flag: string;
}>;

export const DEFAULT_LANG: Lang = "es";

export function isLang(value: unknown): value is Lang {
  return value === "es" || value === "en" || value === "ru";
}

export function getLang(): Lang {
  if (typeof window === "undefined") return DEFAULT_LANG;
  const current = window.__sedergLang;
  if (isLang(current)) return current;
  const htmlLang = document.documentElement.lang;
  return isLang(htmlLang) ? htmlLang : DEFAULT_LANG;
}

/**
 * El HTML se genera en español. Durante la hidratación usamos los textos de
 * respaldo para que el primer render del cliente coincida exactamente con el
 * del servidor; solo después de montar consultamos el diccionario completo.
 */
let ready = false;

export function markReady(): void {
  ready = true;
}

export function t(key: string, lang: Lang = getLang(), fallback = ""): string {
  if (ready && typeof window !== "undefined" && window.SEDERG_I18N?.t) {
    return window.SEDERG_I18N.t(key, lang) || fallback || key;
  }
  return fallback || key;
}

export function setLang(lang: Lang): void {
  if (typeof window === "undefined") return;
  if (window.SEDERG_I18N?.setLang) {
    window.SEDERG_I18N.setLang(lang, true);
    return;
  }
  try {
    localStorage.setItem("sederg-lang", lang);
  } catch {
    /* storage blocked */
  }
  document.documentElement.lang = lang;
  window.__sedergLang = lang;
}

export function chatAnswer(lang: Lang, text: string): string {
  if (typeof window !== "undefined" && window.SEDERG_I18N?.chatAnswer) {
    return window.SEDERG_I18N.chatAnswer(lang, text);
  }
  return "";
}

export const WHATSAPP = "79855091219";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP}`;
export const EMAIL = "sederg01@gmail.com";
