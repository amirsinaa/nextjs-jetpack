import { Box, type BoxProps, Grid, type GridProps } from '@chakra-ui/react';

export const frameWidth = '8px';

export function Frame(props: GridProps) {
  return <Grid gap={frameWidth} p={frameWidth} bg='pine' {...props} />;
}

export function FrameCell(props: BoxProps) {
  return <Box bg='paper' p={{ base: 5, md: 6 }} minW={0} {...props} />;
}
