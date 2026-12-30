import { DataProvider } from '@data-client/react';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react';

import * as Speech from 'expo-speech';

import { meanings } from '@/reading/meanings';
import { loadSaved, save } from '@/storage/device';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { Play } from './Play';

jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(async () => {}),
  getAvailableVoicesAsync: jest.fn(async () => [
    { identifier: 'here', name: 'Here', language: 'en-US', localService: true },
  ]),
}));
jest.mock('expo-audio', () => ({
  createAudioPlayer: () => ({ play: jest.fn(), seekTo: jest.fn(async () => {}) }),
}));
jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
  useLocalSearchParams: () => ({ game: 'meaning-match' }),
  useFocusEffect: (effect: () => () => void) =>
    jest.requireActual<typeof import('react')>('react').useEffect(effect, [effect]),
}));

function renderPlay() {
  return render(
    <DataProvider>
      <ThemeRoot>
        <Play />
      </ThemeRoot>
    </DataProvider>,
  );
}

/** The word on screen and its meaning. */
async function currentWord() {
  const label = (await screen.findByRole('button', { name: /^Hear / })).getAttribute('aria-label')!;
  const word = label.replace(/^Hear /, '');
  return { word, meaning: meanings[word]! };
}

function pickWrong(right: string) {
  const wrong = screen
    .getAllByRole('button')
    .find(
      (button) =>
        Object.values(meanings).includes(button.textContent ?? '') && button.textContent !== right,
    )!;
  fireEvent.click(wrong);
}

const stars = () => loadSaved<{ stars: number }>('arcade')?.stars;

describe('Meaning Match', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.useFakeTimers();
    jest.mocked(Speech.speak).mockClear();
    save('arcade', { grade: 5, stars: 2 });
  });

  it('dings for each right meaning and adds the stars when the round ends', async () => {
    renderPlay();
    for (let question = 0; question < 5; question++) {
      fireEvent.click(screen.getByText((await currentWord()).meaning));
      act(() => jest.advanceTimersByTime(2000));
    }
    expect(await screen.findByText('You won 5 stars!')).toBeTruthy();
    expect(stars()).toBe(7);
  });

  it('gives no star after two misses, and offers "Next one" so nobody gets stuck', async () => {
    renderPlay();
    const { meaning } = await currentWord();
    pickWrong(meaning);
    expect(screen.queryByText(/Next one/)).toBeNull();
    pickWrong(meaning);
    expect(screen.getByText(/Next one/)).toBeTruthy();
    fireEvent.click(screen.getByText(meaning));
    act(() => jest.advanceTimersByTime(2000));
    for (let question = 1; question < 5; question++) {
      fireEvent.click(screen.getByText((await currentWord()).meaning));
      act(() => jest.advanceTimersByTime(2000));
    }
    expect(await screen.findByText('You won 4 stars!')).toBeTruthy();
  });

  it('talks only when the child taps a speaker', async () => {
    renderPlay();
    const { meaning } = await currentWord();
    expect(Speech.speak).not.toHaveBeenCalled();
    fireEvent.click(
      screen.getByRole('button', { name: 'Read it to me: What does this word mean? Pick one!' }),
    );
    expect(Speech.speak).toHaveBeenLastCalledWith(
      'What does this word mean? Pick one!',
      expect.anything(),
    );
    fireEvent.click(screen.getByRole('button', { name: `Read it to me: ${meaning}` }));
    expect(Speech.speak).toHaveBeenLastCalledWith(meaning, expect.anything());
  });

  it('ignores taps during the cheer', async () => {
    renderPlay();
    const { meaning } = await currentWord();
    fireEvent.click(screen.getByText(meaning));
    pickWrong(meaning);
    expect(screen.queryByText(/Try another/)).toBeNull();
  });

  it('keeps the stars when the child leaves during the last cheer', async () => {
    const page = renderPlay();
    for (let question = 0; question < 4; question++) {
      fireEvent.click(screen.getByText((await currentWord()).meaning));
      act(() => jest.advanceTimersByTime(2000));
    }
    fireEvent.click(screen.getByText((await currentWord()).meaning));
    page.unmount();
    expect(stars()).toBe(7);
  });
});
