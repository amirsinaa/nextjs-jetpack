import type { Locale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import {
  FeatureCard,
  type FeatureCardAccent,
} from '@/modules/common/ui/components/feature-card';

const highlights = ['first', 'second'];
const cardAccents: FeatureCardAccent[] = ['indigo', 'green', 'red'];

export default async function TailwindPage({
  params,
}: PageProps<'/[locale]/tailwind'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations('common');

  return (
    <>
      <div className='bg-white py-12'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <div className='lg:text-center'>
            <h2 className='text-base font-semibold uppercase tracking-wide text-indigo-600'>
              {t('sample')}
            </h2>
            <p className='mt-2 text-3xl font-extrabold leading-8 tracking-tight text-gray-900 sm:text-4xl'>
              Tailwind + ChakraUI integration
            </p>
          </div>

          <ul className='mt-10 grid gap-10 md:grid-cols-2 md:gap-x-8'>
            {highlights.map((highlight) => (
              <li key={highlight} className='relative'>
                <div className='absolute h-12 w-12 rounded-md bg-indigo-500' />
                <p className='ms-16 text-lg font-medium leading-6 text-gray-900'>
                  {t('tailwind')}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3'>
        {cardAccents.map((accent) => (
          <FeatureCard
            key={accent}
            accent={accent}
            title={t('tailwind')}
            description={t('lorem')}
          />
        ))}
      </div>
    </>
  );
}
