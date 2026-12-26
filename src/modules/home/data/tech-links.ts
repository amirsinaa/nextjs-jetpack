import type { IconType } from 'react-icons';
import {
  SiChakraui,
  SiFramer,
  SiGoogletranslate,
  SiJavascript,
  SiNextdotjs,
  SiReact,
  SiTypescript,
} from 'react-icons/si';

export type TechLink = {
  name: string;
  href: string;
  icon: IconType;
  color: string;
  bg: string;
  hover: { bg: string; color: string };
};

export const languageSupportLink: Omit<TechLink, 'name'> = {
  href: '/',
  icon: SiGoogletranslate,
  color: 'black',
  bg: 'white',
  hover: { bg: 'black', color: 'white' },
};

export const frameworkLinks: TechLink[] = [
  {
    name: 'TypeScript',
    href: 'https://www.typescriptlang.org/',
    icon: SiTypescript,
    color: 'white',
    bg: 'typescript.100',
    hover: { bg: 'white', color: 'typescript.200' },
  },
  {
    name: 'Next Js',
    href: 'https://nextjs.org/',
    icon: SiNextdotjs,
    color: 'white',
    bg: 'black',
    hover: { bg: 'white', color: 'black' },
  },
  {
    name: 'React Query',
    href: 'https://tanstack.com/query/latest',
    icon: SiReact,
    color: 'white',
    bg: 'reactquery.100',
    hover: { bg: 'reactquery.100', color: 'reactquery.200' },
  },
  {
    name: 'Chakra UI',
    href: 'https://chakra-ui.com/',
    icon: SiChakraui,
    color: 'white',
    bg: 'nextjp.100',
    hover: { bg: 'white', color: 'nextjp.100' },
  },
];

export const featureLinks: TechLink[] = [
  {
    name: 'Framer Motion',
    href: 'https://motion.dev/',
    icon: SiFramer,
    color: 'white',
    bg: 'framermotion.100',
    hover: { bg: 'framermotion.200', color: 'white' },
  },
  {
    name: 'Cypress/storybook/rtl',
    href: '/',
    icon: SiJavascript,
    color: 'white',
    bg: 'js.100',
    hover: { bg: 'js.100', color: 'black' },
  },
  {
    name: 'React',
    href: 'https://react.dev/',
    icon: SiReact,
    color: 'white',
    bg: 'react.100',
    hover: { bg: 'react.100', color: 'black' },
  },
];
