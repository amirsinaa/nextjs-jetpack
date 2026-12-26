import { Grid, Heading, Text } from '@chakra-ui/react';

import { Section } from '@/modules/common/ui/components/section';

type PageIntroProps = {
  title: string;
  intro: string;
};

export function PageIntro({ title, intro }: PageIntroProps) {
  return (
    <Section bg='sage' pt={{ base: 8, md: 16 }} pb={{ base: 10, md: 16 }}>
      <Grid
        templateColumns={{ base: '1fr', lg: '7fr 5fr' }}
        gap={{ base: 5, lg: 12 }}
        alignItems='end'
      >
        <Heading
          as='h1'
          fontSize={{ base: '2.25rem', md: '3.5rem' }}
          lineHeight='1.12'
          textWrap='balance'
        >
          {title}
        </Heading>
        <Text fontSize={{ base: 'md', md: 'lg' }} maxW='34rem'>
          {intro}
        </Text>
      </Grid>
    </Section>
  );
}
