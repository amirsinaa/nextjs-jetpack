import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { HomePage } from '@/modules/home/components/home-page';
import { renderWithProviders } from '@/utils/test-utilities/render-with-providers';

describe('HomePage', () => {
  it('renders the heading in the active locale', async () => {
    await renderWithProviders(<HomePage />, 'fa');

    expect(
      screen.getByRole('heading', { name: /ترجمه تستی/ }),
    ).toBeInTheDocument();
  });

  it('opens the tech stack drawer with working links', async () => {
    await renderWithProviders(<HomePage />);

    await userEvent.click(screen.getByRole('button', { name: 'More info' }));

    expect(
      await screen.findByRole('link', { name: 'TypeScript' }),
    ).toHaveAttribute('href', 'https://www.typescriptlang.org/');
  });
});
