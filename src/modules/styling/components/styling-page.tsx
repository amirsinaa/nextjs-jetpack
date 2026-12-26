import { Box, Heading, Text } from '@chakra-ui/react';
import { useTranslations } from 'next-intl';

import { Frame, FrameCell } from '@/modules/common/ui/components/frame';
import { PageIntro } from '@/modules/common/ui/components/page-intro';
import { Section } from '@/modules/common/ui/components/section';
import { ChakraCard } from '@/modules/styling/components/chakra-card';
import { TailwindCard } from '@/modules/styling/components/tailwind-card';
import {
  chakraSnippet,
  tailwindSnippet,
} from '@/modules/styling/data/snippets';

const colors = ['sage', 'pine', 'ink', 'paper', 'signal'];

export function StylingPage() {
  const t = useTranslations('styling');

  const samples = [
    { name: 'Chakra UI', Card: ChakraCard, code: chakraSnippet },
    { name: 'Tailwind', Card: TailwindCard, code: tailwindSnippet },
  ];

  return (
    <>
      <PageIntro title={t('title')} intro={t('intro')} />
      <Section>
        <Frame
          templateColumns={{ base: '1fr', lg: 'repeat(2, minmax(0, 1fr))' }}
        >
          {samples.map(({ name, Card, code }) => (
            <FrameCell key={name}>
              <Heading as='h2' size='xl' mb={5}>
                {t('built-with', { name })}
              </Heading>
              <Card
                title={t('card-title')}
                text={t('card-text')}
                action={t('card-action')}
              />
              <Box
                as='pre'
                dir='ltr'
                mt={6}
                fontFamily='mono'
                fontSize='sm'
                lineHeight='1.7'
                textAlign='left'
                overflowX='auto'
              >
                <code>{code}</code>
              </Box>
            </FrameCell>
          ))}
        </Frame>

        <Heading
          as='h2'
          size={{ base: '3xl', md: '4xl' }}
          mt={{ base: 12, md: 20 }}
        >
          {t('colors-title')}
        </Heading>
        <Text mt={2} mb={8}>
          {t('colors-intro')}
        </Text>
        <Frame
          templateColumns={{ base: 'repeat(2, 1fr)', md: 'repeat(5, 1fr)' }}
        >
          {colors.map((color) => (
            <Box key={color} bg='paper'>
              <Box h='7rem' bg={color} />
              <Box
                p={4}
                fontFamily='mono'
                fontSize='sm'
                lineHeight='1.8'
                dir='ltr'
              >
                bg='{color}'
                <br />
                bg-{color}
              </Box>
            </Box>
          ))}
        </Frame>
      </Section>
    </>
  );
}
