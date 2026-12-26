import { Link } from '@chakra-ui/react';

import { Link as NextLink } from '@/modules/core/i18n/navigation';
import type { NavbarLinkProps } from '@/modules/core/layouts/main-layout/components/header/interface/navbar-link-props';

export function NavbarLink({ name, path, onClose }: NavbarLinkProps) {
  return (
    <Link
      asChild
      px={3}
      py={1.5}
      rounded='md'
      _hover={{
        textDecoration: 'none',
        bg: 'gray.200',
        color: 'nextjp.200',
      }}
    >
      <NextLink href={path} onClick={onClose}>
        {name}
      </NextLink>
    </Link>
  );
}
