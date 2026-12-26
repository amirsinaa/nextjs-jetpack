import { Link } from '@chakra-ui/react';
import { useLocale } from 'next-intl';

import { Link as NextLink, usePathname } from '@/modules/core/i18n/navigation';
import {
  type AppLocale,
  localeDirections,
  routing,
} from '@/modules/core/i18n/routing';

const languageNames: Record<AppLocale, string> = {
  fa: 'فارسی',
  en: 'English',
};

export function LanguageSwitcher() {
  const pathname = usePathname();
  const currentLocale = useLocale();
  const targetLocale =
    routing.locales.find((locale) => locale !== currentLocale) ??
    routing.defaultLocale;

  return (
    <Link
      asChild
      alignItems='center'
      justifyContent='center'
      h='100%'
      px={{ base: 3, sm: 5 }}
      bg='ink'
      color='paper'
      fontWeight={700}
      _hover={{ bg: 'pine', textDecoration: 'none' }}
    >
      <NextLink
        href={pathname}
        locale={targetLocale}
        lang={targetLocale}
        dir={localeDirections[targetLocale]}
      >
        {languageNames[targetLocale]}
      </NextLink>
    </Link>
  );
}
