import * as React from "react";

export type Language = "en" | "id";

export interface BilingualText {
  en: string;
  id: string;
}

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  pick: (text: BilingualText) => string;
}

const LanguageContext = React.createContext<LanguageContextValue | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = React.useState<Language>("en");

  const toggleLanguage = React.useCallback(() => {
    setLanguage((prev) => (prev === "en" ? "id" : "en"));
  }, []);

  const pick = React.useCallback(
    (text: BilingualText) => text[language],
    [language]
  );

  React.useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = React.useMemo(
    () => ({ language, setLanguage, toggleLanguage, pick }),
    [language, toggleLanguage, pick]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = React.useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
