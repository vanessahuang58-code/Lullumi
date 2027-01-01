import { DataProvider } from '@data-client/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { cleanup, render, screen } from '@testing-library/react';

import { save } from '@/storage/device';
import { allStories } from '@/stories/catalog';
import { spookyBooks } from '@/stories/spooky';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { WordStars } from './WordStars';

jest.mock('@/stories/library');

jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(async () => {}),
  getAvailableVoicesAsync: jest.fn(async () => [
    { identifier: 'here', name: 'Here', language: 'en-US', localService: true },
  ]),
}));

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
}));

function renderWordStars() {
  render(
    <DataProvider>
      <ThemeRoot>
        <WordStars />
      </ThemeRoot>
    </DataProvider>,
  );
}

describe('WordStars', () => {
  /** The book a test makes spooky. */
  let spooky = '';
  beforeEach(() => localStorage.clear());
  afterEach(() => {
    (spookyBooks as Set<string>).delete(spooky);
  });

  it('says how to save a word when there are none yet', async () => {
    renderWordStars();
    expect(await screen.findByText(/then tap the star/)).toBeTruthy();
  });

  it('shows each saved word and the books to meet it again', async () => {
    save('word-bank', {
      words: [
        { word: 'lantern', met: 2 },
        { word: 'giant', met: 5 },
      ],
    });
    renderWordStars();
    expect(await screen.findByRole('button', { name: 'Hear lantern' })).toBeTruthy();
    expect(screen.getByText('●●○○○')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Hear giant, you know it' })).toBeTruthy();
    const again = await screen.findAllByText(/^📖 .+ · ⭐ (lantern|giant)/);
    expect(again.length).toBeGreaterThan(0);
  });

  it('leaves out a book that is locked for this child', async () => {
    save('word-bank', { words: [{ word: 'lantern', met: 2 }] });
    renderWordStars();
    const titles = (await screen.findAllByText(/^📖 .+ · ⭐ lantern/)).map((e) => e.textContent!);
    const story = allStories.find(({ title }) => titles[0]!.startsWith(`📖 ${title} ·`))!;
    cleanup();
    spooky = story.id;
    (spookyBooks as Set<string>).add(spooky);
    renderWordStars();
    const left = (await screen.findAllByText(/^📖 .+ · ⭐ lantern/)).map((e) => e.textContent);
    expect(left).not.toContain(titles[0]);
  });
});
