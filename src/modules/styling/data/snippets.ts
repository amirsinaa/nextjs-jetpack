export const chakraSnippet = `<Box bg='sage' p={6}>
  <Heading as='h3' size='2xl'>
    {title}
  </Heading>
  <Text mt={1}>{text}</Text>
  <Button mt={5} bg='ink' color='paper'>
    {action}
  </Button>
</Box>`;

export const tailwindSnippet = `<div className='bg-sage p-6'>
  <h3 className='font-heading text-2xl font-bold'>
    {title}
  </h3>
  <p className='mt-1'>{text}</p>
  <button className='mt-5 bg-ink text-paper …'>
    {action}
  </button>
</div>`;
