import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';

const square = Object.fromEntries(
  ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'].map((size) => [
    size,
    { value: '0' },
  ]),
);

const flat = Object.fromEntries(
  ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'inner', 'inset'].map((size) => [
    size,
    { value: 'none' },
  ]),
);

const config = defineConfig({
  globalCss: {
    html: {
      fontFeatureSettings: 'normal',
      scrollBehavior: { _motionSafe: 'smooth' },
    },
    body: {
      color: 'ink',
      bg: 'paper',
      fontFamily: 'body',
      lineHeight: '1.7',
    },
    '::selection': {
      bg: 'ink',
      color: 'sage',
    },
    '*:focus-visible': {
      outline: '3px solid var(--focus, var(--color-ink))',
      outlineOffset: '2px',
    },
  },
  theme: {
    tokens: {
      colors: {
        sage: { value: 'var(--color-sage)' },
        pine: { value: 'var(--color-pine)' },
        ink: { value: 'var(--color-ink)' },
        paper: { value: 'var(--color-paper)' },
        signal: { value: 'var(--color-signal)' },
      },
      fonts: {
        heading: { value: 'var(--font-heading)' },
        body: { value: 'var(--font-body)' },
      },
      radii: square,
    },
    recipes: {
      heading: { base: { fontWeight: 'bold' } },
    },
    semanticTokens: {
      shadows: flat,
    },
  },
});

export const system = createSystem(defaultConfig, config);
