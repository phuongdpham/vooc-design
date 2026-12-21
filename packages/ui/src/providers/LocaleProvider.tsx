import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  createCollator,
  formatCurrency,
  formatDate,
  formatNumber,
  interpolateMessage,
  voocMessages,
  type VoocLocale,
  type VoocMessageKey,
} from '../lib/i18n.js';

export interface LocaleContextValue {
  locale: VoocLocale;
  setLocale: (locale: VoocLocale) => void;
  toggleLocale: () => void;
  t: (key: VoocMessageKey, params?: Record<string, string | number>) => string;
  collator: Intl.Collator;
  formatNumber: (value: number, options?: Intl.NumberFormatOptions) => string;
  formatCurrency: (value: number, currency?: string) => string;
  formatDate: (date: Date | number, options?: Intl.DateTimeFormatOptions) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export interface LocaleProviderProps {
  children: ReactNode;
  defaultLocale?: VoocLocale;
  locale?: VoocLocale;
  onLocaleChange?: (locale: VoocLocale) => void;
}

export function LocaleProvider({
  children,
  defaultLocale = 'en',
  locale: controlledLocale,
  onLocaleChange,
}: LocaleProviderProps) {
  const [uncontrolledLocale, setUncontrolledLocale] = useState<VoocLocale>(defaultLocale);
  const locale = controlledLocale ?? uncontrolledLocale;

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const setLocale = (next: VoocLocale) => {
    if (controlledLocale === undefined) {
      setUncontrolledLocale(next);
    }
    onLocaleChange?.(next);
  };

  const value = useMemo<LocaleContextValue>(() => {
    const collator = createCollator(locale);
    return {
      locale,
      setLocale,
      toggleLocale: () => setLocale(locale === 'en' ? 'vi' : 'en'),
      t: (key, params) => interpolateMessage(voocMessages[locale][key], params),
      collator,
      formatNumber: (v, opts) => formatNumber(v, locale, opts),
      formatCurrency: (v, currency) => formatCurrency(v, locale, currency),
      formatDate: (d, opts) => formatDate(d, locale, opts),
    };
  }, [locale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    const fallbackLocale: VoocLocale = 'en';
    const collator = createCollator(fallbackLocale);
    return {
      locale: fallbackLocale,
      setLocale: () => {},
      toggleLocale: () => {},
      t: (key, params) => interpolateMessage(voocMessages.en[key], params),
      collator,
      formatNumber: (v, opts) => formatNumber(v, fallbackLocale, opts),
      formatCurrency: (v, currency) => formatCurrency(v, fallbackLocale, currency),
      formatDate: (d, opts) => formatDate(d, fallbackLocale, opts),
    };
  }
  return ctx;
}
