import type { Locale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';

import { HomePage } from '@/modules/home/components/home-page';

export default async function Page({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  return <HomePage />;
}
