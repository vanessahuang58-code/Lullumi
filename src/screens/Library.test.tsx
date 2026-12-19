import { describe, expect, it, jest } from '@jest/globals';
import { DataProvider } from '@data-client/react';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';

import { save } from '@/storage/device';
import { shelfList, shelfNames, shelfOf, stories } from '@/stories/catalog';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { Library, storyCount } from './Library';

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

  it('shows a row with its story count for every shelf that has stories', () => {
    renderLibrary();
    const shown = shelfList.filter((name) => stories.some((story) => shelfOf(story) === name));
    expect(shown).toContain('favorites');
    expect(shown).toContain('cultures');
    for (const name of shown) {
      const row = stories.filter((story) => shelfOf(story) === name);
      expect(screen.getByRole('heading', { level: 2, name: shelfNames[name] })).toBeTruthy();
      expect(screen.getByLabelText(`${shelfNames[name]}, ${storyCount(row.length)}`)).toBeTruthy();
    }
  });

  it.each([
    ['birthday-cake-that-ran-away', 'Lullumi Favorites'],
    ['week-of-a-hundred-pancakes', 'Celebrations Around the World'],
    ['cheddars-grand-plan-to-eat-the-moon', 'Meet the Lullumi Friends'],
  ])('puts %s on the %s row', (id, shelf) => {
    renderLibrary();
    const story = stories.find((s) => s.id === id);
    expect(story).toBeDefined();
    const row = screen.getByLabelText(new RegExp(`^${shelf}, \\d+ stories$`));
    expect(within(row).getByRole('img', { name: `Cover of ${story?.title}` })).toBeTruthy();
  });

  it('counts one story as "1 story"', () => {
    expect(storyCount(1)).toBe('1 story');
    expect(storyCount(0)).toBe('0 stories');
    expect(storyCount(12)).toBe('12 stories');
  });

  it.each(stories.map((story) => [story.id, story.blurb] as const))(
    'starts the shelf blurb of %s with a capital letter',
    (_id, blurb) => {
      expect(blurb).toMatch(/^\P{Ll}/u);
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

  it('opens on the bedtime shelf in Night mode', async () => {
    save('mode-settings', { choice: 'night' });
    mockParams.mood = undefined;
    render(
      <DataProvider>
        <ThemeRoot>
          <Library />
        </ThemeRoot>
      </DataProvider>,
    );
    await waitFor(() =>
      expect(screen.getByRole('radio', { name: /Bedtime/ }).getAttribute('aria-checked')).toBe(
        'true',
      ),
    );
    save('mode-settings', {});
  });
});
