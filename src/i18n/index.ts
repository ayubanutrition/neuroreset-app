import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import de from "./de.json";
import en from "./en.json";

export const LOCALE_STORAGE_KEY = "nr_locale";

const resources = {
  en,
  de
} as const;

const supportedLanguages = ["en", "de"] as const;

function getInitialLanguage(): "en" | "de" {
  if (typeof window === "undefined") {
    return "en";
  }

  const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  return supportedLanguages.includes(saved as "en" | "de") ? (saved as "en" | "de") : "en";
}

i18n.use(initReactI18next).init({
  resources,
  lng: getInitialLanguage(),
  fallbackLng: "en",
  supportedLngs: supportedLanguages,
  defaultNS: "common",
  ns: [
    "common",
    "onboarding",
    "paywall",
    "dashboard",
    "track",
    "progress",
    "profile",
    "usertype"
  ],
  interpolation: {
    escapeValue: false
  }
});

export function changeAppLanguage(language: "en" | "de"): void {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, language);
  }

  void i18n.changeLanguage(language);
}

export default i18n;

