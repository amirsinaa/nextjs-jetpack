import { Box, chakra } from '@chakra-ui/react';
import { useFormatter } from 'next-intl';

import { PartPieces } from '@/modules/home/components/part-pieces';
import { type PartId, partShapes } from '@/modules/home/data/part-shapes';

const unit = 132;
const gutter = 8;
const lift = 12;
const bleed = 40;

const spanSize = (cells: number) => cells * unit + (cells - 1) * gutter;

type PartCellProps = {
  id: PartId;
  name: string;
  number: number;
  selected: boolean;
  onSelect: (id: PartId) => void;
};

export function PartCell({
  id,
  name,
  number,
  selected,
  onSelect,
}: PartCellProps) {
  const format = useFormatter();
  const shape = partShapes[id];
  const [columns, rows] = shape.span ?? [1, 1];
  const [x, y] = shape.center;
  const width = spanSize(columns);
  const height = spanSize(rows);
  const top = y + lift - height / 2;
  const left = x - width / 2;
  const right = x + width / 2;
  const stub = selected ? 0.3 : 1;

  const place = (value: number, origin: number) =>
    origin + (value - origin) * shape.scale;

  const gates = shape.gates.map(({ side, at, to }) => {
    if (side === 'top') {
      const gateX = place(at, x);

      return {
        key: `${side}-${at}`,
        d: `M${gateX} ${top - bleed}V${place(to ?? y, y)}`,
        style: {
          transform: `scaleY(${stub})`,
          transformOrigin: `${gateX}px ${top}px`,
        },
      };
    }

    const gateY = place(at, y);
    const [edge, outside] =
      side === 'left' ? [left, left - bleed] : [right, right + bleed];

    return {
      key: `${side}-${at}`,
      d: `M${outside} ${gateY}H${place(to ?? x, x)}`,
      style: {
        transform: `scaleX(${stub})`,
        transformOrigin: `${edge}px ${gateY}px`,
      },
    };
  });

  return (
    <chakra.button
      type='button'
      aria-pressed={selected}
      onClick={() => onSelect(id)}
      position='relative'
      overflow='hidden'
      gridColumn={`span ${columns}`}
      gridRow={`span ${rows}`}
      bg='sage'
      color='pine'
      cursor='pointer'
      css={{ '--gap': 'var(--color-sage)' }}
      _hover={{ color: 'ink' }}
      _focusVisible={{ outlineOffset: '-3px' }}
    >
      <chakra.svg
        aria-hidden
        viewBox={`${left} ${top} ${width} ${height}`}
        position='absolute'
        inset={0}
        w='100%'
        h='100%'
        overflow='visible'
      >
        {gates.map(({ key, d, style }) => (
          <path
            key={key}
            d={d}
            stroke='var(--color-pine)'
            strokeWidth={5}
            style={{ ...style, transition: 'transform 0.2s' }}
          />
        ))}
        <g
          fill={selected ? 'var(--color-signal)' : 'currentColor'}
          transform={`translate(${x} ${y}) rotate(${shape.rotate ?? 0}) scale(${shape.scale}) translate(${-x} ${-y})`}
          style={{ transition: 'fill 0.2s' }}
        >
          <PartPieces shape={shape} squeeze={shape.squeeze} />
        </g>
      </chakra.svg>
      <Box
        as='span'
        position='absolute'
        top={0}
        insetStart={0}
        minW='1.75rem'
        px={1.5}
        pb={1}
        bg='pine'
        color='paper'
        fontFamily='heading'
        fontSize='sm'
        fontWeight={700}
        lineHeight='1.6'
      >
        {format.number(number)}
      </Box>
      <Box
        as='span'
        position='absolute'
        bottom={{ base: 1.5, md: 2 }}
        insetInline={1}
        color='ink'
        fontSize={{ base: 'min(0.8125rem, 3.9cqw)', md: 'sm' }}
        fontWeight={700}
        lineHeight='1.3'
        textAlign='center'
      >
        <bdi>{name}</bdi>
      </Box>
    </chakra.button>
  );
}
