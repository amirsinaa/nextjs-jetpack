import { useTranslations } from 'next-intl';

import { ActionLink } from '@/modules/common/ui/components/action-link';
import { EmptySlot } from '@/modules/common/ui/components/empty-slot';
import { Link } from '@/modules/core/i18n/navigation';

export default function NotFoundPage() {
  const t = useTranslations('error');

  return (
    <EmptySlot title={t('not-found')} hint={t('not-found-hint')}>
      <ActionLink asChild>
        <Link href='/'>{t('back-home')}</Link>
      </ActionLink>
    </EmptySlot>
  );
}
