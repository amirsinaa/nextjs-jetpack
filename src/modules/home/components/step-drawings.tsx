'use client';

import { chakra } from '@chakra-ui/react';
import type { ReactNode } from 'react';

import { Jetpack } from '@/modules/home/components/jetpack';
import { PartPieces } from '@/modules/home/components/part-pieces';
import { type PartId, partShapes } from '@/modules/home/data/part-shapes';

const framed: {
  id: PartId;
  x: number;
  y: number;
  scale: number;
  gates: number[];
}[] = [
  { id: 'next', x: 90, y: 195, scale: 0.72, gates: [0] },
  { id: 'intl', x: 230, y: 195, scale: 0.72, gates: [-26, 26] },
  { id: 'typescript', x: 90, y: 385, scale: 0.75, gates: [0] },
  { id: 'motion', x: 230, y: 385, scale: 0.75, gates: [-27, 27] },
];

const ground = 566;

type DrawingProps = {
  top: number;
  left?: number;
  width?: number;
  children: ReactNode;
};

function Drawing({ top, left = 12, width = 376, children }: DrawingProps) {
  return (
    <chakra.svg
      aria-hidden
      viewBox={`${left} ${top} ${width} ${ground - top}`}
      h={{
        base: `${(ground - top) * 0.027}rem`,
        md: `${(ground - top) * 0.036}rem`,
      }}
      maxW='100%'
    >
      {children}
    </chakra.svg>
  );
}

export function PartsDrawing() {
  return (
    <Drawing top={150} left={50} width={300}>
      <g transform='translate(40 116)' fill='currentColor'>
        <path
          d='M15 85H305V445H15ZM160 85V445M15 305H305'
          fill='none'
          stroke='currentColor'
          strokeWidth={9}
        />
        {framed.map(({ id, x, y, scale, gates }) => {
          const shape = partShapes[id];
          const [cx, cy] = shape.center;

          return (
            <g key={id}>
              <path
                d={gates.map((gate) => `M${x + gate} ${y}V${y - 95}`).join('')}
                stroke='currentColor'
                strokeWidth={5}
              />
              <g
                transform={`translate(${x} ${y}) scale(${scale}) translate(${-cx} ${-cy})`}
              >
                <PartPieces shape={shape} squeeze={shape.squeeze} />
              </g>
            </g>
          );
        })}
      </g>
    </Drawing>
  );
}

export function AssembledDrawing() {
  return (
    <Drawing top={112}>
      <g transform='translate(0 110)'>
        <Jetpack omit={['biome']} />
      </g>
    </Drawing>
  );
}

export function FlightDrawing() {
  return (
    <Drawing top={0}>
      <g transform='translate(0 -10)'>
        {[79, 321].map((x) => (
          <path
            key={x}
            d={`M${x - 30} 414H${x + 30}L${x + 20} 446L${x + 24} 470L${x + 9} 462L${x} 512L${x - 9} 462L${x - 24} 470L${x - 20} 446Z`}
            fill='var(--color-signal)'
          />
        ))}
        <Jetpack omit={['biome', 'storybook']} />
      </g>
      <g transform='translate(0 110)' fill='currentColor'>
        <path d='M191 428V418H209V428H300L318 456H82L100 428Z' />
      </g>
    </Drawing>
  );
}
