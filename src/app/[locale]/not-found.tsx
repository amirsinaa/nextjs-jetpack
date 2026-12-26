import { useTranslations } from 'next-intl';

export default function NotFoundPage() {
  const t = useTranslations('error');

  return <h1>{t('not-found')}</h1>;
}
