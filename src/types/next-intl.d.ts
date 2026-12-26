import type messages from '@/locales/en';
import type { AppLocale } from '@/modules/core/i18n/routing';

declare module 'next-intl' {
  interface AppConfig {
    Locale: AppLocale;
    Messages: typeof messages;
  }
}
