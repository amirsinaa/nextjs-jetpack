export const partIds = [
  'next',
  'intl',
  'react',
  'query',
  'motion',
  'storybook',
  'jest',
  'typescript',
  'chakra',
  'tailwind',
  'cypress',
  'biome',
] as const;

export type PartId = (typeof partIds)[number];

type Gate = { side: 'top' | 'left' | 'right'; at: number; to?: number };

type Piece = { solid: string; cut?: string; label?: string };

export type PartShape = {
  center: [x: number, y: number];
  span?: [columns: number, rows: number];
  scale: number;
  gates: Gate[];
  rotate?: number;
  body?: Piece[];
  left?: Piece;
  right?: Piece;
  squeeze?: number;
};

export const partShapes: Record<PartId, PartShape> = {
  next: {
    center: [200, 215],
    span: [2, 2],
    scale: 1.02,
    gates: [
      { side: 'top', at: 200 },
      { side: 'left', at: 215 },
      { side: 'right', at: 215 },
    ],
    body: [
      {
        solid: 'M160 104H240L252 116V314L240 326H160L148 314V116Z',
        cut: 'M168 120H232V126H168Z M189 154H211L226 169V191L211 206H189L174 191V169Z M190 270H210L217 277V299L210 306H190L183 299V277Z M160 226H240V232H160Z M160 240H240V246H160Z',
      },
    ],
  },
  intl: {
    center: [200, 240],
    span: [1, 2],
    scale: 0.86,
    gates: [
      { side: 'top', at: 164 },
      { side: 'top', at: 236 },
    ],
    squeeze: 85,
    left: {
      solid: 'M52 130H106V336L97 350H61L52 336Z',
      cut: 'M52 152H106V158H52Z M52 312H106V318H52Z',
      label: 'EN',
    },
    right: {
      solid: 'M348 130H294V336L303 350H339L348 336Z',
      cut: 'M294 152H348V158H294Z M294 312H348V318H294Z',
      label: 'فا',
    },
  },
  react: {
    center: [200, 180],
    scale: 1.05,
    gates: [
      { side: 'left', at: 180 },
      { side: 'right', at: 180 },
    ],
    body: [
      {
        solid: 'M184 142H216L238 164V196L216 218H184L162 196V164Z',
        cut: 'M190 156H210L224 170V190L210 204H190L176 190V170Z M194 168H206L212 174V186L206 192H194L188 186V174Z',
      },
    ],
  },
  query: {
    center: [200, 230],
    scale: 0.6,
    gates: [
      { side: 'top', at: 160 },
      { side: 'top', at: 240 },
    ],
    squeeze: 33,
    left: {
      solid:
        'M106 158H134V204H148V218H120V172H106Z M106 288H120V242H148V256H134V302H106Z',
    },
    right: {
      solid:
        'M294 158H266V204H252V218H280V172H294Z M294 288H280V242H252V256H266V302H294Z',
    },
  },
  motion: {
    center: [200, 384],
    scale: 0.76,
    gates: [
      { side: 'left', at: 378 },
      { side: 'right', at: 378 },
    ],
    squeeze: 84,
    left: {
      solid: 'M67 356H91L95 372L113 412H45L63 372Z',
      cut: 'M57 392H101V398H57Z',
    },
    right: {
      solid: 'M333 356H309L305 372L287 412H355L337 372Z',
      cut: 'M299 392H343V398H299Z',
    },
  },
  storybook: {
    center: [200, 407],
    span: [2, 1],
    scale: 0.88,
    gates: [
      { side: 'top', at: 200 },
      { side: 'left', at: 442 },
      { side: 'right', at: 442 },
    ],
    body: [
      {
        solid: 'M191 358H209V428H300L318 456H82L100 428H191Z',
        cut: 'M160 438H240V446H160Z',
      },
    ],
  },
  jest: {
    center: [200, 288],
    scale: 1.3,
    gates: [
      { side: 'top', at: 200 },
      { side: 'left', at: 288 },
    ],
    body: [
      {
        solid: 'M184 262H216L226 272V304L216 314H184L174 304V272Z',
        cut: 'M184 289L190 283L196 289L210 275L216 281L196 301Z',
      },
    ],
  },
  typescript: {
    center: [200, 58],
    span: [2, 1],
    scale: 1.05,
    gates: [
      { side: 'left', at: 84, to: 140 },
      { side: 'right', at: 84, to: 260 },
    ],
    body: [
      {
        solid:
          'M132 98V54L160 26H240L268 54V98H246V63L231 48H169L154 63V98Z M184 16H216V58H184Z',
        cut: 'M193 26H207V48H193Z',
      },
    ],
  },
  chakra: {
    center: [200, 104],
    scale: 0.95,
    gates: [
      { side: 'left', at: 114 },
      { side: 'right', at: 114 },
    ],
    squeeze: 91,
    left: { solid: 'M56 124L67 94H73V84H85V94H91L102 124Z' },
    right: { solid: 'M344 124L333 94H327V84H315V94H309L298 124Z' },
  },
  tailwind: {
    center: [200, 257],
    scale: 0.72,
    gates: [
      { side: 'left', at: 282 },
      { side: 'right', at: 282 },
    ],
    squeeze: 143,
    left: { solid: 'M46 196L14 268V318H26L46 296Z' },
    right: { solid: 'M354 196L386 268V318H374L354 296Z' },
  },
  cypress: {
    center: [200, 361],
    scale: 0.68,
    gates: [{ side: 'top', at: 200, to: 340 }],
    body: [
      {
        solid: 'M136 334H264V346H276V388H258V352H142V388H124V346H136Z',
        cut: 'M129 358H137V366H129Z M263 358H271V366H263Z',
      },
    ],
  },
  biome: {
    center: [380, 394],
    scale: 0.85,
    gates: [{ side: 'right', at: 394 }],
    rotate: 45,
    body: [
      {
        solid: 'M370 380H390V456H370Z M373 376V348L387 332V376Z',
        cut: 'M370 392H390V396H370Z M370 402H390V406H370Z M370 412H390V416H370Z',
      },
    ],
  },
};
