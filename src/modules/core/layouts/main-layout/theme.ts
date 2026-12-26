import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';

const config = defineConfig({
  globalCss: {
    html: {
      fontFeatureSettings: 'normal',
    },
    body: {
      color: '#333',
      bg: '#fff',
      fontSize: '1.2em',
    },
    a: {
      color: 'green.600',
      transition: 'color 0.25s',
      transitionTimingFunction: 'ease-out',
      fontWeight: '500',
      _hover: {
        color: 'green.600',
      },
    },
  },
  theme: {
    tokens: {
      colors: {
        maroon: {
          100: { value: '#800000' },
          200: { value: '#800000' },
          800: { value: '#ffffff' },
        },
        nextjp: {
          100: { value: '#A4BE7B' },
          200: { value: '#285430' },
        },
        reactquery: {
          100: { value: '#FF4154' },
          200: { value: '#ffffff' },
        },
        typescript: {
          100: { value: '#3178C6' },
          200: { value: '#444D81' },
        },
        framermotion: {
          100: { value: '#9A1BE3' },
          200: { value: '#C013C5' },
        },
        js: {
          100: { value: '#E9D24E' },
        },
        react: {
          100: { value: '#5ED3F3' },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
