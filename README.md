<p align="center">
  <img src="https://raw.githubusercontent.com/amirsinaa/nextjs-jetpack/develop/public/static/images/image-placeholder.png" />
</p>

# Nextjs Jetpack

Nextjs jetpack is an advanced full-featured, ready-for-production starter to boilerplate your new project with it.

Built on Next.js 16 (App Router), React 19 and TypeScript 7.

🌐 Multi-lingual (support both RTL and LTR).

🌀 Integrated Framer-motion.

🦹🏻‍♀️ Use Chakra-UI 3 or TailwindCSS 4 based on preferences.

🧪 Integrated Storybook, Cypress, jest, MSW and React-testing-library for e2e and unit testing.

🎠 Integrated React-query and axios with abstracted API layer.

⌨️ Typescript support, including type-checked translation keys.

## Install and configuration

You need Node.js 22.12 or newer and [pnpm](https://pnpm.io/installation).

First you need to clone the project

```bash
git clone git@github.com:amirsinaa/nextjs-jetpack.git
```

Then you need to install dependencies

```bash
cd nextjs-jetpack
pnpm install
```

All environment variables are optional. To set them, copy `.env.sample` to `.env`:

| Variable                        | Purpose                                                    |
| ------------------------------- | ---------------------------------------------------------- |
| `NEXT_PUBLIC_REST_API_URI`      | Base URL of your RESTful API                               |
| `NEXT_PUBLIC_GLOBAL_STALE_TIME` | Default React-query stale time in milliseconds             |
| `NEXT_PUBLIC_BASE_URL`          | Public URL of the site, used to resolve metadata URLs      |
| `NEXT_PUBLIC_PORT`              | Port of the custom express server, `PORT` takes precedence |
| `HOST`                          | Host the custom express server binds to                    |

## Available commands

| Command                     | Description                                                                        |
| --------------------------- | ---------------------------------------------------------------------------------- |
| `pnpm dev`                  | Development server                                                                 |
| `pnpm build`                | Production build                                                                   |
| `pnpm preview`              | Serve the production build on port 4000                                            |
| `pnpm dev:with-express`     | Development server on the custom express server in `./server`                      |
| `pnpm build:with-express`   | Production build including the custom express server                               |
| `pnpm preview:with-express` | Serve the production build with the custom express server                          |
| `pnpm lint`                 | Check formatting and lint rules with Biome                                         |
| `pnpm lint:fix`             | Fix formatting and lint problems                                                   |
| `pnpm typecheck`            | Type-check the app and the Cypress specs                                           |
| `pnpm test`                 | Run the unit tests, `pnpm test:watch` re-runs them on change                       |
| `pnpm e2e`                  | Start the app and open Cypress, after `pnpm build`, `pnpm e2e:ci` runs it headless |
| `pnpm storybook`            | Run Storybook                                                                      |
| `pnpm knip`                 | Find unused files, exports and dependencies                                        |

The `pm2-start:*` and `reload:*` commands need [pm2](https://pm2.keymetrics.io/) installed globally, and run the output of `pnpm build:with-express`.

## Structure

```bash
cypress/
public/
server/
src/
├── app/
│   ├── [locale]/
│   │   ├── [...rest]/
│   │   ├── about/
│   │   ├── tailwind/
│   │   ├── error.tsx
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── page.tsx
│   │   └── template.tsx
│   └── global-error.tsx
├── locales/
├── modules/
│   ├── common/
│   │   ├── animation/
│   │   └── ui/
│   ├── core/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── i18n/
│   │   ├── layouts/
│   │   ├── rtl-provider/
│   │   ├── app-provider.tsx
│   │   ├── project.ts
│   │   └── query-client-builder.ts
│   ├── about/
│   ├── home/
│   └── styling/
├── styles/
├── types/
├── utils/
├── instrumentation-client.ts
└── proxy.ts
stories/
```

- `src/app/` is where routes are located. Keep pages thin and put their content in a module.
- `src/modules/` is where features are located, one directory per feature.
- `src/modules/core/` is for app-wide infrastructure: providers, API layer, i18n and layouts.
- `src/modules/common/` is for UI components and animations shared between features.
- `src/locales/` is for translations.
- `src/styles/` is for global styles, fonts and the colors that Chakra-UI and Tailwind share.
- `src/types/` is for app-wide type declarations.
- `src/utils/` is for utility functions and test utilities.
- `src/proxy.ts` handles locale routing.
- `src/instrumentation-client.ts` starts the progress bar when a navigation begins.
- `server/` is for the custom express server.
- `stories/` is for Storybook stories.
- `cypress/` is for e2e tests.

### Adding a feature

A feature module only contains the directories it needs:

```bash
src/modules/<feature>/
├── __tests__/
├── api/          # React-query options and requests
├── components/
├── data/
├── hooks/
├── types/
└── utils/
```

## Data fetching

Nextjs Jetpack uses [react-query](https://tanstack.com/query/latest) as the data-fetching solution and [axios](https://axios-http.com/docs/intro) as the HTTP client

```tsx
// src/modules/post/api/index.ts
import { queryOptions } from '@tanstack/react-query';

import api from '@/modules/core/api/axios';

export const postQueries = {
  detail: (id: string) =>
    queryOptions({
      queryKey: ['post', id],
      queryFn: async () => (await api.get(`/posts/${id}`)).data,
    }),
};
```

## Path aliases

- `@/*` points to `src/*`
- `~/*` points to `public/*`

For example `import api from '@/modules/core/api/axios'` works from any directory. You can change the aliases in `./tsconfig.json`, and in `./jest.config.js` for the unit tests.

## Layouts

Layouts live in `src/modules/core/layouts`. Each one has its own components and Chakra-UI theme:

```bash
src/modules/core/layouts/
└── main-layout/
    ├── components/
    ├── index.tsx
    └── theme.ts
```

#### theme.ts

This file contains your layout variables, colors etc

```tsx
import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';

const config = defineConfig({
  globalCss: {
    body: { color: 'ink', bg: 'paper' },
  },
  theme: {
    tokens: {
      colors: {
        ink: { value: 'var(--color-ink)' },
        paper: { value: 'var(--color-paper)' },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
```

The values come from the `@theme` block in `src/styles/globals.css`, so a color you change there changes in Tailwind (`bg-paper`) and in Chakra-UI (`bg='paper'`):

```css
@theme static {
  --color-ink: #12241a;
  --color-paper: #f5f8f0;
}
```

Fonts are loaded in `src/styles/fonts.ts`.

#### index.tsx

This is the main file of the layout, where its components and theme are used

```tsx
'use client';

import { Box, ChakraProvider } from '@chakra-ui/react';
import type { ReactNode } from 'react';

import { system } from './theme';

export function SampleLayout({ children }: { children: ReactNode }) {
  return (
    <ChakraProvider value={system}>
      <Box as='main'>{children}</Box>
    </ChakraProvider>
  );
}
```

## RTL

The text direction comes from `localeDirections` in `src/modules/core/i18n/routing.ts`. Use logical properties so that styles follow it:

- Chakra-UI: `ms`, `me`, `ps`, `pe` and `textAlign='start'` instead of `ml`, `mr`, `pl`, `pr` and `textAlign='left'`
- Tailwind: `ms-4`, `me-4`, `ps-4`, `pe-4` and `text-start` instead of `ml-4`, `mr-4`, `pl-4`, `pr-4` and `text-left`

## Framer motion

You can use [Framer-motion](https://motion.dev/docs/react) in your components. Write your animation object in `src/modules/common/animation/framer-motion/components/transitions.ts` and pass it to your component.

Integrated Chakra-UI + Framer-motion components are available in `src/modules/common/animation/framer-motion/components/chakra-factory.tsx`:

- `MotionBox` -> Chakra-ui `<Box>` component
- `MotionFlex` -> Chakra-ui `<Flex>` component
- `MotionImage` -> Chakra-ui `<Image>` component

## Translations

Translations use [next-intl](https://next-intl.dev). English and persian samples are available in `src/locales/en` and `src/locales/fa`. Persian is the default locale and has no URL prefix, English is served from `/en`.

To add a namespace, create its json file in every locale:

```json
// src/locales/en/dashboard.json
{
  "accessDenied": "Access denied, for viewing this page you need to be logged in.",
  "login": "Login"
}
```

and export it from the `index.ts` of that locale:

```ts
import dashboard from './dashboard.json';

export default { about, common, dashboard, error, home };
```

Then use it in your component:

```tsx
import { useTranslations } from 'next-intl';

export function Dashboard() {
  const t = useTranslations('dashboard');

  return <p>{t('accessDenied')}</p>;
}
```

Use `Link`, `useRouter` and `usePathname` from `@/modules/core/i18n/navigation` instead of the Next.js ones to stay in the active locale.

To add a locale, add it to `src/modules/core/i18n/routing.ts` and `src/modules/core/i18n/messages.ts`. A unit test makes sure that every locale has the same keys.

## Todo

1. Add Next-auth to handle authentication
   - add a protected route
2. Add a sample blog module using `jsonplaceholder.typicode.com`
   - demonstrate different nextjs data fetching methods `SSR`,`CSR`,`ISR`
