import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { stories } from '@/stories/catalog';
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

  it('puts each story on its genre shelf, and the first stories on Lullumi Favorites', () => {
    renderLibrary();
    expect(screen.getByRole('heading', { level: 2, name: 'Lullumi Favorites' })).toBeTruthy();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Celebrations Around the World' }),
    ).toBeTruthy();
    const celebrations = stories.filter((s) => s.genre === 'cultures');
    expect(celebrations.length).toBeGreaterThan(0);
    expect(
      screen.getByLabelText(`Celebrations Around the World, ${celebrations.length} stories`),
    ).toBeTruthy();
  });

  it('starts every shelf blurb with a capital letter', () => {
    for (const story of stories) expect(story.blurb?.[0]).toBe(story.blurb?.[0]?.toUpperCase());
  });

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
