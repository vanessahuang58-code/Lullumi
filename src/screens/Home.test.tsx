import { describe, expect, it } from '@jest/globals';
import { render, screen } from '@testing-library/react';

import { ThemeRoot } from '@/theme/ThemeRoot';

import { Home } from './Home';

function renderHome() {
  render(
    <ThemeRoot>
      <Home />
    </ThemeRoot>,
  );
}

describe('Home', () => {
  it('shows the brand and what Lullumi is for', () => {
    renderHome();
    expect(screen.getByRole('heading', { level: 1, name: 'Lullumi' })).toBeTruthy();
    expect(screen.getByText('Stories where your child is the hero.')).toBeTruthy();
  });

  it('keeps the story maker disabled until it is built', () => {
    renderHome();
    expect(screen.getByRole('button', { name: /New story/ }).getAttribute('aria-disabled')).toBe(
      'true',
    );
  });

  it('offers both kinds of story and a peek at the shelf', () => {
    renderHome();
    expect(screen.getByRole('heading', { level: 3, name: /Bedtime/ })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: /Daytime/ })).toBeTruthy();
    expect(screen.getAllByRole('img', { name: /^Cover of / })).toHaveLength(4);
  });
});
