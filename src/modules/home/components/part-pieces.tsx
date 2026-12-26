import type { PartShape } from '@/modules/home/data/part-shapes';

type PartPiecesProps = {
  shape: PartShape;
  squeeze?: number;
};

export function PartPieces({ shape, squeeze = 0 }: PartPiecesProps) {
  const pieces = [
    ...(shape.body ?? []).map((piece) => ({ piece, offset: 0, labelX: 0 })),
    ...(shape.left ? [{ piece: shape.left, offset: squeeze, labelX: 79 }] : []),
    ...(shape.right
      ? [{ piece: shape.right, offset: -squeeze, labelX: 321 }]
      : []),
  ];

  return pieces.map(({ piece, offset, labelX }) => (
    <g key={piece.solid} transform={`translate(${offset} 0)`}>
      <path d={piece.solid} />
      {piece.cut && (
        <path
          d={piece.cut}
          fill='var(--gap)'
          stroke='none'
          fillRule='evenodd'
        />
      )}
      {piece.label && (
        <text
          x={labelX}
          y={243}
          fill='var(--gap)'
          stroke='none'
          textAnchor='middle'
          style={{ font: '700 26px var(--font-heading)' }}
        >
          {piece.label}
        </text>
      )}
    </g>
  ));
}
