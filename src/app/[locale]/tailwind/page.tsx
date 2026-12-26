import type { Locale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';

import { StylingPage } from '@/modules/styling/components/styling-page';

export default async function Page({
  params,
}: PageProps<'/[locale]/tailwind'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  return <StylingPage />;
}
