import { describe, expect, it } from '@jest/globals';
import { render, screen } from '@testing-library/react';

import { ThemeRoot } from '@/theme/ThemeRoot';

import { Home } from './Home';

describe('Home', () => {
  it('shows the brand and what Lullumi is for', () => {
    render(
      <ThemeRoot>
        <Home />
      </ThemeRoot>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Lullumi' })).toBeTruthy();
    expect(screen.getByText(/storybook adventures where your child is the hero/)).toBeTruthy();
    expect(screen.getByRole('img', { name: 'Lullumi logo' })).toBeTruthy();
  });
});
