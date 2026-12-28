import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { TRANSLATIONS, type LangCode } from '../i18n/translations';

export type ThemeMode = 'dark' | 'light';

interface AppContextValue {
  lang: LangCode;
  setLang: (lang: LangCode) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  t: (typeof TRANSLATIONS)[LangCode];
  isRtl: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(() => {
    const saved = localStorage.getItem('ki_lang');
    return saved === 'en' || saved === 'tr' || saved === 'ar' ? saved : 'ar';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('ki_theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const setLang = (next: LangCode) => {
    setLangState(next);
    localStorage.setItem('ki_lang', next);
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('ki_theme', next);
      return next;
    });
  };

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('data-theme', theme);
  }, [theme]);

  const value: AppContextValue = {
    lang,
    setLang,
    theme,
    toggleTheme,
    t: TRANSLATIONS[lang],
    isRtl: lang === 'ar',
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
