import type { Variants } from 'framer-motion';

export const pageRoutingTransition: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};
