'use client';

import { Box, ChakraProvider } from '@chakra-ui/react';
import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';

import { Footer } from '@/modules/core/layouts/main-layout/components/footer';
import { NavbarMenu } from '@/modules/core/layouts/main-layout/components/header/navbar-menu';
import { system } from '@/modules/core/layouts/main-layout/theme';

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <ChakraProvider value={system}>
      <MotionConfig reducedMotion='user'>
        <NavbarMenu />
        <Box as='main' minH='70vh' bg='sage'>
          {children}
        </Box>
        <Footer />
      </MotionConfig>
    </ChakraProvider>
  );
}
