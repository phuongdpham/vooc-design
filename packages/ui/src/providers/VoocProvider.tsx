import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import type { ReactNode } from 'react';
import { ToastProvider } from '../components/feedback/Feedback.js';
import { LocaleProvider, type LocaleProviderProps } from './LocaleProvider.js';
import { ThemeProvider, type ThemeProviderProps } from './ThemeProvider.js';

export interface VoocProviderProps {
  children: ReactNode;
  theme?: ThemeProviderProps['theme'];
  defaultTheme?: ThemeProviderProps['defaultTheme'];
  onThemeChange?: ThemeProviderProps['onThemeChange'];
  locale?: LocaleProviderProps['locale'];
  defaultLocale?: LocaleProviderProps['defaultLocale'];
  onLocaleChange?: LocaleProviderProps['onLocaleChange'];
}

export function VoocProvider({
  children,
  theme,
  defaultTheme = 'system',
  onThemeChange,
  locale,
  defaultLocale = 'en',
  onLocaleChange,
}: VoocProviderProps) {
  return (
    <ThemeProvider theme={theme} defaultTheme={defaultTheme} onThemeChange={onThemeChange}>
      <LocaleProvider locale={locale} defaultLocale={defaultLocale} onLocaleChange={onLocaleChange}>
        <BaseTooltip.Provider delay={250}>
          <ToastProvider>{children}</ToastProvider>
        </BaseTooltip.Provider>
      </LocaleProvider>
    </ThemeProvider>
  );
}
