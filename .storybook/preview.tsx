import '@/styles/globals.css';

import { ChakraProvider } from '@chakra-ui/react';
import type { Preview } from '@storybook/nextjs-vite';
import { NextIntlClientProvider } from 'next-intl';

import en from '@/locales/en';
import fa from '@/locales/fa';
import { localeDirections, routing } from '@/modules/core/i18n/routing';
import { system } from '@/modules/core/layouts/main-layout/theme';
import { RtlProvider } from '@/modules/core/rtl-provider';
import { fontVariables } from '@/styles/fonts';

const messages = { en, fa };

document.documentElement.classList.add(...fontVariables.split(' '));

const preview: Preview = {
  parameters: {
    nextjs: { appDirectory: true },
  },
  globalTypes: {
    locale: {
      description: 'Language',
      toolbar: { icon: 'globe', items: [...routing.locales] },
    },
  },
  initialGlobals: { locale: routing.defaultLocale },
  decorators: [
    (Story, { globals }) => {
      const locale: keyof typeof messages = globals.locale;

      return (
        <NextIntlClientProvider locale={locale} messages={messages[locale]}>
          <RtlProvider locale={locale}>
            <ChakraProvider value={system}>
              <div dir={localeDirections[locale]}>
                <Story />
              </div>
            </ChakraProvider>
          </RtlProvider>
        </NextIntlClientProvider>
      );
    },
  ],
};

export default preview;
