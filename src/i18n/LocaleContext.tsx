import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Locale = 'id' | 'en';

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
}

const STORAGE_LOCALE_KEY = 'equity-lab-locale-v1';

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'id',
  setLocale: () => {},
  toggleLocale: () => {},
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_LOCALE_KEY);
      if (saved === 'en' || saved === 'id') {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'id';
  });

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title =
      locale === 'en'
        ? 'Equity Lab — Indonesian Stock Market & Investing Academy'
        : 'Equity Lab — Akademi Saham & Pasar Modal Indonesia';
    try {
      window.localStorage.setItem(STORAGE_LOCALE_KEY, locale);
    } catch {
      // ignore storage errors
    }
  }, [locale]);

  const setLocale = (next: Locale) => setLocaleState(next);
  const toggleLocale = () => setLocaleState((prev) => (prev === 'id' ? 'en' : 'id'));

  return (
    <LocaleContext.Provider value={{ locale, setLocale, toggleLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
