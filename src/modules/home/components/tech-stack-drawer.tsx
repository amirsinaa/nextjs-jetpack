import {
  Button,
  CloseButton,
  Drawer,
  Portal,
  StackSeparator,
  VStack,
} from '@chakra-ui/react';
import { useTranslations } from 'next-intl';

import { TechLinkRow } from '@/modules/home/components/tech-link-row';
import {
  featureLinks,
  frameworkLinks,
  languageSupportLink,
} from '@/modules/home/data/tech-links';

export function TechStackDrawer() {
  const t = useTranslations('home');

  return (
    <Drawer.Root placement='bottom'>
      <Drawer.Trigger asChild>
        <Button
          rounded='8px'
          bg='nextjp.100'
          color='white'
          fontSize='md'
          fontWeight='semibold'
          _hover={{ bg: 'nextjp.200', color: 'white' }}
        >
          {t('home-more')}
        </Button>
      </Drawer.Trigger>
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content bg='nextjp.200' color='white'>
            <Drawer.Header>
              <Drawer.Title>{t('home-more')}</Drawer.Title>
            </Drawer.Header>
            <Drawer.Body pb={10}>
              <VStack
                separator={<StackSeparator borderColor='white' />}
                gap={3}
                w='100%'
              >
                <TechLinkRow links={frameworkLinks} />
                <TechLinkRow
                  links={[
                    { ...languageSupportLink, name: t('multi-lang-and-rtl') },
                    ...featureLinks,
                  ]}
                />
              </VStack>
            </Drawer.Body>
            <Drawer.CloseTrigger asChild>
              <CloseButton
                size='sm'
                color='white'
                aria-label={t('close')}
                _hover={{ bg: 'nextjp.100' }}
              />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
}
