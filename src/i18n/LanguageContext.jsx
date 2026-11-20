import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { copy } from "./copy";

const LanguageContext = createContext(null);
const STORAGE_KEY = "simplesteps-lang";

function readLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "fr") return saved;
  } catch {
    /* Private browsing can block storage. English remains the default. */
  }
  return "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readLang);
  const value = useMemo(
    () => ({
      lang,
      copy: copy[lang],
      setLang(next) {
        if (next !== "en" && next !== "fr") return;
        setLangState(next);
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch {
          /* The choice still applies for this visit. */
        }
      },
    }),
    [lang],
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useI18n must be used within LanguageProvider");
  return value;
}
