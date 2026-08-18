import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import en from "../translations/en";
import de from "../translations/de";

const LanguageContext = createContext();

const translations = {
  en,
  de,
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return (
      localStorage.getItem("foodie-language") ||
      "en"
    );
  });

  useEffect(() => {
    localStorage.setItem(
      "foodie-language",
      language
    );

    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = (newLanguage) => {
    if (newLanguage === "en" || newLanguage === "de") {
      setLanguage(newLanguage);
    }
  };

  const t = (section, key) => {
    return (
      translations[language]?.[section]?.[key] ||
      translations.en?.[section]?.[key] ||
      key
    );
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: changeLanguage,
        changeLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(
    LanguageContext
  );

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}