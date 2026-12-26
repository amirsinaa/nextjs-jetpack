import { chakra, Flex } from '@chakra-ui/react';
import { useTranslations } from 'next-intl';

export function Wordmark() {
  const t = useTranslations('common');

  return (
    <Flex
      as='span'
      align='center'
      gap={2.5}
      fontFamily='heading'
      fontSize={{ base: 'md', sm: 'lg' }}
      fontWeight={700}
      lineHeight='1'
      whiteSpace='nowrap'
    >
      <chakra.svg aria-hidden viewBox='0 0 32 32' h={8} fill='currentColor'>
        <path d='M3 9L5 5H8L10 9V21H3Z M22 9L24 5H27L29 9V21H22Z M12 8H20V20H12Z M10 13H22V15H10Z M4 22.500H9L11 29H2Z M23 22.500H28L30 29H21Z' />
      </chakra.svg>
      <bdi>{t('site-name')}</bdi>
    </Flex>
  );
}
