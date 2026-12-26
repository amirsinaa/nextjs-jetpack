import { Flex, Text } from '@chakra-ui/react';

export function Footer() {
  return (
    <Flex
      as='footer'
      p={4}
      justifyContent={['center', 'flex-start']}
      w={['100%', '85%', '80%']}
      maxW='1200px'
      mx='auto'
    >
      <Text textAlign='center' fontSize='sm' color='gray.500'>
        © {new Date().getFullYear()} MIT - Amirsina Shadkami
      </Text>
    </Flex>
  );
}
