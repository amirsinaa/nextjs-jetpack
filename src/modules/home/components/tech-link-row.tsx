import { Button, SimpleGrid } from '@chakra-ui/react';

import { Link } from '@/modules/core/i18n/navigation';
import type { TechLink } from '@/modules/home/data/tech-links';

export function TechLinkRow({ links }: { links: TechLink[] }) {
  return (
    <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap={2} w='100%'>
      {links.map(({ name, href, icon: Icon, color, bg, hover }) => (
        <Button
          key={name}
          asChild
          size='sm'
          rounded='md'
          color={color}
          bg={bg}
          _hover={hover}
        >
          <Link href={href}>
            {name}
            <Icon />
          </Link>
        </Button>
      ))}
    </SimpleGrid>
  );
}
