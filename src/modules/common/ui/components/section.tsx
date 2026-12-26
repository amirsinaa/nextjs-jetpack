import { Box, type BoxProps } from '@chakra-ui/react';

export function Section({ children, ...props }: BoxProps) {
  return (
    <Box
      as='section'
      bg='paper'
      px={{ base: 4, md: 8 }}
      py={{ base: 12, md: 20 }}
      {...props}
    >
      <Box maxW='76rem' mx='auto'>
        {children}
      </Box>
    </Box>
  );
}
