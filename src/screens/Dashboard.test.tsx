import { DataProvider } from '@data-client/react';
import { afterEach, describe, expect, it, jest } from '@jest/globals';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';

import { galaxyStars, markStoryRead } from '@/crew/storyGalaxy';
import { openPlaces, places } from '@/dashboard/places';
import { forget, save } from '@/storage/device';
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
jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  Stack: { Screen: () => null },
  useRouter: () => ({ push: mockPush }),
  useFocusEffect: () => {},
  Redirect: ({ href }: { href: unknown }) => <output>{JSON.stringify(href)}</output>,
}));

/** A parent who signed up and gave their OK to the privacy promise. */
const parent: User = {
  email: 'parent@example.com',
  user_metadata: { consentedAt: '2026-12-27T00:00:00Z' },
};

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
    mockSession = null;
  });

  // First, because the app is opened only once in this file.
  it('offers the book left partway each time the app is opened, and only then', async () => {
    save('mode-settings', { choice: 'night' });
    save('open-books', [
      { book: 'dinosaur-who-ate-the-homework', page: 5, optional: false },
      { book: 'night-bakery', page: 3, optional: false },
    ]);
    mockSession = { user: parent };
    await open('dashboard');
    // The daytime book is asleep now.
    const link = screen.getByRole('link', { name: '🔖 Keep reading' });
    expect(link.getAttribute('href')).toBe('/read?book=night-bakery&resume=1');
    cleanup();
    await open('dashboard');
    expect(screen.queryByRole('link', { name: '🔖 Keep reading' })).toBeNull();
    // Back after a while away.
    const now = jest.spyOn(Date, 'now');
    const away = jest.spyOn(document, 'visibilityState', 'get');
    away.mockReturnValue('hidden');
    act(() => void document.dispatchEvent(new Event('visibilitychange')));
    now.mockReturnValue(Date.now() + 31 * 60_000);
    away.mockReturnValue('visible');
    act(() => void document.dispatchEvent(new Event('visibilitychange')));
    expect(screen.getByRole('link', { name: '🔖 Keep reading' })).toBeTruthy();
    now.mockRestore();
    away.mockRestore();
    forget('open-books');
    forget('mode-settings');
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

  it.each([
    ['night', 'Nighttime', 'bedtime', 'Daytime, asleep until 6 am'],
    ['day', 'Daytime', 'daytime', 'Nighttime, asleep until 6 pm'],
  ] as const)(
    'opens only the books of the time it is (%s)',
    async (choice, awake, mood, asleep) => {
      save('mode-settings', { choice });
      mockPush.mockClear();
      mockSession = { user: parent };
      await open('dashboard');
      fireEvent.click(screen.getByRole('button', { name: asleep }));
      expect(mockPush).not.toHaveBeenCalled();
      fireEvent.click(screen.getByRole('link', { name: awake }));
      expect(mockPush).toHaveBeenLastCalledWith({ pathname: '/library', params: { mood } });
    },
  );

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

  it('leads on to every other place', async () => {
    mockSession = { user: parent };
    await open('stories');
    for (const { title, href } of places) {
      expect(screen.getByRole('link', { name: title }).getAttribute('href')).toMatch(
        new RegExp(`${href}$`),
      );
    }
  });

  it('offers the first story not read yet, and counts the read ones', async () => {
    const painted = galaxyStars.filter((star) => star.ready);
    const [first, second] = painted;
    await markStoryRead({ story: first!.story });
    mockSession = { user: parent };
    await open('stories');
    const next = screen.getByRole('link', {
      name: (name) => name.startsWith('Up next') && name.includes(second!.title),
    });
    expect(next.getAttribute('href')).toContain(second!.story);
    expect(screen.getByText(`1 of ${galaxyStars.length}`)).toBeTruthy();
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
