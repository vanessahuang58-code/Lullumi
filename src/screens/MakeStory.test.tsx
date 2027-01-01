import { DataProvider } from '@data-client/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';

import { artStyle } from '@/artStyles/catalog';
import { paintingPromise, promiseVersion, voicePromise } from '@/family/promise';
import type { Hearing, ListenHandlers } from '@/reading/listen';
import { forget, loadSaved, save } from '@/storage/device';
import { dayOf } from '@/family/days';
import { storyMaker } from '@/storyMaker/endpoints';
import { longMs, pauseMs, quietMs } from '@/storyMaker/StarterOffer';
import type { MadeStory } from '@/storyMaker/types';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { MakeStory } from './MakeStory';

// So these don't change when the real plans' numbers do.
let mockPlan: { most: number; welcomeThrough?: string } = { most: 3 };
jest.mock('@/storyMaker/plan', () => ({
  ...jest.requireActual<object>('@/storyMaker/plan'),
  storyPlan: () => mockPlan,
}));

const mockPush = jest.fn();
let mockParams: { type?: string } = {};

jest.mock('@/reading/speech', () => ({
  say: () => {},
  hush: () => {},
  hasDeviceVoice: async () => false,
}));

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

jest.mock('@/facts/load');

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useLocalSearchParams: () => mockParams,
  useRouter: () => ({ push: mockPush, setParams: () => {} }),
  useFocusEffect: (effect: () => void | (() => void)) =>
    jest.requireActual<typeof import('react')>('react').useEffect(() => {
      const leave = effect();
      const [leaveBefore, returnBefore] = [mockLeave, mockReturn];
      mockLeave = () => (leaveBefore(), leave?.());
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

/** The small print behind a star, opened with the keyboard and closed again. */
async function smallPrint(label: string) {
  const star = screen.getByRole('button', { name: label });
  act(() => star.focus());
  const words = (await screen.findByRole('tooltip')).textContent;
  act(() => star.blur());
  return words;
}
/** What the present by the button says, opened with a tap and closed with one elsewhere. */
async function presentNote() {
  const present = screen.getByRole('button', { name: 'About: your stories' });
  fireEvent.mouseEnter(present);
  fireEvent.focus(present);
  expect(screen.queryByRole('dialog')).toBeNull();
  fireEvent.click(present);
  const words = (await screen.findByRole('dialog', { name: 'About: your stories' })).textContent;
  expect(present.getAttribute('aria-expanded')).toBe('true');
  // It starts listening for taps elsewhere a moment after it opens.
  await act(() => new Promise((resolve) => setTimeout(resolve, 0)));
  fireEvent.pointerDown(document.body);
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  return words;
}
const expectVoiceNote = async (words: string) =>
  expect(await smallPrint('About: your voice')).toBe(words);

/** Ends an answered pop-up's fade, which no animation does by itself here. */
function fadeOut(popUp: HTMLElement) {
  for (let at: HTMLElement | null = popUp; at; at = at.parentElement) fireEvent.animationEnd(at);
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
      expect(await presentNote()).toContain('through March 4, then');
      cleanup();
      save('story-limit', { perDay: 1, day: '', made: 0 });
      await renderForm();
      expect(screen.queryByRole('button', { name: 'About: your stories' })).toBeNull();
    } finally {
      mockPlan = { most: 3 };
    }
  });

  it('offers the extra story a full sky brought, unless a grown-up’s pick leaves no room for it', async () => {
    save('streak', { extra: true });
    mockPlan = { most: 1 };
    try {
      save('story-limit', { perDay: null, day: '', made: 0 });
      await renderForm();
      expect(screen.getByTestId('extra-story').textContent).toContain('extra story');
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
      expect(screen.queryByTestId('extra-story')).toBeNull();
      cleanup();
      save('story-limit', { perDay: 1, day: '', made: 0 });
      await renderForm();
      expect(screen.queryByTestId('extra-story')).toBeNull();
    } finally {
      mockPlan = { most: 3 };
      forget('streak');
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
    fireEvent.click(screen.getByRole('button', { name: /surprise me/ }));
    await waitFor(() => expect(mockPush).toHaveBeenCalledTimes(1));
    make.mockRestore();
    expect(loadSaved('story-limit')).toMatchObject({ made: 3 });
  });

  it('rests until tomorrow when another tab made the last story', async () => {
    made(2);
    await renderForm();
    made(3);
    fireEvent.click(screen.getByRole('button', { name: /Make my story/ }));
    fireEvent.click(screen.getByRole('button', { name: /surprise me/ }));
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

describe('MakeStory true books', () => {
  beforeEach(() => {
    forget('story-limit');
    mockPush.mockClear();
    mockParams = { type: 'true' };
  });
  afterEach(() => {
    mockParams = {};
  });

  const renderTrue = async () => {
    render(
      <DataProvider>
        <ThemeRoot>
          <MakeStory />
        </ThemeRoot>
      </DataProvider>,
    );
    await screen.findByRole('radio', { name: 'Sharks' });
    return screen.getByPlaceholderText(/Sharks, the Moon/);
  };
  const isPicked = (name: string) =>
    screen.getByRole('radio', { name }).getAttribute('aria-checked') === 'true';

  it('makes a true book from what the child wonders about', async () => {
    const box = await renderTrue();
    const make = () => screen.getByRole('button', { name: /Make my true book/ });
    expect(make().getAttribute('aria-disabled')).toBe('true');
    fireEvent.change(box, { target: { value: 'how big is a whale?' } });
    expect(isPicked('Whales')).toBe(true);
    fireEvent.click(screen.getAllByRole('checkbox')[1]!);
    expect(screen.getAllByRole('checkbox')[1]!.getAttribute('aria-checked')).toBe('true');
    fireEvent.click(screen.getByRole('button', { name: /Make my true book/ }));
    await waitFor(() => expect(mockPush).toHaveBeenCalledTimes(1));
    const [{ params }] = mockPush.mock.calls[0] as [{ params: { story: string } }];
    expect(loadSaved(`made-story:${params.story}`)).toMatchObject({ kind: 'true' });
  });

  it('says so when it has no facts yet, and lets the child tap a topic', async () => {
    const box = await renderTrue();
    fireEvent.change(box, { target: { value: 'trains' } });
    expect(screen.getByText(/still learning about that/)).toBeTruthy();
    fireEvent.click(screen.getByRole('radio', { name: 'Volcanoes' }));
    expect(isPicked('Volcanoes')).toBe(true);
    fireEvent.click(screen.getAllByRole('checkbox')[0]!);
    fireEvent.change(box, { target: { value: 'volcanoes' } });
    expect(screen.getAllByRole('checkbox')[0]!.getAttribute('aria-checked')).toBe('true');
    fireEvent.change(box, { target: { value: 'penguins' } });
    expect(isPicked('Penguins')).toBe(true);
    fireEvent.click(screen.getByRole('radio', { name: 'Sharks' }));
    fireEvent.change(box, { target: { value: 'penguins!' } });
    expect(isPicked('Sharks')).toBe(true);
  });

  it('answers a worry kindly instead of making a true book', async () => {
    const box = await renderTrue();
    fireEvent.click(screen.getByRole('radio', { name: 'Sharks' }));
    fireEvent.change(box, { target: { value: 'my dad hits me' } });
    fireEvent.click(screen.getByRole('button', { name: /Make my true book/ }));
    expect(await screen.findByText(/please tell a grown-up you trust/)).toBeTruthy();
    expect(mockPush).not.toHaveBeenCalled();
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
    await expectVoiceNote(voicePromise.beside);
    await tapMic();
    await expectVoiceNote(voicePromise.beside);
  });

  it('says whose microphone it is, and promises nothing for it, where the keyboard listens', async () => {
    mockMightHear = false;
    await talk();
    await expectVoiceNote(voicePromise.keyboard);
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
    await act(async () => mockEar!.onEnd('blocked'));
    expect(screen.getByTestId('keyboard-mic')).toBeTruthy();
    await expectVoiceNote(voicePromise.keyboard);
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
    hear('a very long dragon '.repeat(16));
    expect(screen.queryByRole('button', { name: /Listening/ })).toBeNull();
  });
});

describe('MakeStory look picker', () => {
  beforeEach(() => {
    save('story-limit', { perDay: 3, day: dayOf(new Date()), made: 0 });
    mockPush.mockClear();
  });

  const makeWith = async (pick?: (cards: HTMLElement[]) => HTMLElement) => {
    const make = jest.spyOn(storyMaker, 'make').mockResolvedValue({
      story: { title: 'The owl' } as MadeStory['story'],
      kind: 'bedtime',
      heard: [],
      friends: [],
      entry: { keys: [], combo: 'owl' },
    });
    const box = await renderForm();
    fireEvent.change(box, { target: { value: 'a sleepy owl counts the stars' } });
    fireEvent.click(screen.getByRole('radio', { name: /Bedtime adventure/ }));
    const cards = await waitFor(() => {
      const found = within(screen.getByTestId('style-picks')).getAllByRole('radio');
      expect(found).toHaveLength(12);
      return found;
    });
    const chosen = pick?.(cards);
    if (chosen) fireEvent.click(chosen);
    fireEvent.click(screen.getByRole('button', { name: /Make my story/ }));
    await waitFor(() => expect(mockPush).toHaveBeenCalledTimes(1));
    make.mockRestore();
    const { story } = (mockPush.mock.calls[0]?.[0] as { params: { story: string } }).params;
    return { cards, saved: loadSaved<{ pictureStyle?: number }>(`made-story:${story}`) };
  };

  it('saves the picked look with the story', async () => {
    const { cards, saved } = await makeWith((c) => c[3] as HTMLElement);
    expect(saved?.pictureStyle).toBe(Number(cards[3]?.dataset.testid?.replace('style-', '')));
  });

  it('uses the best fit when nothing is picked', async () => {
    const { cards, saved } = await makeWith();
    expect(saved?.pictureStyle).toBe(Number(cards[0]?.dataset.testid?.replace('style-', '')));
  });

  it('shows other looks for the next story', async () => {
    const { cards } = await makeWith();
    const first = cards.map((c) => c.dataset.testid);
    cleanup();
    mockPush.mockClear();
    const { cards: next } = await makeWith();
    expect(next.filter((c) => first.includes(c.dataset.testid))).toEqual([]);
  });

  it('only shows looks that have a picture', async () => {
    await renderForm();
    fireEvent.click(screen.getByRole('button', { name: /See more styles/ }));
    const shown = screen.getAllByTestId(/^style-\d+$/);
    const pictures = screen.getAllByRole('button', { name: /^See the .* picture big$/ });
    expect(pictures).toHaveLength(shown.length);
  });

  it('picks the kind of story for "Surprise me"', async () => {
    const make = jest.spyOn(storyMaker, 'make').mockRejectedValue(new Error('enough'));
    jest.spyOn(console, 'warn').mockImplementation(() => {});
    const box = await renderForm();
    fireEvent.click(screen.getByRole('radio', { name: /Surprise me/ }));
    for (const [idea, kinds] of [
      ['a puppy finds a treasure', ['silly', 'mystery', 'teamwork', 'galaxy']],
      ['a sleepy owl at bedtime', ['bedtime']],
    ] as const) {
      make.mockClear();
      fireEvent.change(box, { target: { value: idea } });
      fireEvent.click(screen.getByRole('button', { name: /Make my story/ }));
      await waitFor(() => expect(make).toHaveBeenCalledTimes(1));
      expect(kinds).toContain(make.mock.calls[0]?.[0].kind);
      await waitFor(() => expect(screen.getByTestId('make-failed')).toBeTruthy());
    }
    make.mockRestore();
  });

  it('keeps a pick from See more in sight', async () => {
    await renderForm();
    fireEvent.click(screen.getByRole('button', { name: /See more styles/ }));
    const extra = within(screen.getByTestId('more-styles')).getAllByRole('radio')[5] as HTMLElement;
    const id = extra.dataset.testid;
    fireEvent.click(extra);
    fireEvent.click(screen.getByRole('button', { name: /Show fewer/ }));
    const row = within(screen.getByTestId('style-picks')).getAllByRole('radio');
    expect(row).toHaveLength(13);
    expect(row[12]?.dataset.testid).toBe(id);
    expect(row[12]?.getAttribute('aria-checked')).toBe('true');
  });

  it('gives a story that turned out bedtime a calm style, whatever was picked', async () => {
    const make = jest.spyOn(storyMaker, 'make').mockResolvedValue({
      story: { title: 'One last snack', mood: 'bedtime' } as MadeStory['story'],
      kind: 'bedtime',
      heard: [],
      friends: [],
      entry: { keys: [], combo: 'snack' },
    });
    const box = await renderForm();
    fireEvent.change(box, { target: { value: 'a puppy finds a treasure' } });
    const day = await waitFor(() => {
      const found = within(screen.getByTestId('style-picks'))
        .getAllByRole('radio')
        .find((c) => artStyle(Number(c.dataset.testid?.replace('style-', '')))?.when === 'day');
      expect(found).toBeTruthy();
      return found as HTMLElement;
    });
    fireEvent.click(day);
    fireEvent.click(screen.getByRole('button', { name: /Make my story/ }));
    await waitFor(() => expect(mockPush).toHaveBeenCalledTimes(1));
    make.mockRestore();
    const { story } = (mockPush.mock.calls[0]?.[0] as { params: { story: string } }).params;
    const saved = loadSaved<{ pictureStyle?: number }>(`made-story:${story}`);
    expect(artStyle(saved?.pictureStyle ?? 0)?.when).not.toBe('day');
  });

  it('shows the other styles behind See more', async () => {
    await renderForm();
    fireEvent.click(screen.getByRole('button', { name: /See more styles/ }));
    const more = screen.getByTestId('more-styles');
    const all = within(more).getAllByRole('radio').length;
    fireEvent.change(within(more).getByLabelText('Search styles'), { target: { value: 'crayon' } });
    const found = within(more).getAllByRole('radio');
    expect(found.length).toBeGreaterThan(0);
    expect(found.length).toBeLessThan(all);
    // Either spelling finds the same styles, the best fits above included.
    fireEvent.change(within(more).getByLabelText('Search styles'), {
      target: { value: 'watercolor' },
    });
    const us = within(more).getAllByRole('radio').length;
    fireEvent.change(within(more).getByLabelText('Search styles'), {
      target: { value: 'watercolour' },
    });
    expect(within(more).getAllByRole('radio').length).toBe(us);
    expect(us).toBeGreaterThan(0);
  });

  it('shows a style picture big without picking it', async () => {
    await renderForm();
    const row = screen.getByTestId('style-picks');
    const zoom = within(row).getAllByRole('button', { name: /picture big/ })[0] as HTMLElement;
    fireEvent.click(zoom);
    expect(await screen.findByRole('button', { name: 'Close' })).toBeTruthy();
    expect(
      within(row)
        .getAllByRole('radio')
        .some((r) => r.getAttribute('aria-checked') === 'true'),
    ).toBe(false);
  });
});

describe('MakeStory story starters', () => {
  beforeEach(() => {
    save('story-limit', { perDay: null, day: '', made: 0 });
    mockPush.mockClear();
  });
  const shown = () => screen.getByTestId('spark').textContent;
  const button = (name: RegExp) => screen.getByRole('button', { name });
  const tab = (name: RegExp) => screen.getByRole('radio', { name });

  it('gives a little idea to build on, and five more at most, all kept to compare', async () => {
    await renderForm();
    fireEvent.click(tab(/Story starter/));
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
    fireEvent.click(tab(/Made-up story/));
    expect(screen.queryByTestId('spark')).toBeNull();
    fireEvent.click(tab(/Story starter/));
    expect(shown()).toBe(last);
  });

  it('gives one of the kind picked since the last starter', async () => {
    await renderForm();
    for (const kind of ['Little mystery', 'Bedtime adventure', 'Big galaxy adventure']) {
      fireEvent.click(screen.getByRole('radio', { name: new RegExp(kind) }));
      const before = screen.queryByTestId('spark');
      expect(before).toBeNull();
      fireEvent.click(tab(/Story starter/));
      fireEvent.click(tab(/Made-up story/));
    }
    // The first came free; each new kind used a try.
    fireEvent.click(tab(/Story starter/));
    expect(button(/Try another one \(3 left\)/)).toBeTruthy();
  });

  it('makes the book as long as picked, and keeps the pick', async () => {
    await renderForm();
    const length = (name: RegExp) => screen.getByRole('radio', { name });
    expect(length(/Short, 8 to 10 pages/).getAttribute('aria-checked')).toBe('true');
    const long = length(/Long, 14 to 18 pages/);
    fireEvent.click(long);
    await waitFor(() => expect(long.getAttribute('aria-checked')).toBe('true'));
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
      fireEvent.click(tab(/Story starter/));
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

it('empties the idea box in one tap, and brings the idea back after a slip', async () => {
  save('story-limit', { perDay: null, day: '', made: 0 });
  const box = (await renderForm()) as HTMLTextAreaElement;
  expect(screen.queryByRole('button', { name: 'Clear my idea' })).toBeNull();
  fireEvent.change(box, { target: { value: 'a sleepy bear' } });
  fireEvent.click(screen.getByRole('button', { name: 'Clear my idea' }));
  expect(box.value).toBe('');
  fireEvent.click(screen.getByRole('button', { name: /Bring it back/ }));
  expect(box.value).toBe('a sleepy bear');
});

describe('MakeStory on the first visits', () => {
  beforeEach(() => {
    forget('story-maker-visits');
    save('story-limit', { perDay: null, day: '', made: 0 });
  });
  afterEach(() => {
    jest.useRealTimers();
  });
  const offer = () => screen.queryByTestId('starter-offer');
  const wait = (ms: number) =>
    act(async () => {
      jest.advanceTimersByTime(ms);
    });

  /** The form, quiet from now on. */
  async function visit() {
    await renderForm();
    jest.useFakeTimers();
    // Starts the clock again, on the test's time.
    fireEvent.pointerDown(document.body);
  }

  it('offers a story starter after 30 quiet seconds, and opens its tab', async () => {
    await visit();
    await wait(29_000);
    fireEvent.pointerDown(document.body);
    await wait(29_000);
    expect(offer()).toBeNull();
    await wait(1_000);
    fireEvent.click(within(offer()!).getByRole('button', { name: /Yes, please/ }));
    expect(screen.getByTestId('spark')).toBeTruthy();
  });

  it('asks a child who taps around for a minute, once they pause', async () => {
    await visit();
    for (let t = 0; t < longMs + 10_000; t += 2_000) {
      await wait(2_000);
      expect(offer()).toBeNull();
      fireEvent.pointerDown(document.body);
    }
    await wait(pauseMs);
    expect(offer()).toBeTruthy();
  });

  it('stays away after a no, and once an idea is begun', async () => {
    await visit();
    await wait(quietMs);
    fireEvent.click(within(offer()!).getByRole('button', { name: /No, thanks/ }));
    fadeOut(offer()!);
    expect(offer()).toBeNull();
    await wait(quietMs * 3);
    expect(offer()).toBeNull();
    jest.useRealTimers();
    cleanup();
    forget('story-maker-visits');

    const box = await renderForm();
    jest.useFakeTimers();
    fireEvent.change(box, { target: { value: 'a dragon' } });
    await wait(quietMs * 3);
    expect(offer()).toBeNull();
  });

  it('asks only on the first two visits', async () => {
    save('story-maker-visits', 2);
    await visit();
    await wait(quietMs * 2);
    expect(offer()).toBeNull();
  });
});

describe('MakeStory with nothing typed', () => {
  let make: jest.SpiedFunction<typeof storyMaker.make>;
  beforeEach(() => {
    mockPush.mockClear();
    make = jest.spyOn(storyMaker, 'make').mockResolvedValue({
      story: { title: 'The Kite' } as MadeStory['story'],
      kind: 'silly',
      heard: [],
      friends: [],
      entry: { keys: [], combo: 'kite' },
    });
    save('story-limit', { perDay: null, day: '', made: 0 });
  });
  afterEach(() => make.mockRestore());
  const offer = () => screen.queryByTestId('surprise-offer');
  const answer = (name: RegExp) => fireEvent.click(within(offer()!).getByRole('button', { name }));
  const makeIt = () => fireEvent.click(screen.getByRole('button', { name: /Make my story/ }));

  it('asks before making a surprise story, and goes back without one', async () => {
    const box = await renderForm();
    fireEvent.change(box, { target: { value: '   ' } });
    makeIt();
    expect(offer()?.textContent).toMatch(/You didn’t type anything/);
    answer(/Go back/);
    fadeOut(offer()!);
    expect(offer()).toBeNull();
    expect(make).not.toHaveBeenCalled();

    makeIt();
    answer(/surprise me/);
    await waitFor(() => expect(mockPush).toHaveBeenCalledTimes(1));
  });

  it('asks nothing once there is an idea', async () => {
    const box = await renderForm();
    fireEvent.change(box, { target: { value: 'a sleepy bear' } });
    makeIt();
    expect(offer()).toBeNull();
    await waitFor(() => expect(mockPush).toHaveBeenCalledTimes(1));
  });
});

it('tells about painting only where stories are painted: once a grown-up agreed', async () => {
  save('story-limit', { perDay: null, day: '', made: 0 });
  forget('family');
  await renderForm();
  expect(document.body.textContent).not.toContain(paintingPromise.beside);
  expect(screen.queryByRole('button', { name: 'About: your stories' })).toBeNull();
  cleanup();
  save('family', { consentedAt: '2026-12-29T10:00:00Z', consentVersion: promiseVersion });
  await renderForm();
  expect(await presentNote()).toBe(paintingPromise.beside);
  forget('family');
});
