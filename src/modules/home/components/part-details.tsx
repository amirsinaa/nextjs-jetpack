import { Box, chakra, Flex, Link, Text } from '@chakra-ui/react';
import { useFormatter, useTranslations } from 'next-intl';

import { BreakablePath } from '@/modules/common/ui/components/breakable-path';
import { sourceUrl } from '@/modules/core/project';
import { Jetpack } from '@/modules/home/components/jetpack';
import type { PartId } from '@/modules/home/data/part-shapes';
import type { Part } from '@/modules/home/data/parts';

type PartDetailsProps = {
  id: PartId;
  number: number;
  part: Part;
};

export function PartDetails({ id, number, part }: PartDetailsProps) {
  const t = useTranslations('home');
  const describe = useTranslations('parts');
  const format = useFormatter();

  return (
    <Flex
      direction={{ base: 'row', lg: 'column' }}
      gap={{ base: 4, md: 8, lg: 4 }}
      h='100%'
      p={{ base: 4, md: 6 }}
      bg='paper'
      css={{ '--gap': 'var(--color-paper)' }}
    >
      <chakra.svg
        aria-hidden
        viewBox='0 0 400 470'
        color='pine'
        flexShrink={0}
        w={{ base: '6.5rem', md: '10rem', lg: 'auto' }}
        h={{ lg: '10.5rem' }}
        alignSelf={{ base: 'flex-start', lg: 'stretch' }}
      >
        <Jetpack highlight={id} />
      </chakra.svg>
      <Box aria-live='polite' minW={0}>
        <Text fontSize='sm' fontWeight={700} color='pine' lineHeight='1.4'>
          {t('part', { number: format.number(number) })}
        </Text>
        <Flex align='baseline' gap={2} wrap='wrap'>
          <Text
            as='h2'
            fontFamily='heading'
            fontSize={{ base: 'xl', md: '2xl' }}
            fontWeight={700}
            lineHeight='1.3'
          >
            <bdi>{part.name}</bdi>
          </Text>
          <Text as='span' fontSize='sm'>
            <bdi>{part.version}</bdi>
          </Text>
        </Flex>
        <Text mt={1} fontSize='sm' lineHeight='1.65' minH={{ lg: '4.95em' }}>
          {describe(id)}
        </Text>
        <Text mt={2} fontSize='sm' lineHeight='1.6'>
          {t('source-path')}{' '}
          <Link
            href={sourceUrl(part.path)}
            display='inline'
            color='ink'
            fontFamily='mono'
            fontSize='0.8125rem'
            textDecoration='underline'
            textUnderlineOffset='3px'
            overflowWrap='break-word'
          >
            <bdi>
              <BreakablePath>{part.path}</BreakablePath>
            </bdi>
          </Link>
        </Text>
        <Link
          href={part.docs}
          mt={1}
          color='ink'
          fontSize='sm'
          fontWeight={700}
          textDecoration='underline'
          textUnderlineOffset='3px'
        >
          {t('docs', { name: part.name })}
        </Link>
      </Box>
    </Flex>
  );
}
