import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';

import '@/styles/globals.css';

import { AppProvider } from '@/modules/core/app-provider';
import { localeDirections, routing } from '@/modules/core/i18n/routing';
import { MainLayout } from '@/modules/core/layouts/main-layout';

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export const metadata: Metadata = {
  metadataBase: baseUrl ? new URL(baseUrl) : undefined,
  title: 'Nextjs Jetpack',
  icons: '/favicon.ico',
};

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
    <html lang={locale} dir={localeDirections[locale]}>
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
