import { Box, chakra, Flex, Link, useDisclosure } from '@chakra-ui/react';
import { useTranslations } from 'next-intl';
import { SiGithub } from 'react-icons/si';

import { Link as NextLink, usePathname } from '@/modules/core/i18n/navigation';
import { LanguageSwitcher } from '@/modules/core/layouts/main-layout/components/header/language-switcher';
import { NavbarLink } from '@/modules/core/layouts/main-layout/components/header/navbar-link';
import { Wordmark } from '@/modules/core/layouts/main-layout/components/header/wordmark';
import { repositoryUrl } from '@/modules/core/project';

export function NavbarMenu() {
  const t = useTranslations('header');
  const pathname = usePathname();
  const { open, onToggle, onClose } = useDisclosure();
  const isInternalPage = pathname.includes('/news/');

  const menuItems = [
    { name: t('home'), path: '/' },
    { name: t('about'), path: '/about' },
    { name: t('styling'), path: '/tailwind' },
  ].map((link) => <NavbarLink key={link.path} {...link} onClose={onClose} />);

  return (
    <Box
      as='header'
      position='sticky'
      top={0}
      zIndex='docked'
      bg='sage'
      borderBottom='8px solid'
      borderColor='pine'
    >
      <Flex
        h='4rem'
        maxW='80rem'
        mx='auto'
        ps={{ base: 4, md: 8 }}
        pe={{ base: 0, md: 8 }}
        align='stretch'
      >
        <Link asChild color='ink' me='auto' _hover={{ textDecoration: 'none' }}>
          <NextLink href='/' onClick={onClose}>
            <Wordmark />
          </NextLink>
        </Link>
        <Flex as='nav' display={{ base: 'none', md: 'flex' }} me={2}>
          {menuItems}
        </Flex>
        <Link
          href={repositoryUrl}
          aria-label={t('source')}
          display={{ base: 'none', sm: 'inline-flex' }}
          px={4}
          color='ink'
          _hover={{ color: 'pine' }}
        >
          <SiGithub size={22} aria-hidden />
        </Link>
        {!isInternalPage && <LanguageSwitcher />}
        <chakra.button
          type='button'
          aria-label={open ? t('close-menu') : t('menu')}
          aria-expanded={open}
          onClick={onToggle}
          display={{ base: 'grid', md: 'none' }}
          placeItems='center'
          w={{ base: '3rem', sm: '4rem' }}
          bg='pine'
          color='sage'
          cursor='pointer'
        >
          <svg
            aria-hidden='true'
            width='24'
            height='24'
            viewBox='0 0 24 24'
            stroke='currentColor'
            strokeWidth='3'
          >
            <path
              d={open ? 'M4 4L20 20M20 4L4 20' : 'M2 5H22M2 12H22M2 19H22'}
            />
          </svg>
        </chakra.button>
      </Flex>

      {open && (
        <Flex
          as='nav'
          direction='column'
          display={{ base: 'flex', md: 'none' }}
          px={4}
          pb={4}
        >
          {menuItems}
        </Flex>
      )}
    </Box>
  );
}
