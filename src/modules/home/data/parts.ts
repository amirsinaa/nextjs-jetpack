import type { PartId } from '@/modules/home/data/part-shapes';
import { dependencies, devDependencies } from '../../../../package.json';

export type Part = {
  name: string;
  version: string;
  path: string;
  docs: string;
};

const versionOf = (name: string) => {
  const versions: Record<string, string> = {
    ...dependencies,
    ...devDependencies,
  };

  return versions[name].replace(/^\D+/, '');
};

export const parts: Record<PartId, Part> = {
  next: {
    name: 'Next.js',
    version: versionOf('next'),
    path: 'src/app',
    docs: 'https://nextjs.org/docs',
  },
  intl: {
    name: 'next-intl',
    version: versionOf('next-intl'),
    path: 'src/modules/core/i18n',
    docs: 'https://next-intl.dev',
  },
  react: {
    name: 'React',
    version: versionOf('react'),
    path: 'src/modules',
    docs: 'https://react.dev',
  },
  query: {
    name: 'TanStack Query',
    version: versionOf('@tanstack/react-query'),
    path: 'src/modules/core/query-client-builder.ts',
    docs: 'https://tanstack.com/query/latest',
  },
  motion: {
    name: 'Framer Motion',
    version: versionOf('framer-motion'),
    path: 'src/modules/common/animation',
    docs: 'https://motion.dev/docs/react',
  },
  storybook: {
    name: 'Storybook',
    version: versionOf('storybook'),
    path: 'stories',
    docs: 'https://storybook.js.org/docs',
  },
  jest: {
    name: 'Jest',
    version: versionOf('jest'),
    path: 'src/utils/test-utilities',
    docs: 'https://jestjs.io/docs/getting-started',
  },
  typescript: {
    name: 'TypeScript',
    version: versionOf('typescript'),
    path: 'src/types/next-intl.d.ts',
    docs: 'https://www.typescriptlang.org/docs/',
  },
  chakra: {
    name: 'Chakra UI',
    version: versionOf('@chakra-ui/react'),
    path: 'src/modules/core/layouts/main-layout/theme.ts',
    docs: 'https://chakra-ui.com/docs',
  },
  tailwind: {
    name: 'Tailwind CSS',
    version: versionOf('tailwindcss'),
    path: 'src/styles/globals.css',
    docs: 'https://tailwindcss.com/docs',
  },
  cypress: {
    name: 'Cypress',
    version: versionOf('cypress'),
    path: 'cypress/e2e',
    docs: 'https://docs.cypress.io',
  },
  biome: {
    name: 'Biome',
    version: versionOf('@biomejs/biome'),
    path: 'biome.json',
    docs: 'https://biomejs.dev',
  },
};
