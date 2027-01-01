import { DataProvider } from '@data-client/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';

import { accounts } from '@/account/accounts';
import { forget, loadSaved, save } from '@/storage/device';
import { dayOf } from '@/family/days';
import { storyMaker } from '@/storyMaker/endpoints';
import type { MadeStory } from '@/storyMaker/types';
import { stories } from '@/stories/catalog';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { Home } from './Home';

// So these don't change when the real plans' numbers do.
jest.mock('@/storyMaker/plan', () => ({
  storiesPerDay: {},
  storyPlan: () => ({ most: 3 }),
}));

let mockSession: { user: { email: string } } | null = null;
jest.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: { getSession: async () => ({ data: { session: mockSession } }) },
  }),
}));
const signedIn = { user: { email: 'parent@example.com' } };

const mockPush = jest.fn();

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useRouter: () => ({ push: mockPush }),
  useFocusEffect: () => {},
}));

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

async function renderHome() {
  render(
    <DataProvider>
      <ThemeRoot>
        <Home />
      </ThemeRoot>
    </DataProvider>,
  );
  // The story starter reads the device's saved limit first.
  await act(async () => {});
}

describe('Home', () => {
  it('shows the brand and what Lullumi is for', async () => {
    await renderHome();
    expect(screen.getByText('Lullumi')).toBeTruthy();
    expect(
      screen.getByRole('heading', { level: 1, name: /where your child is the hero/ }),
    ).toBeTruthy();
  });

  it('leads back to the book left partway, and shows nothing when there is none', async () => {
    await renderHome();
    expect(screen.queryByRole('link', { name: /^Keep reading/ })).toBeNull();
    cleanup();
    save('open-books', [{ book: 'night-bakery', page: 3, optional: false }]);
    await renderHome();
    const link = await screen.findByRole('link', { name: /^Keep reading .*, page 4 of / });
    expect(link.getAttribute('href')).toBe('/read?book=night-bakery&resume=1');
    forget('open-books');
  });

  it('offers two vibes and shows stories only once one is picked', async () => {
    await renderHome();
    expect(screen.getByRole('heading', { level: 3, name: 'Time for bed' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 3, name: 'Time for adventure' })).toBeTruthy();
    expect(screen.queryAllByRole('img', { name: /^Cover of / })).toHaveLength(0);

    fireEvent.click(screen.getByRole('radio', { name: /Time for bed/ }));
    expect(stories.filter((s) => s.mood === 'bedtime').length).toBeGreaterThan(8);
    expect(screen.getAllByRole('img', { name: /^Cover of / })).toHaveLength(12);
    expect(screen.getByRole('radio', { name: /Time for bed/ }).getAttribute('aria-checked')).toBe(
      'true',
    );

    // Tapping the picked time again keeps it picked.
    fireEvent.click(screen.getByRole('radio', { name: /Time for bed/ }));
    expect(screen.getByRole('radio', { name: /Time for bed/ }).getAttribute('aria-checked')).toBe(
      'true',
    );

    fireEvent.click(screen.getByRole('radio', { name: /Time for adventure/ }));
    // A child's taps are for this visit only: what a grown-up set stays.
    expect(loadSaved('mode-settings')).toBeUndefined();
    expect(stories.filter((s) => s.mood === 'daytime').length).toBeGreaterThan(8);
    expect(screen.getAllByRole('img', { name: /^Cover of / })).toHaveLength(12);
  });
});

describe('Home story starter', () => {
  beforeEach(() => {
    forget('story-limit');
    mockPush.mockClear();
    jest.spyOn(storyMaker, 'prepare').mockResolvedValue(undefined);
    jest.spyOn(storyMaker, 'make').mockResolvedValue({
      story: { title: 'The kite' } as MadeStory['story'],
      kind: 'silly',
      heard: [],
      friends: [],
      entry: { keys: [], combo: 'kite' },
    });
  });
  afterEach(() => {
    jest.restoreAllMocks();
    mockSession = null;
  });

  const box = () => screen.getByPlaceholderText(/A dragon named Sparkle/);
  const makeIt = () => fireEvent.click(screen.getByRole('button', { name: /Make my story/ }));

  it('makes a story from the idea typed on the home page and opens it', async () => {
    await renderHome();
    fireEvent.change(box(), { target: { value: 'a kite that sings' } });
    makeIt();
    await waitFor(() => expect(mockPush).toHaveBeenCalledTimes(1));
    expect(storyMaker.make).toHaveBeenCalledWith(
      expect.objectContaining({ idea: 'a kite that sings' }),
    );
    expect(mockPush).toHaveBeenCalledWith(expect.objectContaining({ pathname: '/make' }));
    // The free one only marks the day, so signing up gives the whole day's stories.
    expect(loadSaved('story-limit')).toMatchObject({ day: dayOf(new Date()), made: 0 });
  });

  it('opens the kinds of story without losing the typed idea', async () => {
    await renderHome();
    fireEvent.change(box(), { target: { value: 'a kite that sings' } });
    fireEvent.click(screen.getByRole('button', { name: /Pick a kind of story/ }));
    fireEvent.click(screen.getAllByRole('radio', { name: /bedtime/i })[0]!);
    makeIt();
    await waitFor(() => expect(mockPush).toHaveBeenCalledTimes(1));
    expect(storyMaker.make).toHaveBeenCalledWith(
      expect.objectContaining({ idea: 'a kite that sings', kind: 'bedtime' }),
    );
  });

  it('answers a worrying idea kindly instead of making a story from it', async () => {
    await renderHome();
    fireEvent.change(box(), { target: { value: 'my dad hits me' } });
    makeIt();
    expect(await screen.findByTestId('worry')).toBeTruthy();
    expect(storyMaker.make).not.toHaveBeenCalled();
  });

  it('still shows the picked kind once a worry is answered', async () => {
    await renderHome();
    fireEvent.click(screen.getByRole('button', { name: /Pick a kind of story/ }));
    fireEvent.click(screen.getByRole('radio', { name: /Bedtime adventure/ }));
    fireEvent.change(box(), { target: { value: 'my dad hits me' } });
    makeIt();
    fireEvent.click(await screen.findByRole('button', { name: /New idea/ }));
    expect(screen.getByRole('button', { name: /Bedtime adventure/ })).toBeTruthy();
  });

  it('asks nobody to sign up while there is nowhere to', async () => {
    save('story-limit', { perDay: 3, day: dayOf(new Date()), made: 1 });
    jest.replaceProperty(accounts, 'signUpPage', null);
    await renderHome();
    expect(screen.getByTestId('stories-left').textContent).toBe('2 new stories left today');
    const signUp = screen.getByRole('button', { name: /Sign up or log in/ });
    expect(signUp.getAttribute('aria-disabled')).toBe('true');
  });

  describe('once families can sign up', () => {
    it('opens the free story', async () => {
      await renderHome();
      expect(screen.getByTestId('stories-left').textContent).toBe('Your first story is free');
      makeIt();
      await waitFor(() => expect(mockPush).toHaveBeenCalledTimes(1));
    });

    it('asks to sign up on any later day too', async () => {
      save('story-limit', { perDay: null, day: '2026-1-1', made: 1 });
      await renderHome();
      expect(screen.getByTestId('sign-up-for-more')).toBeTruthy();
      expect(screen.queryByRole('button', { name: /Make my story/ })).toBeNull();
    });

    it('goes by the daily limit for a signed-in family', async () => {
      mockSession = signedIn;
      save('story-limit', { perDay: 3, day: dayOf(new Date()), made: 1 });
      await renderHome();
      expect(screen.getByTestId('stories-left').textContent).toBe('2 new stories left today');
    });
  });
});
