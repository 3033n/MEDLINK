import { createContext, useContext, useEffect, useState } from "react";
import { getTranslation, languages } from "../i18n/translations.js";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(localStorage.getItem("ecours_lang") || "fr");

  useEffect(() => {
    localStorage.setItem("ecours_lang", language);
    const config = languages.find((item) => item.code === language) || languages[0];
    document.documentElement.lang = language;
    document.documentElement.dir = config.dir;
  }, [language]);

  function t(key, fallback = key) {
    return getTranslation(language, key) ?? fallback;
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        direction: (languages.find((item) => item.code === language) || languages[0]).dir,
        languages
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
