import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type VoocThemeMode = 'light' | 'dark' | 'system';
export type VoocResolvedTheme = 'light' | 'dark';

export interface ThemeContextValue {
  theme: VoocThemeMode;
  resolvedTheme: VoocResolvedTheme;
  setTheme: (mode: VoocThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getSystemTheme(): VoocResolvedTheme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Inline snippet for SSR/HTML <head> to eliminate flash-of-wrong-theme.
export const voocThemeInitScript = `(function(){try{var t=localStorage.getItem('vooc-theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;document.documentElement.classList.add(t);}}catch(e){}})();`;

export interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: VoocThemeMode;
  theme?: VoocThemeMode;
  onThemeChange?: (mode: VoocThemeMode) => void;
  storageKey?: string;
}

export function ThemeProvider({
  children,
  defaultTheme = 'system',
  theme: controlledTheme,
  onThemeChange,
  storageKey = 'vooc-theme',
}: ThemeProviderProps) {
  const [uncontrolledTheme, setUncontrolledTheme] = useState<VoocThemeMode>(() => {
    if (typeof window === 'undefined') return defaultTheme;
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
    } catch {
      // Ignore storage access restrictions.
    }
    return defaultTheme;
  });

  const [systemTheme, setSystemTheme] = useState<VoocResolvedTheme>(getSystemTheme);
  const theme = controlledTheme ?? uncontrolledTheme;
  const resolvedTheme: VoocResolvedTheme = theme === 'system' ? systemTheme : theme;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemTheme(e.matches ? 'dark' : 'light');
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    if (theme === 'system') {
      delete root.dataset.theme;
      root.classList.remove('light', 'dark');
    } else {
      root.dataset.theme = theme;
      root.classList.remove('light', 'dark');
      root.classList.add(theme);
    }
  }, [theme]);

  const setTheme = (mode: VoocThemeMode) => {
    if (controlledTheme === undefined) {
      setUncontrolledTheme(mode);
      try {
        window.localStorage.setItem(storageKey, mode);
      } catch {
        // Ignore storage write restrictions.
      }
    }
    onThemeChange?.(mode);
  };

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, resolvedTheme, setTheme, toggleTheme }),
    [theme, resolvedTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return {
      theme: 'system',
      resolvedTheme: 'light',
      setTheme: () => {},
      toggleTheme: () => {},
    };
  }
  return ctx;
}
