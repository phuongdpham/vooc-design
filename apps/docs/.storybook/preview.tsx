import '@phuongdpham/vooc-ui/fonts.css';
import '../src/docs.css';

import type { Preview } from '@storybook/react-vite';
import { VoocProvider, type VoocLocale, type VoocThemeMode } from '@phuongdpham/vooc-ui';
import { useEffect } from 'react';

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
    preset: {
      description: 'Vooc Accent Preset',
      toolbar: {
        title: 'Preset',
        icon: 'paintbrush',
        items: [
          { value: 'chan-nau', title: 'Chân nâu (Default)' },
          { value: 'son-tra', title: 'Sơn Trà (Green)' },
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
    preset: 'chan-nau',
    locale: 'en',
  },
  decorators: [
    (Story, context) => {
      const theme = (context.globals.theme ?? 'light') as VoocThemeMode;
      const preset = (context.globals.preset ?? 'chan-nau') as string;
      const locale = (context.globals.locale ?? 'en') as VoocLocale;

      useEffect(() => {
        if (preset === 'son-tra') {
          document.documentElement.dataset.preset = 'son-tra';
        } else {
          delete document.documentElement.dataset.preset;
        }
      }, [preset]);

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
