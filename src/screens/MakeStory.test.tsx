import { DataProvider } from '@data-client/react';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { cleanup, act, fireEvent, render, screen, waitFor } from '@testing-library/react';

import { forget, loadSaved, save } from '@/storage/device';
import { dayOf } from '@/family/days';
import { storyMaker } from '@/storyMaker/endpoints';
import type { MadeStory } from '@/storyMaker/types';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { MakeStory } from './MakeStory';

// The stars' own tests: families don't see them yet.
jest.mock('@/storyMaker/starsOn', () => ({ starsOn: true }));

// So these don't change when the real plans' numbers do.
let mockPlan: { most: number; welcomeThrough?: string } = { most: 3 };
jest.mock('@/storyMaker/plan', () => ({
  ...jest.requireActual<object>('@/storyMaker/plan'),
  storyPlan: () => mockPlan,
}));

const mockPush = jest.fn();

jest.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: {
      getSession: async () => ({ data: { session: { user: { email: 'parent@example.com' } } } }),
    },
  }),
}));

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useLocalSearchParams: () => ({}),
  useRouter: () => ({ push: mockPush }),
  useFocusEffect: () => {},
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
}));

jest.mock('@/storyMaker/endpoints', () => {
  const actual = jest.requireActual<object>('@/storyMaker/endpoints');
  return { ...actual, getStoryMakerReady: () => {} };
});

interface Saved {
  readonly notes: readonly { readonly kind: string; readonly said: string }[];
}
const notes = () => loadSaved<Saved>('safety-notes')?.notes ?? [];

async function renderForm() {
  render(
    <DataProvider>
      <ThemeRoot>
        <MakeStory />
      </ThemeRoot>
    </DataProvider>,
  );
  return screen.findByPlaceholderText(/A dragon named Sparkle/);
}

describe('MakeStory safety', () => {
  beforeEach(() => {
    forget('safety-notes');
    mockPush.mockClear();
  });

  it('tucks away a blocked word and leaves a note for the grown-ups', async () => {
    const box = await renderForm();
    fireEvent.change(box, { target: { value: 'a dragon with a gun ' } });
    expect((box as HTMLTextAreaElement).value).toBe('a dragon with a ');
    expect(screen.getByTestId('tucked-away')).toBeTruthy();
    await act(async () => {});
    expect(notes()).toEqual([
      expect.objectContaining({ kind: 'words', said: 'a dragon with a gun' }),
    ]);
  });

  it('answers a worrying idea kindly instead of making a story from it', async () => {
    const box = await renderForm();
    fireEvent.change(box, { target: { value: 'my dad hits me' } });
    fireEvent.click(screen.getByRole('button', { name: /Make my story/ }));
    expect(await screen.findByText(/please tell a grown-up you trust/)).toBeTruthy();
    expect(mockPush).not.toHaveBeenCalled();
    expect(notes()).toEqual([expect.objectContaining({ kind: 'worry', said: 'my dad hits me' })]);

    fireEvent.click(screen.getByRole('button', { name: /New idea/ }));
    const fresh = await screen.findByPlaceholderText(/A dragon named Sparkle/);
    expect((fresh as HTMLTextAreaElement).value).toBe('');
  });

  it('hears a worry once the child pauses, even with a blocked word in it', async () => {
    jest.useFakeTimers();
    try {
      const box = await renderForm();
      for (const text of ['i want to kill ', 'i want to myself']) {
        fireEvent.change(box, { target: { value: text } });
      }
      await act(async () => {
        jest.advanceTimersByTime(2000);
      });
      expect(screen.getByTestId('worry')).toBeTruthy();
      expect(notes()[0]).toEqual(
        expect.objectContaining({ kind: 'worry', said: 'i want to kill myself' }),
      );
    } finally {
      jest.useRealTimers();
    }
  });
});

describe('MakeStory daily limit', () => {
  const made = (n: number) => save('story-limit', { perDay: 3, day: dayOf(new Date()), made: n });

  it('says when a new account’s extra stories end, unless a grown-up picked fewer', async () => {
    mockPlan = { most: 2, welcomeThrough: 'March 4' };
    try {
      save('story-limit', { perDay: null, day: '', made: 0 });
      await renderForm();
      expect(screen.getByTestId('welcome').textContent).toContain('through March 4, then');
      cleanup();
      save('story-limit', { perDay: 1, day: '', made: 0 });
      await renderForm();
      expect(screen.queryByTestId('welcome')).toBeNull();
    } finally {
      mockPlan = { most: 3 };
    }
  });

  it('counts toward the extra story, unless a grown-up’s pick leaves no room for it', async () => {
    save('visits', { day: dayOf(new Date()), days: 5 });
    mockPlan = { most: 1 };
    try {
      save('story-limit', { perDay: null, day: '', made: 0 });
      await renderForm();
      expect(screen.getByTestId('stars').textContent).toContain('extra story today');
      expect(screen.getByTestId('stories-left').textContent).toBe('2 new stories left today');
      cleanup();
      save('story-limit', { perDay: null, day: dayOf(new Date()), made: 2 });
      render(
        <DataProvider>
          <ThemeRoot>
            <MakeStory />
          </ThemeRoot>
        </DataProvider>,
      );
      expect(await screen.findByTestId('all-made')).toBeTruthy();
      expect(screen.queryByTestId('stars')).toBeNull();
      cleanup();
      save('story-limit', { perDay: 1, day: '', made: 0 });
      await renderForm();
      expect(screen.queryByTestId('stars')).toBeNull();
    } finally {
      mockPlan = { most: 3 };
      forget('visits');
    }
  });

  it('opens the last story of the day and counts it', async () => {
    made(2);
    mockPush.mockClear();
    const make = jest.spyOn(storyMaker, 'make').mockResolvedValue({
      story: { title: 'The kite' } as MadeStory['story'],
      kind: 'silly',
      heard: [],
      friends: [],
      entry: { keys: [], combo: 'kite' },
    });
    await renderForm();
    expect(screen.getByTestId('stories-left').textContent).toBe('1 new story left today');
    fireEvent.click(screen.getByRole('button', { name: /Make my story/ }));
    await waitFor(() => expect(mockPush).toHaveBeenCalledTimes(1));
    make.mockRestore();
    expect(loadSaved('story-limit')).toMatchObject({ made: 3 });
  });

  it('rests until tomorrow when another tab made the last story', async () => {
    made(2);
    await renderForm();
    made(3);
    fireEvent.click(screen.getByRole('button', { name: /Make my story/ }));
    expect(await screen.findByTestId('all-made')).toBeTruthy();
  });

  it('shows no form once the day’s stories are made', async () => {
    made(3);
    render(
      <DataProvider>
        <ThemeRoot>
          <MakeStory />
        </ThemeRoot>
      </DataProvider>,
    );
    expect(await screen.findByTestId('all-made')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Make my story/ })).toBeNull();
  });
});

describe('MakeStory story starters', () => {
  beforeEach(() => {
    save('story-limit', { perDay: null, day: '', made: 0 });
    mockPush.mockClear();
  });
  const shown = () => screen.getByTestId('spark').textContent;
  const button = (name: RegExp) => screen.getByRole('button', { name });

  it('gives a little idea to build on, and five more at most, all kept to compare', async () => {
    await renderForm();
    fireEvent.click(button(/Get a story starter/));
    expect(screen.getByText('What would you add?')).toBeTruthy();
    // The starter has its own kind.
    expect(screen.queryByRole('radiogroup', { name: 'Kind of story' })).toBeNull();
    const first = shown();
    for (let left = 5; left > 0; left--) {
      const before = shown();
      fireEvent.click(button(new RegExp(`Try another one \\(${left} left\\)`)));
      expect(shown()).not.toBe(before);
    }
    expect((button(/Try another one \(0 left\)/) as HTMLButtonElement).disabled).toBe(true);
    expect(button(/About: Try another one/)).toBeTruthy();

    // Every one is still there, and an earlier one can be picked.
    const all = screen.getAllByRole('radio').filter((r) => r.closest('[data-testid="sparks"]'));
    expect(all).toHaveLength(6);
    fireEvent.click(all[0]!);
    expect(shown()).toBe(first);

    // Closing and opening again brings the same pick back, not more tries.
    const last = shown();
    fireEvent.click(button(/Use my own idea/));
    expect(screen.queryByTestId('spark')).toBeNull();
    fireEvent.click(button(/Get a story starter/));
    expect(shown()).toBe(last);
  });

  it('gives one of the kind picked since the last starter', async () => {
    await renderForm();
    for (const kind of ['Little mystery', 'Bedtime adventure', 'Big galaxy adventure']) {
      fireEvent.click(screen.getByRole('radio', { name: new RegExp(kind) }));
      const before = screen.queryByTestId('spark');
      expect(before).toBeNull();
      fireEvent.click(button(/Get a story starter/));
      fireEvent.click(button(/Use my own idea/));
    }
    // The first came free; each new kind used a try.
    fireEvent.click(button(/Get a story starter/));
    expect(button(/Try another one \(3 left\)/)).toBeTruthy();
  });

  it('makes the book as long as picked, and keeps the pick', async () => {
    await renderForm();
    const length = (name: RegExp) => screen.getByRole('radio', { name });
    expect(length(/Medium, 10 pages/).getAttribute('aria-checked')).toBe('true');
    fireEvent.click(length(/Long, 16 pages/));
    await waitFor(() => expect(length(/Long, 16 pages/).getAttribute('aria-checked')).toBe('true'));
    expect(loadSaved('reader-settings')).toMatchObject({ bookLength: 'long' });
    forget('reader-settings');
  });

  it('makes the story from the starter and what was added, then starts fresh', async () => {
    const box = await renderForm();
    const make = jest.spyOn(storyMaker, 'make').mockResolvedValue({
      story: { title: 'Pip Goes to Work' } as MadeStory['story'],
      kind: 'teamwork',
      heard: [],
      friends: [],
      entry: { keys: [], combo: 'pip' },
    });
    try {
      fireEvent.click(button(/Get a story starter/));
      fireEvent.change(box, { target: { value: 'it is blue' } });
      fireEvent.click(button(/Make my story/));
      await waitFor(() => expect(mockPush).toHaveBeenCalled());
      const [request] = make.mock.calls[0]!;
      expect(request.idea).toBe('it is blue');
      expect(request.spark?.premise).toBeTruthy();
      expect(request.kind).toBe(request.spark?.kind);
      expect(screen.queryByTestId('spark')).toBeNull();
      expect((box as HTMLTextAreaElement).value).toBe('');
    } finally {
      make.mockRestore();
    }
  });
});
