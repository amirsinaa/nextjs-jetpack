import { Box, Flex, Grid, Heading, Text } from '@chakra-ui/react';
import { useFormatter, useTranslations } from 'next-intl';

import { CommandLine } from '@/modules/common/ui/components/command-line';
import { Section } from '@/modules/common/ui/components/section';
import { repositoryUrl } from '@/modules/core/project';
import {
  AssembledDrawing,
  FlightDrawing,
  PartsDrawing,
} from '@/modules/home/components/step-drawings';

export function SetupSteps() {
  const t = useTranslations('home');
  const format = useFormatter();

  const steps = [
    {
      title: t('step-clone'),
      note: t('step-clone-note'),
      command: `git clone ${repositoryUrl}.git`,
      drawing: <PartsDrawing />,
    },
    {
      title: t('step-install'),
      note: t('step-install-note'),
      command: 'cd nextjs-jetpack && pnpm install',
      drawing: <AssembledDrawing />,
    },
    {
      title: t('step-run'),
      note: t('step-run-note'),
      command: 'pnpm dev',
      drawing: <FlightDrawing />,
    },
  ];

  return (
    <Section
      id='start'
      scrollMarginTop='4.5rem'
      bg='pine'
      color='sage'
      css={{ '--gap': 'var(--color-pine)', '--focus': 'var(--color-paper)' }}
    >
      <Heading as='h2' size={{ base: '3xl', md: '5xl' }} color='paper'>
        {t('steps-title')}
      </Heading>
      <Grid
        as='ol'
        listStyleType='none'
        mt={{ base: 8, md: 12 }}
        templateColumns={{ base: '1fr', lg: 'repeat(3, minmax(0, 1fr))' }}
        gap={{ base: 14, lg: 10 }}
      >
        {steps.map(({ title, note, command, drawing }, index) => (
          <Box as='li' key={command}>
            <Flex align='flex-end' h={{ lg: '20.5rem' }}>
              {drawing}
            </Flex>
            <Heading as='h3' size='2xl' mt={6} color='paper'>
              {format.number(index + 1)}. {title}
            </Heading>
            <Text mt={1} mb={4} color='paper'>
              {note}
            </Text>
            <CommandLine command={command} />
          </Box>
        ))}
      </Grid>
    </Section>
  );
}
