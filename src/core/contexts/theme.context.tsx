import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

export type Theme = 'light' | 'dark';
export type ThemeMode = 'light' | 'auto' | 'dark';

interface ThemeContextValue {
  theme: Theme;
  themeMode: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  setThemeMode: (mode: ThemeMode) => void;
}

const STORAGE_KEY = 'react-web3-dapp-kit-theme-mode';
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getSystemTheme(): Theme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredMode(): ThemeMode {
  if (typeof window === 'undefined') return 'auto';
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === 'light' || raw === 'auto' || raw === 'dark') return raw;
  } catch {
    return 'auto';
  }
  return 'auto';
}

function saveMode(mode: ThemeMode) {
  try {
    window.localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    return;
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>(readStoredMode);
  const [systemTheme, setSystemTheme] = useState<Theme>(getSystemTheme);
  const theme: Theme = themeMode === 'auto' ? systemTheme : themeMode;
  const themeRef = useRef<Theme>(theme);
  const isInitialRef = useRef(true);
  const rafOuterRef = useRef<number | null>(null);
  const rafInnerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? 'dark' : 'light');
    };
    setSystemTheme(mql.matches ? 'dark' : 'light');
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  useLayoutEffect(() => {
    themeRef.current = theme;
    const root = document.documentElement;
    const body = document.body;
    const isInitial = isInitialRef.current;
    isInitialRef.current = false;

    if (rafOuterRef.current !== null) {
      window.cancelAnimationFrame(rafOuterRef.current);
      rafOuterRef.current = null;
    }
    if (rafInnerRef.current !== null) {
      window.cancelAnimationFrame(rafInnerRef.current);
      rafInnerRef.current = null;
    }

    if (!isInitial) {
      root.classList.add('theme-transition-disabled');
    }

    const isDark = theme === 'dark';
    root.classList.toggle('dark', isDark);
    body.classList.toggle('dark', isDark);

    if (!isInitial) {
      void root.offsetHeight;
      rafOuterRef.current = window.requestAnimationFrame(() => {
        rafOuterRef.current = null;
        rafInnerRef.current = window.requestAnimationFrame(() => {
          rafInnerRef.current = null;
          root.classList.remove('theme-transition-disabled');
        });
      });
    }

    return () => {
      if (rafOuterRef.current !== null) {
        window.cancelAnimationFrame(rafOuterRef.current);
        rafOuterRef.current = null;
      }
      if (rafInnerRef.current !== null) {
        window.cancelAnimationFrame(rafInnerRef.current);
        rafInnerRef.current = null;
      }
    };
  }, [theme]);

  const setThemeMode = useCallback((mode: ThemeMode) => {
    saveMode(mode);
    setThemeModeState(mode);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    saveMode(next);
    setThemeModeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    const next: Theme = themeRef.current === 'dark' ? 'light' : 'dark';
    saveMode(next);
    setThemeModeState(next);
  }, []);

  const value = useMemo(
    () => ({ theme, themeMode, toggleTheme, setTheme, setThemeMode }),
    [theme, themeMode, toggleTheme, setTheme, setThemeMode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
