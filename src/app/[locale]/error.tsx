'use client';

import { Button } from '@chakra-ui/react';
import { useTranslations } from 'next-intl';

export default function ErrorPage({ retry }: { retry: () => void }) {
  const t = useTranslations('error');

  return (
    <>
      <h1>{t('client-error')}</h1>
      <Button mt={4} onClick={retry}>
        {t('retry')}
      </Button>
    </>
  );
}
