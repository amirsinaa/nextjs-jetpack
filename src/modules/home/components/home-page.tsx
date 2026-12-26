'use client';

import { Box, Flex, Heading, Image, Stack } from '@chakra-ui/react';
import NextImage from 'next/image';
import { useTranslations } from 'next-intl';

import { TechStackDrawer } from '@/modules/home/components/tech-stack-drawer';
import placeholder from '~/static/images/image-placeholder.png';

export function HomePage() {
  const t = useTranslations('home');

  return (
    <Flex
      align='center'
      justify={{ base: 'center', md: 'space-around', xl: 'space-between' }}
      direction={{ base: 'column-reverse', md: 'row' }}
      minH='70vh'
      px={8}
      mb={16}
    >
      <Stack
        gap={4}
        w={{ base: '80%', md: '40%' }}
        align={{ base: 'center', md: 'flex-start' }}
      >
        <Heading
          as='h1'
          size={{ base: '3xl', md: '4xl' }}
          fontWeight='bold'
          textAlign={{ base: 'center', md: 'start' }}
        >
          {t('nextjp')} {t('test-translation')}
        </Heading>
        <TechStackDrawer />
      </Stack>
      <Box w={{ base: '80%', sm: '60%', md: '50%' }} mb={{ base: 12, md: 0 }}>
        <Image asChild w='100%' h='auto' rounded='1rem' shadow='2xl'>
          <NextImage
            src={placeholder}
            alt='Nextjs Jetpack'
            sizes='(min-width: 48rem) 50vw, 80vw'
            preload
          />
        </Image>
      </Box>
    </Flex>
  );
}
