import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import en from '@/core/i18n/en.json';
import vi from '@/core/i18n/vi.json';
import type { SupportedLang, TranslationDictionary } from '@/core/i18n/i18n.types';

const STORAGE_KEY = 'react-web3-dapp-kit-lang';
const DEFAULT_LANG: SupportedLang = 'en';

const DICTIONARIES: Record<SupportedLang, TranslationDictionary> = {
  en,
  vi,
};

interface I18nContextValue {
  lang: SupportedLang;
  setLang: (lang: SupportedLang) => void;
  toggleLang: () => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

function getInitialLang(): SupportedLang {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'vi') return saved;
  } catch {
    return DEFAULT_LANG;
  }
  return DEFAULT_LANG;
}

function getNestedValue(obj: unknown, path: string): string | undefined {
  const parts = path.split('.');
  let current: unknown = obj;
  for (const part of parts) {
    if (current && typeof current === 'object' && part in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return typeof current === 'string' ? current : undefined;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<SupportedLang>(getInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {

    }
  }, [lang]);

  const setLang = useCallback((next: SupportedLang) => setLangState(next), []);
  const toggleLang = useCallback(
    () => setLangState((prev) => (prev === 'en' ? 'vi' : 'en')),
    [],
  );

  const t = useCallback(
    (key: string, params?: Record<string, string | number>): string => {
      const raw =
        getNestedValue(DICTIONARIES[lang], key) ??
        getNestedValue(DICTIONARIES[DEFAULT_LANG], key) ??
        key;

      if (!params) return raw;
      return Object.entries(params).reduce(
        (acc, [paramKey, paramValue]) => acc.replaceAll(`{${paramKey}}`, String(paramValue)),
        raw,
      );
    },
    [lang],
  );

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, t }),
    [lang, setLang, toggleLang, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return ctx;
}
