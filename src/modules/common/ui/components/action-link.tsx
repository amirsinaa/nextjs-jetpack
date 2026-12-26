'use client';

import { chakra } from '@chakra-ui/react';

export const ActionLink = chakra('a', {
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    minH: '3rem',
    px: 5,
    pt: '2px',
    fontWeight: 700,
    border: '3px solid',
    borderColor: 'ink',
    transition: 'background 0.15s, color 0.15s',
  },
  variants: {
    kind: {
      solid: { bg: 'ink', color: 'paper', _hover: { bg: 'pine' } },
      outline: { color: 'ink', _hover: { bg: 'ink', color: 'paper' } },
    },
  },
  defaultVariants: { kind: 'solid' },
});
