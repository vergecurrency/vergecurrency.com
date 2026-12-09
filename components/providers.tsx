"use client";

import { createInstance } from "i18next";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { I18nextProvider, initReactI18next } from "react-i18next";
import english from "@/content/locales/en.json";

const instance = createInstance();
void instance.use(initReactI18next).init({
  resources: { en: { translation: english } },
  lng: "en",
  fallbackLng: "en",
  supportedLngs: ["en", "fr", "ru", "ku"],
  initAsync: false,
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
});
const localeLoaders = {
  fr: () => import("@/content/locales/fr.json"),
  ru: () => import("@/content/locales/ru.json"),
  ku: () => import("@/content/locales/ku.json"),
};
export type Language = "en" | "fr" | "ru" | "ku";
const LocaleContext = createContext<{
  language: Language;
  changeLanguage: (language: Language) => Promise<void>;
}>({ language: "en", changeLanguage: async () => {} });
export const useLocale = () => useContext(LocaleContext);

export function Providers({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const revision = useRef(0);
  const changeLanguage = useCallback(async (next: Language) => {
    const current = ++revision.current;
    if (next !== "en" && !instance.hasResourceBundle(next, "translation")) {
      const resource = await localeLoaders[next]();
      instance.addResourceBundle(next, "translation", resource.default);
    }
    if (current !== revision.current) return;
    await instance.changeLanguage(next);
    setLanguage(next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ku" ? "rtl" : "ltr";
    try {
      localStorage.setItem("verge-language", next);
    } catch {}
  }, []);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("verge-language");
      if (saved && ["en", "fr", "ru", "ku"].includes(saved))
        void changeLanguage(saved as Language);
    } catch {}
  }, [changeLanguage]);
  return (
    <LocaleContext value={{ language, changeLanguage }}>
      <I18nextProvider i18n={instance}>{children}</I18nextProvider>
    </LocaleContext>
  );
}
