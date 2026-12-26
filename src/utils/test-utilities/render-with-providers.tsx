import { ChakraProvider } from '@chakra-ui/react';
import { render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import type { ReactElement } from 'react';

import { getMessages } from '@/modules/core/i18n/messages';
import type { AppLocale } from '@/modules/core/i18n/routing';
import { system } from '@/modules/core/layouts/main-layout/theme';

export async function renderWithProviders(
  ui: ReactElement,
  locale: AppLocale = 'en',
) {
  const messages = await getMessages(locale);

  return render(
    <NextIntlClientProvider locale={locale} messages={messages}>
      <ChakraProvider value={system}>{ui}</ChakraProvider>
    </NextIntlClientProvider>,
  );
}
