import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { shelfList, shelfNames, shelfOf, stories } from '@/stories/catalog';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { Library } from './Library';

const mockParams: { mood?: string } = {};
const mockSetParams = jest.fn();

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useLocalSearchParams: () => mockParams,
  useRouter: () => ({ setParams: mockSetParams }),
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
}));

function renderLibrary(mood?: string) {
  mockParams.mood = mood;
  render(
    <ThemeRoot>
      <Library />
    </ThemeRoot>,
  );
}

describe('Library', () => {
  it('shows every story on the shelf', () => {
    renderLibrary();
    expect(screen.getAllByRole('img', { name: /^Cover of / })).toHaveLength(stories.length);
    expect(screen.getByRole('radio', { name: /All/ }).getAttribute('aria-checked')).toBe('true');
  });

  it('puts each story on its own shelf row, the first stories on Lullumi Favorites', () => {
    renderLibrary();
    const shown = shelfList.filter((name) => stories.some((story) => shelfOf(story) === name));
    expect(shown).toContain('favorites');
    expect(shown).toContain('cultures');
    for (const name of shown) {
      const row = stories.filter((story) => shelfOf(story) === name);
      expect(screen.getByRole('heading', { level: 2, name: shelfNames[name] })).toBeTruthy();
      expect(screen.getByLabelText(`${shelfNames[name]}, ${row.length} stories`)).toBeTruthy();
    }
    expect(stories.filter((story) => !story.genre).every((s) => shelfOf(s) === 'favorites')).toBe(
      true,
    );
  });

  it.each(stories.map((story) => [story.id, story.blurb] as const))(
    'starts the shelf blurb of %s with a capital letter',
    (_id, blurb) => {
      expect(blurb).toMatch(/^[^a-z]/);
    },
  );

  it('shows only bedtime stories when asked', () => {
    renderLibrary('bedtime');
    const bedtime = stories.filter((s) => s.mood === 'bedtime');
    expect(screen.getAllByRole('img', { name: /^Cover of / })).toHaveLength(bedtime.length);
    expect(screen.getByRole('radio', { name: /Bedtime/ }).getAttribute('aria-checked')).toBe(
      'true',
    );
  });

  it.each(['spooky', 'toString', '__proto__'])(
    'shows everything for an unknown kind (%s)',
    (mood) => {
      renderLibrary(mood);
      expect(screen.getAllByRole('img', { name: /^Cover of / })).toHaveLength(stories.length);
    },
  );

  it('puts the chosen kind in the address', () => {
    renderLibrary();
    fireEvent.click(screen.getByRole('radio', { name: /Daytime/ }));
    expect(mockSetParams).toHaveBeenLastCalledWith({ mood: 'daytime' });
    fireEvent.click(screen.getByRole('radio', { name: /All/ }));
    expect(mockSetParams).toHaveBeenLastCalledWith({ mood: undefined });
  });
});
