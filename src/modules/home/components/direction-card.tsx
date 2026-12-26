import { Box, chakra, Flex, Text } from '@chakra-ui/react';
import { useFormatter, useTranslations } from 'next-intl';

import { Jetpack } from '@/modules/home/components/jetpack';

const newYear = new Date('2027-03-21T00:00:00Z');

export function DirectionCard({ address }: { address: string }) {
  const t = useTranslations('direction');
  const format = useFormatter();

  const rows = [
    { label: t('address'), value: address },
    { label: t('number'), value: format.number(1234567) },
    {
      label: t('date'),
      value: format.dateTime(newYear, { dateStyle: 'long', timeZone: 'UTC' }),
    },
  ];

  return (
    <Flex
      h='100%'
      align='center'
      justify='space-between'
      px={{ base: 4, md: 10 }}
      py={8}
    >
      <Box w='50%' pe={{ base: 3, md: 10 }}>
        <Text
          fontFamily='heading'
          fontWeight={700}
          fontSize={{ base: '2.25rem', md: '4rem', lg: '5rem' }}
          lineHeight='1.1'
        >
          {t('title')}
        </Text>
        <Box
          as='dl'
          mt={{ base: 5, md: 8 }}
          fontSize={{ base: 'sm', md: 'md' }}
        >
          {rows.map(({ label, value }) => (
            <Flex
              key={label}
              direction={{ base: 'column', md: 'row' }}
              mt={{ base: 2, md: 1 }}
              lineHeight='1.5'
            >
              <Box as='dt' minW='11rem' opacity={0.85}>
                {label}
              </Box>
              <Box as='dd' m={0} fontWeight={700}>
                <bdi>{value}</bdi>
              </Box>
            </Flex>
          ))}
        </Box>
      </Box>
      <chakra.svg
        aria-hidden
        viewBox='0 60 400 380'
        flexShrink={0}
        h={{ base: '9rem', md: '17rem' }}
        maxW='42%'
      >
        <Jetpack omit={['storybook', 'biome']} />
      </chakra.svg>
    </Flex>
  );
}
