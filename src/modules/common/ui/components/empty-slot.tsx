'use client';

import { Box, chakra, Heading, Text } from '@chakra-ui/react';
import type { ReactNode } from 'react';

import { Frame } from '@/modules/common/ui/components/frame';
import { Section } from '@/modules/common/ui/components/section';

type EmptySlotProps = {
  title: string;
  hint: string;
  children: ReactNode;
};

export function EmptySlot({ title, hint, children }: EmptySlotProps) {
  return (
    <Section bg='sage' minH='calc(100dvh - 10rem)'>
      <Frame templateColumns={{ base: '1fr', md: '2fr 3fr' }}>
        <chakra.svg
          aria-hidden
          viewBox='0 0 400 320'
          w='100%'
          h='100%'
          minH='14rem'
          bg='sage'
        >
          <path
            d='M200 0V70M200 320V250M0 160H90M400 160H310'
            stroke='var(--color-pine)'
            strokeWidth={9}
          />
          <path
            d='M130 80H270L300 110V210L270 240H130L100 210V110Z'
            fill='none'
            stroke='var(--color-pine)'
            strokeWidth={4}
            strokeDasharray='14 10'
          />
        </chakra.svg>
        <Box bg='paper' p={{ base: 6, md: 12 }}>
          <Heading
            as='h1'
            fontSize={{ base: '2.25rem', md: '3.5rem' }}
            lineHeight='1.12'
          >
            {title}
          </Heading>
          <Text mt={4} mb={7} fontSize='lg'>
            {hint}
          </Text>
          {children}
        </Box>
      </Frame>
    </Section>
  );
}
