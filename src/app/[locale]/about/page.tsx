import type { Locale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';

import { AboutPage } from '@/modules/about/components/about-page';

export default async function Page({ params }: PageProps<'/[locale]/about'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  return <AboutPage />;
}
