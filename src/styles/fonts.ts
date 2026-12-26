import { Kufam, Vazirmatn } from 'next/font/google';

const headingFont = Kufam({
  subsets: ['arabic', 'latin'],
  variable: '--font-kufam',
});

const bodyFont = Vazirmatn({
  subsets: ['arabic', 'latin'],
  variable: '--font-vazirmatn',
});

export const fontVariables = `${headingFont.variable} ${bodyFont.variable}`;
