'use client';

import { Box, Center, chakra } from '@chakra-ui/react';
import { NextIntlClientProvider, useTranslations } from 'next-intl';
import { useState } from 'react';

import en from '@/locales/en/direction.json';
import fa from '@/locales/fa/direction.json';
import { type AppLocale, localeDirections } from '@/modules/core/i18n/routing';
import { DirectionCard } from '@/modules/home/components/direction-card';

type Side = {
  locale: AppLocale;
  direction: typeof en;
  address: string;
  bg: string;
  color: string;
  clipPath: string;
};

const sides: Side[] = [
  {
    locale: 'en',
    direction: en,
    address: '/en',
    bg: 'sage',
    color: 'ink',
    clipPath: 'inset(0 calc(100% - var(--seam)) 0 0)',
  },
  {
    locale: 'fa',
    direction: fa,
    address: '/',
    bg: 'pine',
    color: 'paper',
    clipPath: 'inset(0 0 0 var(--seam))',
  },
];

export function DirectionDemo() {
  const t = useTranslations('home');
  const [seam, setSeam] = useState(50);

  return (
    <Box
      dir='ltr'
      position='relative'
      h={{ base: '23rem', md: '27rem' }}
      overflow='hidden'
      style={{ '--seam': `${seam}%` } as React.CSSProperties}
    >
      {sides.map(({ locale, direction, address, bg, color, clipPath }) => (
        <Box
          key={locale}
          lang={locale}
          dir={localeDirections[locale]}
          position='absolute'
          inset={0}
          bg={bg}
          color={color}
          css={{ clipPath, '--gap': `var(--color-${bg})` }}
        >
          <NextIntlClientProvider
            locale={locale}
            messages={{ direction }}
            timeZone='UTC'
          >
            <DirectionCard address={address} />
          </NextIntlClientProvider>
        </Box>
      ))}
      <chakra.input
        type='range'
        min={0}
        max={100}
        value={seam}
        onChange={(event) => setSeam(Number(event.target.value))}
        aria-label={t('direction-control')}
        className='peer'
        position='absolute'
        inset={0}
        w='100%'
        h='100%'
        m={0}
        opacity={0}
        cursor='ew-resize'
        touchAction='pan-y'
        zIndex={1}
      />
      <Box
        position='absolute'
        insetBlock={0}
        left='var(--seam)'
        w='4px'
        ms='-2px'
        bg='signal'
        pointerEvents='none'
      />
      <Center
        position='absolute'
        bottom={0}
        left='var(--seam)'
        w={12}
        h={12}
        transform='translateX(-50%)'
        bg='signal'
        color='paper'
        pointerEvents='none'
        css={{
          'input:focus-visible ~ &': {
            outline: '3px solid var(--color-paper)',
            outlineOffset: '-6px',
          },
        }}
      >
        <svg
          aria-hidden='true'
          width='24'
          height='24'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='3'
        >
          <path d='M8 6L2 12L8 18M16 6L22 12L16 18M2 12H22' />
        </svg>
      </Center>
    </Box>
  );
}
