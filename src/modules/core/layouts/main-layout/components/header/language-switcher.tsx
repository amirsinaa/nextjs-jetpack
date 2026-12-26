import { Button } from '@chakra-ui/react';
import { useLocale } from 'next-intl';

import { Link, usePathname } from '@/modules/core/i18n/navigation';
import { routing } from '@/modules/core/i18n/routing';

export function LanguageSwitcher() {
  const pathname = usePathname();
  const currentLocale = useLocale();
  const targetLocale =
    routing.locales.find((locale) => locale !== currentLocale) ??
    routing.defaultLocale;

  return (
    <Button
      asChild
      size='sm'
      px={3}
      rounded='md'
      alignSelf={{ base: 'flex-start', md: 'center' }}
      ms={{ base: 3, md: 0 }}
      color='white'
      bg='nextjp.100'
      _hover={{ bg: 'nextjp.200', color: 'white' }}
    >
      <Link href={pathname} locale={targetLocale}>
        {targetLocale.toUpperCase()}
      </Link>
    </Button>
  );
}
