import { DataProvider } from '@data-client/react';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';

import { forget, loadSaved, save } from '@/storage/device';
import { dayOf } from '@/storyMaker/dailyLimit';
import { storyMaker } from '@/storyMaker/endpoints';
import type { MadeStory } from '@/storyMaker/types';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { MakeStory } from './MakeStory';

const mockPick = jest.fn<() => Promise<string | undefined>>();
jest.mock('@/storyMaker/friendPhoto', () => ({ pickFriendPhoto: () => mockPick() }));

const mockPush = jest.fn();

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

  it('opens the last story of the day and counts it', async () => {
    made(2);
    mockPush.mockClear();
    const make = jest.spyOn(storyMaker, 'make').mockResolvedValue({
      story: { title: 'The kite' } as MadeStory['story'],
      kind: 'silly',
      heard: [],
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

describe('MakeStory pictures', () => {
  const picture = 'data:image/jpeg;base64,AAAA';
  const add = async () => {
    await act(async () => {
      fireEvent.click(screen.getByTestId('add-photo'));
    });
  };

  it('shows the picture, keeps it when choosing nothing, and takes it off', async () => {
    save('story-limit', { perDay: null, day: '', made: 0 });
    await renderForm();
    mockPick.mockResolvedValueOnce(picture);
    await add();
    expect(screen.getByAltText(/Your picture of a friend/)).toBeTruthy();
    mockPick.mockResolvedValueOnce(undefined);
    await add();
    expect(screen.getByAltText(/Your picture of a friend/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Take the picture off' }));
    expect(screen.queryByAltText(/Your picture of a friend/)).toBeNull();
  });

  it('says so when a picture can’t be opened', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    await renderForm();
    mockPick.mockRejectedValueOnce(new Error('broken'));
    await add();
    expect(screen.getByTestId('photo-failed')).toBeTruthy();
    warn.mockRestore();
  });
});
