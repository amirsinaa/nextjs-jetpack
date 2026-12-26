import {
  Box,
  Flex,
  HStack,
  IconButton,
  Stack,
  useDisclosure,
} from '@chakra-ui/react';
import { useTranslations } from 'next-intl';
import { AiOutlineClose } from 'react-icons/ai';
import { GiHamburgerMenu } from 'react-icons/gi';

import { usePathname } from '@/modules/core/i18n/navigation';
import { LanguageSwitcher } from '@/modules/core/layouts/main-layout/components/header/language-switcher';
import { NavbarLink } from '@/modules/core/layouts/main-layout/components/header/navbar-link';

export function NavbarMenu() {
  const t = useTranslations('header');
  const pathname = usePathname();
  const { open, onToggle, onClose } = useDisclosure();
  const isInternalPage = pathname.includes('/news/');

  const menuLinks = [
    { name: t('home'), path: '/' },
    { name: t('about'), path: '/about' },
    { name: 'Tailwind', path: '/tailwind' },
  ];

  const menuItems = (
    <>
      {menuLinks.map((link) => (
        <NavbarLink
          key={link.path}
          name={link.name}
          path={link.path}
          onClose={onClose}
        />
      ))}
      {!isInternalPage && <LanguageSwitcher />}
    </>
  );

  return (
    <Box
      as='header'
      bg='white'
      px={4}
      boxShadow='md'
      position='fixed'
      top={0}
      w='100%'
      zIndex='999'
    >
      <Flex
        h={16}
        alignItems='center'
        justifyContent='center'
        w={['100%', '95%', '90%', '85%', '80%', '75%']}
        maxW='1200px'
        mx='auto'
      >
        <IconButton
          variant='subtle'
          aria-label={t('menu')}
          aria-expanded={open}
          display={{ base: 'inline-flex', md: 'none' }}
          onClick={onToggle}
        >
          {open ? <AiOutlineClose /> : <GiHamburgerMenu />}
        </IconButton>
        <HStack as='nav' gap={4} display={{ base: 'none', md: 'flex' }}>
          {menuItems}
        </HStack>
      </Flex>

      {open && (
        <Stack as='nav' gap={4} pb={4} display={{ base: 'flex', md: 'none' }}>
          {menuItems}
        </Stack>
      )}
    </Box>
  );
}
