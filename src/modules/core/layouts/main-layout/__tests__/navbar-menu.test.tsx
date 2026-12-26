import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { usePathname } from 'next/navigation';

import type { AppLocale } from '@/modules/core/i18n/routing';
import { NavbarMenu } from '@/modules/core/layouts/main-layout/components/header/navbar-menu';
import { renderWithProviders } from '@/utils/test-utilities/render-with-providers';

jest.mock('next/navigation', () => ({
  ...jest.requireActual('next/navigation'),
  usePathname: jest.fn(),
  useParams: () => ({}),
  useRouter: () => ({}),
}));

async function openMenu(pathname: string, locale: AppLocale) {
  jest.mocked(usePathname).mockReturnValue(pathname);
  await renderWithProviders(<NavbarMenu />, locale);
  await userEvent.click(screen.getByRole('button'));
}

describe('NavbarMenu', () => {
  it.each([
    { locale: 'fa', pathname: '/about', label: 'English', href: '/en/about' },
    { locale: 'fa', pathname: '/', label: 'English', href: '/en' },
    { locale: 'en', pathname: '/en/about', label: 'فارسی', href: '/fa/about' },
  ] as const)(
    'switches $pathname to $href',
    async ({ locale, pathname, label, href }) => {
      await openMenu(pathname, locale);

      expect(screen.getByRole('link', { name: label })).toHaveAttribute(
        'href',
        href,
      );
    },
  );

  it('hides the language switcher on internal news pages', async () => {
    await openMenu('/en/news/1', 'en');

    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: 'فارسی' }),
    ).not.toBeInTheDocument();
  });
});
