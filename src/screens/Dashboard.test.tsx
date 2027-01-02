import { DataProvider, useController } from '@data-client/react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';

import { setSoundsOff } from '@/crew/sounds';
import { galaxyStars, markStoryRead } from '@/crew/storyGalaxy';
import { openPlaces, places } from '@/dashboard/places';
import { tips } from '@/dashboard/tipList';
import { tipsSeen } from '@/dashboard/tipsSeen';
import { checkGoals } from '@/goals/goals';
import { forget, loadSaved, save } from '@/storage/device';
import { noteSafety } from '@/safety/safetyNotes';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { Dashboard } from './Dashboard';
import { Home } from './Home';
import { Stories } from './Stories';

type User = { email: string; user_metadata?: { consentedAt: string } };
let mockSession: { user: User } | null = null;
jest.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: { getSession: async () => ({ data: { session: mockSession } }) },
  }),
}));

const mockPush = jest.fn();
/** Stands in for the voice: what it says, and how it stops. */
const mockSay = jest.fn();
const mockHush = jest.fn();
jest.mock('@/reading/speech', () => ({
  ...jest.requireActual<object>('@/reading/speech'),
  say: (words: string) => {
    mockSay(words);
    return mockHush;
  },
  hush: () => mockHush(),
}));

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  Stack: { Screen: () => null },
  useRouter: () => ({ navigate: mockPush }),
  useFocusEffect: () => {},
  useIsFocused: () => mockFront,
  Redirect: ({ href }: { href: unknown }) => <output>{JSON.stringify(href)}</output>,
}));

/** Whether the page is in front, not behind another. */
let mockFront = true;

/** A parent who signed up and gave their OK to the privacy promise. */
const parent: User = {
  email: 'parent@example.com',
  user_metadata: { consentedAt: '2026-12-27T00:00:00Z' },
};

/** The test browser's window has no size, and the tips wait for one tall enough. */
beforeAll(() => {
  const size = { clientWidth: { value: 390 }, clientHeight: { value: 844 } };
  Object.defineProperties(document.documentElement, size);
  window.dispatchEvent(new Event('resize'));
});

/** As a family that has seen the first visit's tips. */
beforeEach(() => save(tipsSeen, true));

const pages = { dashboard: Dashboard, stories: Stories, 'front page': Home };

async function open(page: keyof typeof pages) {
  const Page = pages[page];
  render(
    <DataProvider>
      <ThemeRoot>
        <Page />
      </ThemeRoot>
    </DataProvider>,
  );
  // Who is signed in is read from the device first.
  await act(async () => {});
}

const sentTo = () => {
  const redirect = screen.queryByRole('status')?.textContent;
  return redirect ? JSON.parse(redirect) : undefined;
};

describe('Dashboard', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    mockSession = null;
    mockFront = true;
    act(() => setSoundsOff(false));
    forget('reader-settings');
  });

  it('leads a signed-in family to everything', async () => {
    const pushed = mockPush;
    pushed.mockClear();
    mockSession = { user: parent };
    await open('dashboard');
    for (const { title, href } of Object.values(openPlaces)) {
      fireEvent.click(screen.getByRole('link', { name: title }));
      expect(pushed).toHaveBeenLastCalledWith(href);
    }
    expect(screen.getByRole('link', { name: 'Parent controls' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Settings' })).toBeTruthy();
    expect(screen.getByRole('link', { name: '0 stars. See my goals to win more' })).toBeTruthy();
  });

  it('turns the name another color at each tap, and remembers it', async () => {
    save('reader-settings', { name: 'Maya Lee' });
    mockSession = { user: parent };
    await open('dashboard');
    const name = screen.getByRole('button', { name: 'Maya' });
    const color = () => loadSaved<{ nameColor?: string }>('reader-settings')?.nameColor;
    for (const next of ['pink', 'gold', 'mint', 'sky', 'lilac', 'peach', 'pink']) {
      fireEvent.click(name);
      await act(async () => {});
      expect(color()).toBe(next);
    }
  });

  it('shows the stickers won, and leads to the sticker page', async () => {
    save('stickers', {
      stickers: [
        { friend: 'lumi', gold: false },
        { friend: 'nova', gold: true },
      ],
    });
    mockSession = { user: parent };
    await open('dashboard');
    const row = screen.getByRole('link', {
      name: '2 of 10 stickers until your next star. Open my stickers',
    });
    expect(row.getAttribute('href')).toBe('/stickers');
    expect(row.textContent).toContain('2 out of 10');
    forget('stickers');
  });

  it("opens up with the child's next goal, and closes again", async () => {
    mockSession = { user: parent };
    await open('dashboard');
    expect(screen.queryByRole('heading', { name: 'My goal' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /^My goals\. Next: / }));
    expect(screen.getByRole('heading', { name: 'My goal' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Back to my planet' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Close my goal' }));
    expect(screen.queryByRole('heading', { name: 'My goal' })).toBeNull();
  });

  it('unrolls the goals of now, each leading to where it is done', async () => {
    mockSession = { user: parent };
    await open('dashboard');
    fireEvent.click(screen.getByRole('button', { name: /^My goals\. Next: / }));
    fireEvent.click(screen.getByRole('button', { name: 'All my goals' }));
    expect(screen.getByRole('heading', { name: 'My Goals' })).toBeTruthy();
    expect(screen.getAllByRole('button', { name: /of \d+ done$/ })).toHaveLength(3);
    fireEvent.click(screen.getByRole('button', { name: /^Finish your first book/ }));
    expect(mockPush).toHaveBeenLastCalledWith('/library');
    fireEvent.click(screen.getByRole('button', { name: 'Close my goals' }));
    expect(screen.queryByRole('heading', { name: 'My Goals' })).toBeNull();
  });

  it('shows the tips one tap at a time on the first visit only', async () => {
    forget(tipsSeen);
    // The page has no sizes here, so say where the measured things are.
    jest
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockReturnValue(new DOMRect(20, 600, 120, 48));
    mockSession = { user: parent };
    await open('dashboard');
    for (const { say } of tips) {
      await waitFor(() => expect(screen.getByText(say)).toBeTruthy());
      expect(loadSaved(tipsSeen)).toBeUndefined();
      fireEvent.click(screen.getByRole('button', { name: /^(Next tip|Start exploring)$/ }));
    }
    await waitFor(() => expect(screen.queryByTestId('tips')).toBeNull());
    expect(loadSaved(tipsSeen)).toBe(true);
  });

  it('closes the tips early, and shows them again from Settings', async () => {
    forget(tipsSeen);
    mockSession = { user: parent };
    await open('dashboard');
    mockHush.mockClear();
    fireEvent.click(screen.getByRole('button', { name: 'Close the tips' }));
    await waitFor(() => expect(screen.queryByTestId('tips')).toBeNull());
    expect(mockHush).toHaveBeenCalled();
    expect(loadSaved(tipsSeen)).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Settings' }));
    fireEvent.click(screen.getByRole('button', { name: /Show the tips/ }));
    expect(screen.getByText(tips[0]!.say)).toBeTruthy();
    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByTestId('tips')).toBeNull());
  });

  it('unrolls by itself to check off a goal just reached, then reads the next one', async () => {
    jest.useFakeTimers();
    mockSay.mockClear();
    save('goals', {
      big: { character: 1 },
      given: { character: 1 },
      toCheer: [{ goal: 'character', gave: 'present', of: 1 }],
    });
    mockSession = { user: parent };
    await open('dashboard');
    expect(screen.getByRole('heading', { name: 'My Goals' })).toBeTruthy();
    expect(screen.getByRole('button', { name: /^Make your character\. You won a present!/ }));
    expect(mockSay).not.toHaveBeenCalled();
    // The scroll's pictures get up to 3 seconds to come, then the check mark and the crumbling.
    await act(() => jest.advanceTimersByTimeAsync(3000));
    await act(() => jest.advanceTimersByTimeAsync(6000));
    expect(screen.queryByRole('button', { name: /^Make your character/ })).toBeNull();
    expect(mockSay.mock.calls).toEqual([[expect.stringMatching(/^Finish your first book\. /)]]);
    jest.useRealTimers();
    forget('goals');
  });

  it('checks off a goal reached on another page once the child is back', async () => {
    let check = async () => {};
    function Check() {
      const ctrl = useController();
      check = async () => void (await ctrl.fetch(checkGoals));
      return null;
    }
    const page = () => (
      <DataProvider>
        <ThemeRoot>
          <Dashboard />
          <Check />
        </ThemeRoot>
      </DataProvider>
    );
    mockSession = { user: parent };
    const { rerender } = render(page());
    await act(async () => {});
    fireEvent.click(screen.getByRole('button', { name: /^My goals\. Next: / }));
    expect(screen.getByRole('heading', { name: 'My goal' })).toBeTruthy();

    mockFront = false;
    rerender(page());
    save('goals', {
      big: { firstBook: 1 },
      given: { firstBook: 1 },
      toCheer: [{ goal: 'firstBook', gave: 'present', of: 1 }],
    });
    await act(() => check());
    expect(screen.queryByRole('heading', { name: 'My Goals' })).toBeNull();

    mockFront = true;
    rerender(page());
    expect(screen.getByRole('heading', { name: 'My Goals' })).toBeTruthy();
    expect(screen.getByRole('button', { name: /^Finish your first book\. You won a present!/ }));
    forget('goals');
  });

  it("reads the scroll's top goal out loud, and any other from its button", async () => {
    mockSession = { user: parent };
    await open('dashboard');
    fireEvent.click(screen.getByRole('button', { name: /^My goals\. Next: / }));
    mockSay.mockClear();
    fireEvent.click(screen.getByRole('button', { name: 'All my goals' }));
    expect(mockSay.mock.calls).toEqual([
      ['Make your character. Pick your hair, your clothes and your friend. Win a present.'],
    ]);
    fireEvent.click(
      screen.getByRole('button', { name: 'Read this goal out loud: Finish your first book' }),
    );
    expect(mockSay).toHaveBeenLastCalledWith(expect.stringMatching(/^Finish your first book\. /));
    mockHush.mockClear();
    fireEvent.click(screen.getByRole('button', { name: 'Close my goals' }));
    expect(mockHush).toHaveBeenCalled();
  });

  it('stops reading when the goal in the box is picked', async () => {
    mockSession = { user: parent };
    await open('dashboard');
    fireEvent.click(screen.getByRole('button', { name: /^My goals\. Next/ }));
    mockHush.mockClear();
    fireEvent.click(screen.getByRole('button', { name: /Your goal now$/ }));
    expect(mockHush).toHaveBeenCalled();
  });

  it('leaves the reading to the buttons when sounds are off', async () => {
    mockSession = { user: parent };
    await open('dashboard');
    act(() => setSoundsOff(true));
    fireEvent.click(screen.getByRole('button', { name: /^My goals\. Next: / }));
    mockSay.mockClear();
    fireEvent.click(screen.getByRole('button', { name: 'All my goals' }));
    expect(mockSay).not.toHaveBeenCalled();
  });

  it('puts a dot on Parent controls when the story maker left a note for a grown-up', async () => {
    await noteSafety({ kind: 'worry', place: 'idea', said: 'I am scared', words: ['scared'] });
    mockSession = { user: parent };
    await open('dashboard');
    expect(screen.getByRole('link', { name: 'Parent controls: new notes to read' })).toBeTruthy();
  });

  it('sends visitors to the front page', async () => {
    await open('dashboard');
    expect(sentTo()).toBe('/');
  });

  it('asks a parent without an OK to finish signing up, then come back', async () => {
    mockSession = { user: { email: parent.email } };
    await open('dashboard');
    expect(sentTo()).toEqual({ pathname: '/signup', params: { next: '/dashboard' } });
  });
});

describe('Stories', () => {
  afterEach(() => {
    mockSession = null;
  });

  it('leads back to the dashboard, with no row of other places', async () => {
    mockSession = { user: parent };
    await open('stories');
    expect(screen.getByRole('link', { name: 'My dashboard' }).getAttribute('href')).toMatch(
      /\/dashboard$/,
    );
    expect(screen.queryByRole('navigation', { name: 'Where to go' })).toBeNull();
  });

  it('offers the first story not read yet, and counts the read ones', async () => {
    const [first, second] = galaxyStars;
    await markStoryRead({ story: first!.story });
    mockSession = { user: parent };
    await open('stories');
    const next = screen.getByRole('link', {
      name: (name) => name.startsWith('Up next') && name.includes(second!.title),
    });
    expect(screen.getByText(`1 of ${galaxyStars.length}`)).toBeTruthy();
    // Its planet opens over the map, as from a tap on the planet itself.
    expect(screen.getAllByText(second!.title)).toHaveLength(1);
    fireEvent.click(next);
    await waitFor(() => expect(screen.getAllByText(second!.title)).toHaveLength(2));
  });
});

describe('the front page', () => {
  afterEach(() => {
    mockSession = null;
  });

  it('sends a signed-in family to its dashboard', async () => {
    mockSession = { user: parent };
    await open('front page');
    expect(sentTo()).toBe('/dashboard');
  });

  it('stays for a visitor', async () => {
    await open('front page');
    expect(sentTo()).toBeUndefined();
  });
});
