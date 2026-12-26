import { Link } from '@chakra-ui/react';

import { Link as NextLink, usePathname } from '@/modules/core/i18n/navigation';

type NavbarLinkProps = {
  name: string;
  path: string;
  onClose: () => void;
};

export function NavbarLink({ name, path, onClose }: NavbarLinkProps) {
  const isCurrent = usePathname() === path;

  return (
    <Link
      asChild
      alignItems='center'
      h={{ base: 12, md: '100%' }}
      px={{ base: 0, md: 4 }}
      color='ink'
      fontWeight={700}
      borderTopWidth='6px'
      borderBottomWidth='4px'
      borderColor='transparent'
      borderBottomColor={isCurrent ? 'ink' : 'transparent'}
      _hover={{ textDecoration: 'none', borderBottomColor: 'pine' }}
    >
      <NextLink
        href={path}
        aria-current={isCurrent ? 'page' : undefined}
        onClick={onClose}
      >
        {name}
      </NextLink>
    </Link>
  );
}
