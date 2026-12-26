import { defineRouting } from 'next-intl/routing';

import type { LanguageDirection } from '@/modules/core/rtl-provider/types/language-direction';

export const routing = defineRouting({
  locales: ['fa', 'en'],
  defaultLocale: 'fa',
  localePrefix: 'as-needed',
  localeDetection: false,
});

export type AppLocale = (typeof routing.locales)[number];

export const localeDirections: Record<AppLocale, LanguageDirection> = {
  fa: 'rtl',
  en: 'ltr',
};
