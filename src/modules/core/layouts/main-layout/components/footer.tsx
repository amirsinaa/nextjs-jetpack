import { Box, Flex, Link } from '@chakra-ui/react';
import { useTranslations } from 'next-intl';

import { repositoryUrl } from '@/modules/core/project';

export function Footer() {
  const t = useTranslations('footer');

  const links = [
    { name: t('source'), href: repositoryUrl },
    { name: t('issues'), href: `${repositoryUrl}/issues` },
  ];

  return (
    <Box
      as='footer'
      bg='ink'
      color='paper'
      px={{ base: 4, md: 8 }}
      py={8}
      css={{ '--focus': 'var(--color-paper)' }}
    >
      <Flex
        maxW='76rem'
        mx='auto'
        gap={{ base: 3, md: 8 }}
        direction={{ base: 'column', md: 'row' }}
        fontSize='sm'
      >
        <Box>{t('author')}</Box>
        <Box me='auto'>{t('license')}</Box>
        {links.map(({ name, href }) => (
          <Link
            key={href}
            href={href}
            color='sage'
            textDecoration='underline'
            textUnderlineOffset='3px'
          >
            {name}
          </Link>
        ))}
      </Flex>
    </Box>
  );
}
