const DEFAULT_LANG = "es";
const SUPPORTED_LANGS = ["es", "pt-BR", "en-US"];

let currentLang = DEFAULT_LANG;
let translations = {};
const listeners = new Set();

function resolveKey(obj, keyPath) {
  return keyPath.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
}

export function getCurrentLang() {
  return currentLang;
}

export function t(keyPath, fallback = "") {
  const value = resolveKey(translations, keyPath);
  return value !== null ? value : fallback || keyPath;
}

export function onLangChange(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

export function applyTranslations(root = document) {
  const elements = root.querySelectorAll("[data-i18n]");
  elements.forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const translated = t(key);
    if (translated) {
      el.textContent = translated;
    }
  });
}

export async function setLanguage(lang) {
  const targetLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
  const response = await fetch(`./locales/${targetLang}.json`, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`No se pudo cargar el idioma: ${targetLang}`);
  }

  translations = await response.json();
  currentLang = targetLang;
  document.documentElement.lang = targetLang;

  applyTranslations(document);
  listeners.forEach((cb) => cb(currentLang));
}