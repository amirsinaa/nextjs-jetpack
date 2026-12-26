import { PartPieces } from '@/modules/home/components/part-pieces';
import {
  type PartId,
  partIds,
  partShapes,
} from '@/modules/home/data/part-shapes';

type JetpackProps = {
  highlight?: PartId;
  omit?: PartId[];
};

const drawingOrder: PartId[] = [
  'storybook',
  'next',
  ...partIds.filter((id) => id !== 'next' && id !== 'storybook'),
];

export function Jetpack({ highlight, omit = [] }: JetpackProps) {
  return drawingOrder
    .filter((id) => !omit.includes(id))
    .map((id) => (
      <g
        key={id}
        fill={id === highlight ? 'var(--color-signal)' : 'currentColor'}
        stroke='var(--gap)'
        strokeWidth={3}
        style={{ transition: 'fill 0.2s' }}
      >
        <PartPieces shape={partShapes[id]} />
      </g>
    ));
}
