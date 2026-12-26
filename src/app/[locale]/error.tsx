'use client';

import { useTranslations } from 'next-intl';

import { ActionLink } from '@/modules/common/ui/components/action-link';
import { EmptySlot } from '@/modules/common/ui/components/empty-slot';

export default function ErrorPage({ retry }: { retry: () => void }) {
  const t = useTranslations('error');

  return (
    <EmptySlot title={t('client-error')} hint={t('client-error-hint')}>
      <ActionLink asChild>
        <button type='button' onClick={retry}>
          {t('retry')}
        </button>
      </ActionLink>
    </EmptySlot>
  );
}
