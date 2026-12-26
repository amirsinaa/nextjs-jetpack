import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import '@/styles/globals.css';

import { AppProvider } from '@/modules/core/app-provider';
import { localeDirections, routing } from '@/modules/core/i18n/routing';
import { MainLayout } from '@/modules/core/layouts/main-layout';
import { fontVariables } from '@/styles/fonts';

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export async function generateMetadata({
  params,
}: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale: hasLocale(routing.locales, locale) ? locale : routing.defaultLocale,
    namespace: 'common',
  });

  return {
    metadataBase: baseUrl ? new URL(baseUrl) : undefined,
    title: t('site-name'),
    description: t('description'),
    icons: '/icon.svg',
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<'/[locale]'>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      dir={localeDirections[locale]}
      className={fontVariables}
    >
      <body>
        <NextIntlClientProvider>
          <AppProvider locale={locale}>
            <MainLayout>{children}</MainLayout>
          </AppProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
