import { Box, Button, Heading, Text } from '@chakra-ui/react';

import type { SampleCardProps } from '@/modules/styling/types/sample-card-props';

export function ChakraCard({ title, text, action }: SampleCardProps) {
  return (
    <Box bg='sage' p={6}>
      <Heading as='h3' size='2xl' lineHeight='1.3334'>
        {title}
      </Heading>
      <Text mt={1}>{text}</Text>
      <Button
        mt={5}
        h={11}
        px={5}
        border='none'
        bg='ink'
        color='paper'
        fontSize='md'
        fontWeight={700}
        _hover={{ bg: 'pine' }}
      >
        {action}
      </Button>
    </Box>
  );
}
