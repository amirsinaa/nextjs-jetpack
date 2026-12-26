'use client';

import { Box, ChakraProvider } from '@chakra-ui/react';
import type { ReactNode } from 'react';

import { Footer } from '@/modules/core/layouts/main-layout/components/footer';
import { NavbarMenu } from '@/modules/core/layouts/main-layout/components/header/navbar-menu';
import { system } from '@/modules/core/layouts/main-layout/theme';

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <ChakraProvider value={system}>
      <NavbarMenu />
      <Box
        as='main'
        textAlign='center'
        fontSize='lg'
        w={['100%', '95%', '90%', '85%', '80%', '75%']}
        maxW='1200px'
        mx='auto'
        pt='7rem'
        pb={10}
      >
        {children}
      </Box>
      <Footer />
    </ChakraProvider>
  );
}
