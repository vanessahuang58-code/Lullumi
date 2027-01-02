import { DataProvider } from '@data-client/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import {
  act,
  cleanup,
  configure,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';

import { moodsOf, shelfList, shelfNames, shelfOf, stories, allStories } from '@/stories/catalog';
import { storyCount } from '@/stories/ShelfRow';
import { spookyBooks } from '@/stories/spooky';
import { forget, save } from '@/storage/device';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { Library } from './Library';

// The whole screen can take over a second to show again on a busy machine.
configure({ asyncUtilTimeout: 4_000 });
// Drawing all of its thousand books can take over 5 seconds there.
jest.setTimeout(20_000);

const mockParams: { mood?: string } = {};
const mockSetParams = jest.fn();

let mockSignedIn = false;
jest.mock('@/account/useSignedIn', () => ({
  ...jest.requireActual<object>('@/account/useSignedIn'),
  useSignedIn: () => mockSignedIn,
}));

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
    <DataProvider>
      <ThemeRoot>
        <Library />
      </ThemeRoot>
    </DataProvider>,
  );
}

/**
 * Opens it with the family's own rows already read. Waiting for a row to appear
 * instead runs out of time on a slow computer, as every book is drawn first.
 */
async function openLibrary(mood?: string) {
  renderLibrary(mood);
  await act(async () => {});
}

describe('Library', () => {
  // Auto would follow the clock, and at night the shelf opens on bedtime stories.
  beforeEach(() => {
    save('mode-settings', { choice: 'day' });
    mockSignedIn = false;
    mockSetParams.mockClear();
  });
  afterEach(() => {
    forget('reader-settings');
  });

  it('shows every story on the shelf', () => {
    renderLibrary();
    expect(screen.getAllByRole('img', { name: /^Cover of / })).toHaveLength(stories.length);
    expect(screen.getByRole('radio', { name: /All/ }).getAttribute('aria-checked')).toBe('true');
  });

  it('shows a row with its story count for every shelf that has stories', () => {
    renderLibrary();
    const shown = shelfList.filter((name) => stories.some((story) => shelfOf(story) === name));
    expect(shown).toContain('favorites');
    for (const name of shown) {
      const row = stories.filter((story) => shelfOf(story) === name);
      expect(screen.getByRole('heading', { level: 2, name: shelfNames[name] })).toBeTruthy();
      expect(screen.getByLabelText(`${shelfNames[name]}, ${storyCount(row.length)}`)).toBeTruthy();
    }
  });

  it.each([
    ['moon-who-lost-her-slippers', 'Lullumi Favorites'],
    ['secret-tunnel-under-the-garden', 'Big Adventures'],
  ])('puts %s on the %s row', (id, shelf) => {
    renderLibrary();
    const story = stories.find((s) => s.id === id);
    expect(story).toBeDefined();
    const row = screen.getByLabelText(new RegExp(`^${shelf}, \\d+ stories$`));
    expect(within(row).getByRole('img', { name: `Cover of ${story?.title}` })).toBeTruthy();
  });

  it.each([
    ['2', true],
    ['3', false],
  ])(
    'covers every spooky book with a lock for grade %s: %s',
    async (grade, locked) => {
      const spooky = stories.filter((s) => spookyBooks.has(s.id)).length;
      expect(spooky).toBeGreaterThan(0);
      save('reader-settings', { name: 'Mia', grade });
      renderLibrary();
      await waitFor(
        () => expect(screen.queryAllByTestId('locked')).toHaveLength(locked ? spooky : 0),
        { timeout: 15_000 },
      );
      expect(screen.getAllByText('👻 Spooky')).toHaveLength(spooky);
    },
    20_000,
  );

  it('counts one story as "1 story"', () => {
    expect(storyCount(1)).toBe('1 story');
    expect(storyCount(0)).toBe('0 stories');
    expect(storyCount(12)).toBe('12 stories');
  });

  it.each(allStories.map((story) => [story.id, story.blurb] as const))(
    'starts the shelf blurb of %s with a capital letter',
    (_id, blurb) => {
      expect(blurb).toMatch(/^\P{Ll}/u);
    },
  );

  it('shows only bedtime stories when asked', () => {
    renderLibrary('bedtime');
    const bedtime = stories.filter((s) => moodsOf(s).includes('bedtime'));
    expect(screen.getAllByRole('img', { name: /^Cover of / })).toHaveLength(bedtime.length);
    expect(screen.getByRole('radio', { name: /Bedtime/ }).getAttribute('aria-checked')).toBe(
      'true',
    );
  });

  it('offers a book for both times under Daytime and under Bedtime', () => {
    const title = 'The Earth Day Garden';
    for (const mood of ['daytime', 'bedtime']) {
      renderLibrary(mood);
      const link = screen.getByLabelText(`Open ${title}`);
      expect(link.getAttribute('href')).toBe('/read?book=earth-day-garden');
      cleanup();
    }
  });

  it.each(['spooky', 'toString', '__proto__'])(
    'shows everything for an unknown kind (%s)',
    (mood) => {
      renderLibrary(mood);
      expect(screen.getAllByRole('img', { name: /^Cover of / })).toHaveLength(stories.length);
    },
  );

  describe('with stories this family made', () => {
    const shared = { blurb: '{name} finds a friend.', scenes: ['one', 'two'] };
    const made = (id: string, title: string, mood: string, time?: string) => {
      save(`made-story:${id}`, { id, kind: 'silly', time, story: { ...shared, id, title, mood } });
      return id;
    };
    afterEach(() => forget('made-stories'));

    it('puts them on their own row, each opening its book', async () => {
      const ids = [
        made('b', 'The Moon Pancake', 'bedtime'),
        made('a', 'The Sock Parade', 'daytime'),
      ];
      // One whose book is gone is left out.
      save('made-stories', [...ids, 'gone']);
      await openLibrary();
      const row = screen.getByLabelText('✨ Stories You Made, 2 stories');
      const links = within(row).getAllByRole('link');
      expect(links.map((link) => link.getAttribute('aria-label'))).toEqual([
        'Open The Moon Pancake',
        'Open The Sock Parade',
      ]);
      expect(links[0]!.getAttribute('href')).toBe('/make?story=b');
    });

    it('keeps a story with the books of the time it was made in', async () => {
      save('made-stories', [
        made('a', 'Made at Noon', 'bedtime', 'day'),
        made('b', 'Made at Eight', 'daytime', 'night'),
      ]);
      await openLibrary('bedtime');
      expect(screen.getByLabelText('Open Made at Eight')).toBeTruthy();
      expect(screen.queryByLabelText('Open Made at Noon')).toBeNull();
    });

    it('shows only those of the chosen kind', async () => {
      save('made-stories', [made('a', 'The Sock Parade', 'daytime'), made('b', 'Moon', 'bedtime')]);
      await openLibrary('bedtime');
      expect(screen.getByLabelText('✨ Stories You Made, 1 story')).toBeTruthy();
      expect(screen.queryByText('The Sock Parade')).toBeNull();
    });
  });

  it.each([
    ['night', 'bedtime', 'daytime', /Nighttime/, /Daytime · Zzz… until 6 am/],
    ['day', 'daytime', 'bedtime', /Daytime/, /Nighttime · Zzz… until 6 pm/],
  ] as const)(
    'gives a signed-in family only the books of the %s',
    async (choice, mood, asked, awakeTab, asleepTab) => {
      save('mode-settings', { choice });
      mockSignedIn = true;
      await openLibrary(asked);
      const awake = stories.filter((s) => moodsOf(s).includes(mood));
      expect(screen.getAllByRole('img', { name: /^Cover of / })).toHaveLength(awake.length);
      expect(screen.getByRole('radio', { name: awakeTab }).getAttribute('aria-checked')).toBe(
        'true',
      );
      fireEvent.click(screen.getByRole('radio', { name: asleepTab }));
      expect(mockSetParams).not.toHaveBeenCalled();
    },
  );

  it('says when a weekend night starts, if it has its own time', async () => {
    jest.useFakeTimers({ now: new Date(2027, 0, 1, 18, 30), advanceTimers: true });
    save('mode-settings', { nightFrom: 18, weekendNightFrom: 19 });
    mockSignedIn = true;
    await openLibrary();
    expect(screen.getByRole('radio', { name: /Nighttime · Zzz… until 7 pm/ })).toBeTruthy();
    jest.useRealTimers();
  });

  it('says what will come first while there is nothing of their own', async () => {
    mockSignedIn = true;
    await openLibrary();
    expect(screen.getByText(/^Books you give a heart/)).toBeTruthy();
  });

  it('puts books given a heart first, for their own time of day', async () => {
    const [day, night] = (['daytime', 'bedtime'] as const).map((mood) =>
      stories.find((s) => s.mood === mood)!,
    );
    save('favorites', { books: [day!.id, night!.id] });
    mockSignedIn = true;
    await openLibrary();
    const row = screen.getByLabelText('❤️ My Favorites, 1 story');
    expect(within(row).getByRole('link', { name: `Open ${day!.title}` })).toBeTruthy();
    expect(screen.queryByText(/^Books you give a heart/)).toBeNull();
    forget('favorites');
  });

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
  });
});
