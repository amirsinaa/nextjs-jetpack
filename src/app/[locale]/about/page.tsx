import { Box } from '@chakra-ui/react';
import type { Locale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';

export default async function AboutPage({
  params,
}: PageProps<'/[locale]/about'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations('about');

  return (
    <Box bg='nextjp.100' color='white' p={3} borderStartEndRadius='10px'>
      {t('about-app')}
    </Box>
  );
}
