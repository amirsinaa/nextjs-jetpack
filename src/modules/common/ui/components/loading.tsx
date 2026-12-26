import { Center, Spinner } from '@chakra-ui/react';

export function Loading() {
  return (
    <Center>
      <Spinner
        size='xl'
        color='pine'
        borderWidth='4px'
        animationDuration='0.65s'
        css={{ '--spinner-track-color': 'colors.sage' }}
      />
    </Center>
  );
}
