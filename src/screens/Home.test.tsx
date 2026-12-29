import { DataProvider } from '@data-client/react';
import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { stories } from '@/stories/catalog';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { Home } from './Home';

// Enough bedtime books to pass the home page's cap of 8.
jest.mock('@/stories/catalog', () => {
  const actual = jest.requireActual<typeof import('@/stories/catalog')>('@/stories/catalog');
  const bedtime = actual.stories.find((s) => s.mood === 'bedtime')!;
  const extra = Array.from({ length: 10 }, (_, i) => ({
    ...bedtime,
    id: `extra-${i}`,
    title: `Extra bedtime ${i}`,
  }));
  return { ...actual, stories: [...actual.stories, ...extra] };
});

function renderHome() {
  render(
    <DataProvider>
      <ThemeRoot>
        <Home />
      </ThemeRoot>
    </DataProvider>,
  );
}

describe('Home', () => {
  it('shows the brand and what Lullumi is for', () => {
    renderHome();
    expect(screen.getByRole('heading', { level: 1, name: 'Lullumi' })).toBeTruthy();
    expect(screen.getByText(/where your child is the hero/)).toBeTruthy();
  });

  it('opens the story mixer from the New story button', () => {
    renderHome();
    const button = screen.getByRole('link', { name: /New story/ });
    expect(button.getAttribute('aria-disabled')).not.toBe('true');
    expect(button.getAttribute('href')).toMatch(/\/make$/);
  });

  it('offers two vibes and shows stories only once one is picked', () => {
    renderHome();
    expect(screen.getByRole('heading', { level: 3, name: 'Time for bed' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'Time for adventure' })).toBeTruthy();
    expect(screen.queryAllByRole('img', { name: /^Cover of / })).toHaveLength(0);

    fireEvent.click(screen.getByRole('radio', { name: /Time for bed/ }));
    expect(stories.filter((s) => s.mood === 'bedtime').length).toBeGreaterThan(8);
    expect(screen.getAllByRole('img', { name: /^Cover of / })).toHaveLength(8);
    for (const book of screen.getAllByRole('link', { name: /^Open / })) {
      expect(book.getAttribute('href')).toMatch(/^\/read\?book=.+&mood=bedtime$/);
    }
    expect(screen.getByRole('radio', { name: /Time for bed/ }).getAttribute('aria-checked')).toBe(
      'true',
    );

    // Tapping the picked time again keeps it picked.
    fireEvent.click(screen.getByRole('radio', { name: /Time for bed/ }));
    expect(screen.getByRole('radio', { name: /Time for bed/ }).getAttribute('aria-checked')).toBe(
      'true',
    );

    fireEvent.click(screen.getByRole('radio', { name: /Time for adventure/ }));
    expect(stories.filter((s) => s.mood === 'daytime').length).toBeGreaterThan(8);
    expect(screen.getAllByRole('img', { name: /^Cover of / })).toHaveLength(8);
  });
});
