import { DataProvider } from '@data-client/react';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';

import { voicePromise } from '@/family/promise';
import type { Hearing, ListenHandlers } from '@/reading/listen';
import { forget, loadSaved, save } from '@/storage/device';
import { dayOf } from '@/storyMaker/dailyLimit';
import { storyMaker } from '@/storyMaker/endpoints';
import type { MadeStory } from '@/storyMaker/types';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { MakeStory } from './MakeStory';

const mockPush = jest.fn();

jest.mock('@/reading/speech', () => ({ say: () => {}, hush: () => {} }));

let mockMightHear = true;
let mockHearing: Hearing = 'ready';
const mockSupport = jest.fn(async () => mockHearing);
let mockEar: ListenHandlers | undefined;
let mockDownloaded: (ready: boolean) => void;
/** What the page does as another opens over it, and as it shows again. */
let mockLeave = () => {};
let mockReturn = () => {};
jest.mock('@/reading/listen', () => ({
  mightHear: () => mockMightHear,
  hearingSupport: () => mockSupport(),
  prepareHearing: () => new Promise((resolve) => (mockDownloaded = resolve)),
  listen: (handlers: ListenHandlers) => {
    mockEar = handlers;
    return { stop: () => handlers.onEnd(false), cancel: () => {} };
  },
}));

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
  useFocusEffect: (effect: () => () => void) =>
    jest.requireActual<typeof import('react')>('react').useEffect(() => {
      const leave = effect();
      const [leaveBefore, returnBefore] = [mockLeave, mockReturn];
      mockLeave = () => (leaveBefore(), leave());
      mockReturn = () => (returnBefore(), void effect());
      return () => {
        [mockLeave, mockReturn] = [leaveBefore, returnBefore];
      };
    }, [effect]),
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

describe('MakeStory out loud', () => {
  const micButton = () => screen.findByRole('button', { name: /Say it out loud/ });
  const tapMic = async () => {
    const button = await micButton();
    await act(async () => void fireEvent.click(button));
  };
  const hear = (transcript: string) => act(() => mockEar!.onHeard(transcript));

  beforeEach(() => {
    forget('safety-notes');
    forget('story-limit');
    mockMightHear = true;
    mockHearing = 'ready';
    mockSupport.mockClear();
    mockEar = undefined;
  });

  /** Opens the form, ready for a tap on the microphone. */
  async function talk() {
    const box = (await renderForm()) as HTMLTextAreaElement;
    // The button takes taps once its effects have run.
    await act(async () => {});
    return box;
  }

  it('writes what the child says after what the box holds, and stops at a tap', async () => {
    const box = await talk();
    fireEvent.change(box, { target: { value: 'a dragon' } });
    await tapMic();
    hear('named Sparkle');
    hear('named Sparkle who loves pancakes');
    expect(box.value).toBe('a dragon named Sparkle who loves pancakes');
    expect(
      screen.getByRole('button', { name: /Make my story/ }).getAttribute('aria-disabled'),
    ).toBe('true');
    fireEvent.click(screen.getByRole('button', { name: /Listening/ }));
    expect(box.value).toBe('a dragon named Sparkle who loves pancakes');
    expect(await micButton()).toBeTruthy();
  });

  it('is done once the child has been quiet a while', async () => {
    const box = await talk();
    jest.useFakeTimers();
    try {
      await tapMic();
      hear('a sleepy bear');
      act(() => jest.advanceTimersByTime(3000));
      expect(screen.getByRole('button', { name: /Listening/ })).toBeTruthy();
      act(() => jest.advanceTimersByTime(1500));
      expect(screen.queryByRole('button', { name: /Listening/ })).toBeNull();
      expect(box.value).toBe('a sleepy bear');
    } finally {
      jest.useRealTimers();
    }
  });

  it('never shows a blocked word it heard, and notes it once', async () => {
    const box = await talk();
    await tapMic();
    hear('a dragon with a gun');
    expect(box.value).toBe('a dragon with a ');
    hear('a dragon with a gun and a hat');
    expect(box.value).toBe('a dragon with a and a hat');
    await act(async () => mockEar!.onEnd(false));
    expect(screen.getByTestId('tucked-away')).toBeTruthy();
    expect(notes()).toEqual([expect.objectContaining({ kind: 'words' })]);
  });

  it('answers a worry said out loud', async () => {
    await talk();
    await tapMic();
    hear('my dad hits me');
    await act(async () => mockEar!.onEnd(false));
    expect(screen.getByTestId('worry')).toBeTruthy();
    expect(notes()).toEqual([expect.objectContaining({ kind: 'worry', said: 'my dad hits me' })]);
  });

  it('promises beside the button that the voice is never kept', async () => {
    await talk();
    expect(screen.getByTestId('voice-promise').textContent).toBe(voicePromise.beside);
    await tapMic();
    expect(screen.getByTestId('voice-promise').textContent).toBe(voicePromise.beside);
  });

  it('says whose microphone it is, and promises nothing for it, where the keyboard listens', async () => {
    mockMightHear = false;
    await talk();
    expect(screen.getByTestId('voice-promise').textContent).toBe(voicePromise.keyboard);
  });

  it('opens the keyboard, with its own microphone, where the device can’t listen', async () => {
    mockMightHear = false;
    const box = await talk();
    // In the tap itself: an iPhone opens its keyboard only then.
    fireEvent.click(await micButton());
    expect(document.activeElement).toBe(box);
    expect(screen.getByTestId('keyboard-mic')).toBeTruthy();
    expect(mockEar).toBeUndefined();
  });

  it('doesn’t ask what the browser can hear until the tap, and then may turn to the keyboard', async () => {
    mockHearing = 'unavailable';
    const box = await talk();
    expect(mockSupport).not.toHaveBeenCalled();
    await tapMic();
    expect(screen.getByTestId('keyboard-mic')).toBeTruthy();
    expect(document.activeElement).toBe(box);
  });

  it('turns to the keyboard when the microphone isn’t allowed', async () => {
    await talk();
    await tapMic();
    await act(async () => mockEar!.onEnd(true));
    expect(screen.getByTestId('keyboard-mic')).toBeTruthy();
    expect(screen.getByTestId('voice-promise').textContent).toBe(voicePromise.keyboard);
  });

  it('listens once its listener is downloaded', async () => {
    mockHearing = 'needs-download';
    await talk();
    await tapMic();
    expect(mockEar).toBeUndefined();
    await act(async () => mockDownloaded(true));
    expect(screen.getByRole('button', { name: /Listening/ })).toBeTruthy();
  });

  it('never listens after the child left during the download, even once they are back', async () => {
    mockHearing = 'needs-download';
    await talk();
    await tapMic();
    act(() => mockLeave());
    act(() => mockReturn());
    await act(async () => mockDownloaded(true));
    expect(mockEar).toBeUndefined();
    expect(await micButton()).toBeTruthy();
  });

  it('keeps what was said when another page opens', async () => {
    const box = await talk();
    await tapMic();
    hear('a sleepy bear');
    act(() => mockLeave());
    expect(box.value).toBe('a sleepy bear');
    expect(await micButton()).toBeTruthy();
  });

  it('stops once the box is full', async () => {
    await talk();
    await tapMic();
    hear('a very long dragon '.repeat(11));
    expect(screen.queryByRole('button', { name: /Listening/ })).toBeNull();
  });
});
