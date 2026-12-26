import { existsSync } from 'node:fs';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { HomePage } from '@/modules/home/components/home-page';
import { parts } from '@/modules/home/data/parts';
import { renderWithProviders } from '@/utils/test-utilities/render-with-providers';

describe('HomePage', () => {
  it('renders the heading in the active locale', async () => {
    await renderWithProviders(<HomePage />, 'fa');

    expect(
      screen.getByRole('heading', { level: 1, name: /کیت شروع/ }),
    ).toBeInTheDocument();
  });

  it('shows the details of the selected part', async () => {
    await renderWithProviders(<HomePage />);

    const frame = within(
      screen.getByRole('region', { name: 'What is in the box' }),
    );
    const typescript = frame.getByRole('button', { name: /TypeScript/ });

    expect(typescript).toHaveAttribute('aria-pressed', 'false');

    await userEvent.click(typescript);

    expect(typescript).toHaveAttribute('aria-pressed', 'true');
    expect(
      frame.getByRole('heading', { name: 'TypeScript' }),
    ).toBeInTheDocument();
    expect(
      frame.getByRole('link', { name: 'TypeScript docs' }),
    ).toHaveAttribute('href', 'https://www.typescriptlang.org/docs/');
  });

  it('formats the comparison card for each language', async () => {
    await renderWithProviders(<HomePage />);

    expect(screen.getByText('March 21, 2027')).toBeInTheDocument();
    expect(screen.getByText('۱ فروردین ۱۴۰۶')).toBeInTheDocument();
  });

  it.each(Object.values(parts))(
    'links $name to a path that exists',
    ({ path }) => {
      expect(existsSync(path)).toBe(true);
    },
  );
});
