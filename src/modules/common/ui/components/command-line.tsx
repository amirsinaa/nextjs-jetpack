'use client';

import { Box, Button, Flex, useClipboard } from '@chakra-ui/react';
import { useTranslations } from 'next-intl';

import { BreakablePath } from '@/modules/common/ui/components/breakable-path';

export function CommandLine({ command }: { command: string }) {
  const t = useTranslations('common');
  const { copied, copy } = useClipboard({ value: command });

  return (
    <Flex dir='ltr' bg='ink' color='paper' align='stretch'>
      <Box
        as='code'
        flex='1'
        minW={0}
        px={4}
        py={3}
        fontFamily='mono'
        fontSize='sm'
        lineHeight='1.6'
        textAlign='left'
        overflowWrap='break-word'
      >
        <BreakablePath>{command}</BreakablePath>
      </Box>
      <Button
        onClick={copy}
        aria-label={`${t('copy')}: ${command}`}
        h='auto'
        minW='4.75rem'
        px={3}
        bg='sage'
        color='ink'
        fontFamily='body'
        fontWeight={700}
        _hover={{ bg: 'paper' }}
      >
        <span aria-live='polite'>{copied ? t('copied') : t('copy')}</span>
      </Button>
    </Flex>
  );
}
