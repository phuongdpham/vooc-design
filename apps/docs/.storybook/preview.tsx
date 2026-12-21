import '@vooc/ui/fonts.css';
import '../src/docs.css';

import type { Preview } from '@storybook/react-vite';
import { VoocProvider, type VoocLocale, type VoocThemeMode } from '@vooc/ui';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Vooc Light / Dark Theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
    locale: {
      description: 'Vooc Language (EN / VI)',
      toolbar: {
        title: 'Language',
        icon: 'globe',
        items: [
          { value: 'en', title: 'English (EN)' },
          { value: 'vi', title: 'Tiếng Việt (VI)' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
    locale: 'en',
  },
  decorators: [
    (Story, context) => {
      const theme = (context.globals.theme ?? 'light') as VoocThemeMode;
      const locale = (context.globals.locale ?? 'en') as VoocLocale;
      return (
        <VoocProvider theme={theme} locale={locale}>
          <div className="min-h-screen bg-surface-canvas p-6 text-text-primary transition-colors">
            <Story />
          </div>
        </VoocProvider>
      );
    },
  ],
  parameters: {
    layout: 'fullscreen',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
