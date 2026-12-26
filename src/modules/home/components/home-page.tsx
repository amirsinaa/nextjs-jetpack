import { Box, Flex, Grid, Heading, Text } from '@chakra-ui/react';
import { useTranslations } from 'next-intl';

import { ActionLink } from '@/modules/common/ui/components/action-link';
import { Section } from '@/modules/common/ui/components/section';
import { repositoryUrl } from '@/modules/core/project';
import { DirectionDemo } from '@/modules/home/components/direction-demo';
import { PartsFrame } from '@/modules/home/components/parts-frame';
import { SetupSteps } from '@/modules/home/components/setup-steps';
import { parts } from '@/modules/home/data/parts';

export function HomePage() {
  const t = useTranslations('home');

  return (
    <>
      <Section bg='sage' pt={{ base: 8, md: 12 }} pb={{ base: 12, md: 16 }}>
        <Grid
          templateColumns={{ base: '1fr', lg: '8fr 5fr' }}
          gap={{ base: 5, lg: 12 }}
          alignItems='end'
          mb={{ base: 8, md: 10 }}
        >
          <Heading
            as='h1'
            fontSize={{ base: '2.25rem', md: '3.5rem' }}
            lineHeight='1.12'
            textWrap='balance'
          >
            {t('title')}
          </Heading>
          <Box>
            <Text fontSize={{ base: 'md', md: 'lg' }} maxW='34rem'>
              {t('intro')}
            </Text>
            <Flex gap={3} mt={5} wrap='wrap'>
              <ActionLink href='#start'>{t('start')}</ActionLink>
              <ActionLink href={repositoryUrl} kind='outline'>
                {t('source')}
              </ActionLink>
            </Flex>
          </Box>
        </Grid>
        <PartsFrame parts={parts} />
      </Section>

      <Section>
        <Grid
          templateColumns={{ base: '1fr', lg: '7fr 5fr' }}
          gap={{ base: 3, lg: 12 }}
          alignItems='end'
          mb={{ base: 8, md: 10 }}
        >
          <Heading as='h2' size={{ base: '3xl', md: '5xl' }}>
            {t('direction-title')}
          </Heading>
          <Text maxW='34rem'>{t('direction-intro')}</Text>
        </Grid>
        <DirectionDemo />
      </Section>

      <SetupSteps />
    </>
  );
}
