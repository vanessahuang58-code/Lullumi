import { describe, expect, it } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { stories } from '@/stories/catalog';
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
    expect(screen.getByText(/where your child is the hero/)).toBeTruthy();
  });

  it('keeps the story maker disabled until it is built', () => {
    renderHome();
    expect(screen.getByRole('button', { name: /New story/ }).getAttribute('aria-disabled')).toBe(
      'true',
    );
  });

  it('offers two vibes and shows stories only once one is picked', () => {
    renderHome();
    expect(screen.getByRole('heading', { level: 3, name: 'Time for bed' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'Time for adventure' })).toBeTruthy();
    expect(screen.queryAllByRole('img', { name: /^Cover of / })).toHaveLength(0);

    fireEvent.click(screen.getByRole('radio', { name: /Time for bed/ }));
    const covers = screen.getAllByRole('img', { name: /^Cover of / });
    expect(covers).toHaveLength(stories.filter((s) => s.mood === 'bedtime').length);
    expect(screen.getByRole('radio', { name: /Time for bed/ }).getAttribute('aria-checked')).toBe(
      'true',
    );

    fireEvent.click(screen.getByRole('radio', { name: /Time for adventure/ }));
    expect(screen.getAllByRole('img', { name: /^Cover of / })).toHaveLength(
      stories.filter((s) => s.mood === 'daytime').length,
    );
  });
});
