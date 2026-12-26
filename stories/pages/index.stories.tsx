import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { HomePage } from '@/modules/home/components/home-page';

const meta = {
  title: 'Pages/Home',
  component: HomePage,
} satisfies Meta<typeof HomePage>;

export default meta;

export const Home: StoryObj<typeof meta> = {};
