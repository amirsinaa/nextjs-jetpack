import type { AppLocale } from '@/modules/core/i18n/routing';

const loadMessages = {
  fa: () => import('@/locales/fa'),
  en: () => import('@/locales/en'),
};

export async function getMessages(locale: AppLocale) {
  return (await loadMessages[locale]()).default;
}
