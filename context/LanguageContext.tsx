"use client";

/* Idioma del sitio ("es" | "en", guardado en localStorage). Los textos viven en context/copy/, un archivo por parte del
   sitio: portfolio (la home), fitness, educativo, hub y founderLock. */

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Lang = "es" | "en";

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
}>({
  lang: "es",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    const saved = localStorage.getItem("lang") as Lang | null;
    if (saved === "es" || saved === "en") {
      setLangState(saved);
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);

/** Arma el useLanguage() de cada archivo de context/copy/: idioma actual, cómo cambiarlo y t, los textos en ese idioma */
export function createUseLanguage<T>(translations: Record<Lang, T>) {
  return function useLanguage() {
    const { lang, setLang } = useLang();
    return { lang, setLang, t: translations[lang] };
  };
}
