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

type Theme = 'light' | 'dark';

interface StoredThemePreference {
  theme: Theme;
  expiresAt: number;
}

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const STORAGE_KEY = 'react-web3-wallet-theme';
const LIGHT_START_HOUR = 6;
const LIGHT_END_HOUR = 21;
const OVERRIDE_TTL_MS = 3 * 60 * 60 * 1000;

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getThemeByClientTime(date: Date = new Date()): Theme {
  const hour = date.getHours();
  return hour >= LIGHT_START_HOUR && hour < LIGHT_END_HOUR ? 'light' : 'dark';
}

function getMsUntilNextTimeBoundary(date: Date = new Date()): number {
  const next = new Date(date);
  const hour = date.getHours();

  if (hour < LIGHT_START_HOUR) {
    next.setHours(LIGHT_START_HOUR, 0, 0, 0);
  } else if (hour < LIGHT_END_HOUR) {
    next.setHours(LIGHT_END_HOUR, 0, 0, 0);
  } else {
    next.setDate(next.getDate() + 1);
    next.setHours(LIGHT_START_HOUR, 0, 0, 0);
  }

  return Math.max(next.getTime() - date.getTime(), 1000);
}

function readStoredPreference(): StoredThemePreference | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'theme' in parsed &&
      'expiresAt' in parsed &&
      ((parsed as StoredThemePreference).theme === 'light' ||
        (parsed as StoredThemePreference).theme === 'dark') &&
      typeof (parsed as StoredThemePreference).expiresAt === 'number' &&
      Number.isFinite((parsed as StoredThemePreference).expiresAt)
    ) {
      if (Date.now() < (parsed as StoredThemePreference).expiresAt) {
        return parsed as StoredThemePreference;
      }
    }

    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {

    }
  }
  return null;
}

function saveManualPreference(theme: Theme): number {
  const expiresAt = Date.now() + OVERRIDE_TTL_MS;
  try {
    const payload: StoredThemePreference = { theme, expiresAt };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {

  }
  return expiresAt;
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  const stored = readStoredPreference();
  return stored ? stored.theme : getThemeByClientTime();
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme);
  const [overrideExpiresAt, setOverrideExpiresAt] = useState<number | null>(
    () => readStoredPreference()?.expiresAt ?? null,
  );
  const themeRef = useRef<Theme>(theme);
  const isInitialRef = useRef(true);
  const rafOuterRef = useRef<number | null>(null);
  const rafInnerRef = useRef<number | null>(null);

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

  useEffect(() => {
    const syncTheme = () => {
      const stored = readStoredPreference();
      if (stored) {
        setThemeState(stored.theme);
        setOverrideExpiresAt(stored.expiresAt);
      } else {
        setThemeState(getThemeByClientTime());
        setOverrideExpiresAt(null);
      }
    };

    const delay =
      overrideExpiresAt !== null
        ? Math.max(overrideExpiresAt - Date.now(), 0)
        : getMsUntilNextTimeBoundary();

    const timerId = window.setTimeout(syncTheme, delay);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        syncTheme();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.clearTimeout(timerId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [overrideExpiresAt, theme]);

  const setTheme = useCallback((next: Theme) => {
    const expiresAt = saveManualPreference(next);
    setOverrideExpiresAt(expiresAt);
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    const next: Theme = themeRef.current === 'dark' ? 'light' : 'dark';
    const expiresAt = saveManualPreference(next);
    setOverrideExpiresAt(expiresAt);
    setThemeState(next);
  }, []);

  const value = useMemo(
    () => ({ theme, toggleTheme, setTheme }),
    [theme, toggleTheme, setTheme],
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
