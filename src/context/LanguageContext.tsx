import React, { createContext, useContext, useState } from "react";

type Language = "en" | "pt";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (keyOrEn: string, pt?: string) => string;
}

const translations: Record<string, { en: string; pt: string }> = {
  "nav.product": { en: "Product", pt: "Produto" },
  "nav.technology": { en: "Technology", pt: "Tecnologia" },
  "nav.safety": { en: "Safety", pt: "Segurança" },
  "nav.build": { en: "Build Your Own", pt: "Personalizar" },
  "nav.demo": { en: "Request Demo", pt: "Solicitar Demonstração" },
  "hero.tag": { en: "INTELLIGENT HEADWEAR R-09", pt: "DISPOSITIVO DE PROTEÇÃO INTELIGENTE R-09" },
  "hero.title1": { en: "Redefining", pt: "Redefinindo a" },
  "hero.title2": { en: "Industrial Safety.", pt: "Segurança Industrial." },
  "hero.desc": { en: "TitanSafe X is the world's most advanced smart helmet. Integrated with 5G connectivity, sub-meter GPS, thermal sensors, and real-time biometric HUD mapping to protect extreme site crews.", pt: "O TitanSafe X é o capacete inteligente mais avançado do mundo. Equipado com conectividade 5G, GPS submétrico, sensores térmicos e HUD biométrico em tempo real para proteger equipes de campo." },
  "hero.cta_learn": { en: "Explore HUD", pt: "Explorar HUD" },
  "hero.cta_build": { en: "Configure Yours", pt: "Configurar o Seu" },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("titansafe_lang");
    if (saved === "en" || saved === "pt") return saved;
    const browserLang = navigator.language.slice(0, 2);
    return browserLang === "pt" ? "pt" : "en";
  });

  const setLanguage = (newLang: Language) => {
    setLanguageState(newLang);
    localStorage.setItem("titansafe_lang", newLang);
  };

  const t = (keyOrEn: string, pt?: string): string => {
    // If pt is provided, treat keyOrEn as english text and pt as portuguese text
    if (pt !== undefined) {
      return language === "pt" ? pt : keyOrEn;
    }
    // Otherwise, treat as a dictionary lookup key
    if (keyOrEn in translations) {
      return translations[keyOrEn][language];
    }
    return keyOrEn;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
