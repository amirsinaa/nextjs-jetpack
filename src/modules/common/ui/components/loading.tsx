import { Center, Spinner } from '@chakra-ui/react';

export function Loading() {
  return (
    <Center>
      <Spinner
        size='xl'
        color='nextjp.100'
        borderWidth='4px'
        animationDuration='0.65s'
        css={{ '--spinner-track-color': 'colors.gray.200' }}
      />
    </Center>
  );
}
