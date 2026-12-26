import { DataProvider } from '@data-client/react';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';

import { artStyle } from '@/artStyles/catalog';
import { forget, loadSaved, save } from '@/storage/device';
import { dayOf } from '@/storyMaker/dailyLimit';
import { storyMaker } from '@/storyMaker/endpoints';
import type { MadeStory } from '@/storyMaker/types';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { MakeStory } from './MakeStory';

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
