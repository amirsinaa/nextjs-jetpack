'use client';

import type { ReactNode } from 'react';

import { MotionBox } from '@/modules/common/animation/framer-motion/components/chakra-factory';
import { pageRoutingTransition } from '@/modules/common/animation/framer-motion/components/transitions';

export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <MotionBox
      initial='hidden'
      animate='visible'
      variants={pageRoutingTransition}
    >
      {children}
    </MotionBox>
  );
}
