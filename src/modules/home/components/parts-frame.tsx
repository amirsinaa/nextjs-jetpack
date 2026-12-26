'use client';

import { Box, Grid } from '@chakra-ui/react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { Frame, frameWidth } from '@/modules/common/ui/components/frame';
import { PartCell } from '@/modules/home/components/part-cell';
import { PartDetails } from '@/modules/home/components/part-details';
import { type PartId, partIds } from '@/modules/home/data/part-shapes';
import type { Part } from '@/modules/home/data/parts';

const cellSize = (columns: number) =>
  `minmax(calc((100cqw - ${columns - 1} * ${frameWidth}) / ${columns}), 1fr)`;

type PartsFrameProps = {
  parts: Record<PartId, Part>;
};

export function PartsFrame({ parts }: PartsFrameProps) {
  const t = useTranslations('home');
  const [selected, setSelected] = useState<PartId>('intl');

  return (
    <Frame
      as='section'
      aria-label={t('parts-title')}
      templateColumns={{ base: 'minmax(0, 1fr)', lg: 'minmax(0, 1fr) 21rem' }}
    >
      <Box containerType='inline-size'>
        <Grid
          templateColumns={{
            base: 'repeat(3, minmax(0, 1fr))',
            md: 'repeat(6, minmax(0, 1fr))',
          }}
          autoRows={{ base: cellSize(3), md: cellSize(6) }}
          gap={frameWidth}
          h='100%'
        >
          {partIds.map((id, index) => (
            <PartCell
              key={id}
              id={id}
              name={parts[id].name}
              number={index + 1}
              selected={id === selected}
              onSelect={setSelected}
            />
          ))}
        </Grid>
      </Box>
      <Box
        order={{ base: -1, lg: 0 }}
        position={{ base: 'sticky', lg: 'static' }}
        top='4.5rem'
        zIndex={1}
        outline={{ base: '8px solid var(--color-pine)', lg: 'none' }}
      >
        <PartDetails
          id={selected}
          number={partIds.indexOf(selected) + 1}
          part={parts[selected]}
        />
      </Box>
    </Frame>
  );
}
