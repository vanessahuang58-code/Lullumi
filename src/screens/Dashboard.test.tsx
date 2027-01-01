import { DataProvider } from '@data-client/react';
import { afterEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';

import { galaxyStars, markStoryRead } from '@/crew/storyGalaxy';
import { openPlaces } from '@/dashboard/places';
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
  useRouter: () => ({ navigate: mockPush }),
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
    fireEvent.click(screen.getByRole('button', { name: 'Back to my planet' }));
    expect(screen.queryByRole('heading', { name: 'My goal' })).toBeNull();
  });

  it('unrolls the goals of now, each leading to where it is done', async () => {
    mockSession = { user: parent };
    await open('dashboard');
    fireEvent.click(screen.getByRole('button', { name: /^My goals\. Next: / }));
    fireEvent.click(screen.getByRole('button', { name: 'All my goals' }));
    expect(screen.getByRole('heading', { name: 'My Goals' })).toBeTruthy();
    expect(screen.getAllByRole('button', { name: /of \d+ done$/ })).toHaveLength(2);
    fireEvent.click(screen.getByRole('button', { name: /^Finish your first book/ }));
    expect(mockPush).toHaveBeenLastCalledWith('/library');
    fireEvent.click(screen.getByRole('button', { name: 'Close my goals' }));
    expect(screen.queryByRole('heading', { name: 'My Goals' })).toBeNull();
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
