import { DataProvider } from '@data-client/react';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';

import { meaningsByGrade } from '@/games/content';
import { loadSaved, save } from '@/storage/device';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { Arcade } from './Arcade';
import { Play } from './Play';

jest.mock('expo-speech', () => ({ speak: jest.fn(), stop: jest.fn(async () => {}) }));
jest.mock('expo-audio', () => ({
  createAudioPlayer: () => ({ play: jest.fn(), seekTo: jest.fn(async () => {}) }),
}));

const mockGame = 'meaning-match';
jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
  useLocalSearchParams: () => ({ game: mockGame }),
}));

function renderIn(children: ReactNode) {
  render(
    <DataProvider>
      <ThemeRoot>{children}</ThemeRoot>
    </DataProvider>,
  );
}

describe('Arcade', () => {
  beforeEach(() => localStorage.clear());

  it('shows the games for the picked grade', async () => {
    renderIn(<Arcade />);
    expect(await screen.findByText('Sound Pop')).toBeTruthy();
    expect(screen.queryByText('Meaning Match')).toBeNull();
    fireEvent.click(screen.getByRole('radio', { name: 'Grade 4' }));
    expect(await screen.findByText('Meaning Match')).toBeTruthy();
    expect(screen.queryByText('Sound Pop')).toBeNull();
    expect(loadSaved<{ grade: number }>('arcade')?.grade).toBe(4);
  });
});

describe('Meaning Match', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.useFakeTimers();
  });

  it('dings for the right meaning and adds the stars when the round ends', async () => {
    save('arcade', { grade: 5, stars: 2 });
    renderIn(<Play />);
    for (let question = 0; question < 5; question++) {
      const word = (await screen.findByRole('button', { name: /^Hear / })).getAttribute(
        'aria-label',
      )!;
      const meaning = meaningsByGrade[5].find((pair) => `Hear ${pair.word}` === word)!.meaning;
      fireEvent.click(screen.getByText(meaning));
      act(() => jest.advanceTimersByTime(2000));
    }
    expect(await screen.findByText('You won 5 stars!')).toBeTruthy();
    expect(loadSaved<{ stars: number }>('arcade')?.stars).toBe(7);
  });
});
