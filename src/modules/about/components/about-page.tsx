import { Heading, Link, Text } from '@chakra-ui/react';
import { useTranslations } from 'next-intl';

import { Frame, FrameCell } from '@/modules/common/ui/components/frame';
import { PageIntro } from '@/modules/common/ui/components/page-intro';
import { Section } from '@/modules/common/ui/components/section';
import { sourceUrl } from '@/modules/core/project';

const folders = [
  { path: 'src/app', key: 'app' },
  { path: 'src/modules', key: 'modules' },
  { path: 'src/modules/core', key: 'core' },
  { path: 'src/modules/common', key: 'common' },
  { path: 'src/locales', key: 'locales' },
  { path: 'src/styles', key: 'styles' },
  { path: 'server', key: 'server' },
  { path: 'cypress', key: 'tests' },
] as const;

export function AboutPage() {
  const t = useTranslations('about');

  return (
    <>
      <PageIntro title={t('title')} intro={t('intro')} />
      <Section>
        <Heading as='h2' size={{ base: '3xl', md: '4xl' }} mb={8}>
          {t('map-title')}
        </Heading>
        <Frame
          templateColumns={{
            base: '1fr',
            sm: 'repeat(2, minmax(0, 1fr))',
            lg: 'repeat(4, minmax(0, 1fr))',
          }}
        >
          {folders.map(({ path, key }) => (
            <FrameCell key={path}>
              <Link
                href={sourceUrl(path)}
                color='ink'
                fontFamily='mono'
                fontWeight={700}
                textDecoration='underline'
                textUnderlineOffset='4px'
              >
                <bdi>{path}</bdi>
              </Link>
              <Text mt={3}>{t(key)}</Text>
            </FrameCell>
          ))}
        </Frame>
        <Heading
          as='h2'
          size={{ base: '3xl', md: '4xl' }}
          mt={{ base: 12, md: 20 }}
          mb={3}
        >
          {t('missing-title')}
        </Heading>
        <Text maxW='40rem' fontSize='lg'>
          {t('missing')}
        </Text>
      </Section>
    </>
  );
}
