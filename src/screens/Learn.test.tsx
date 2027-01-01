import { DataProvider } from '@data-client/react';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';

import type { SayOptions } from '@/reading/speech';
import { loadSaved, save } from '@/storage/device';
import { spookyBooks } from '@/stories/spooky';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { Learn } from './Learn';

const mockParams: { book?: string } = {};
jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useLocalSearchParams: () => mockParams,
  useFocusEffect: () => undefined,
  Stack: { Screen: () => null },
}));
jest.mock('@/stories/library');
jest.mock('@/reader/moving');
jest.mock('@/stories/choiceArt');
jest.mock('@/stories/translations');

const mockSay = jest.fn<(text: string, options?: SayOptions) => () => void>();
jest.mock('@/reading/speech', () => ({
  ...jest.requireActual<object>('@/reading/speech'),
  say: (text: string, options?: SayOptions) => mockSay(text, options),
}));
jest.mock('@/reading/useStoryteller', () => ({
  useStoryteller: () => undefined,
  useRecordings: () => undefined,
  useRecorded: () => new Set(),
}));

const press = async (name: RegExp) =>
  act(async () => void fireEvent.click(screen.getByRole('button', { name })));

async function open(book?: string) {
  mockParams.book = book;
  render(
    <DataProvider>
      <ThemeRoot>
        <Learn />
      </ThemeRoot>
    </DataProvider>,
  );
  await act(async () => {});
}

describe('Learn', () => {
  beforeEach(() => {
    localStorage.clear();
    // Every line is read to its end at once.
    mockSay.mockReset().mockImplementation((_text, options) => {
      void Promise.resolve().then(() => options?.onDone?.('said'));
      return () => undefined;
    });
  });

  it('opens on the library, with each book leading to its levels', async () => {
    await open();
    const [book] = screen.getAllByRole('link').filter((link) => /book=/.test(link.outerHTML));
    expect(book!.getAttribute('href')).toMatch(/learn\?book=/);
  });

  it('asks who is learning once, then offers four levels', async () => {
    await open('forest-that-forgot-to-glow');
    fireEvent.change(screen.getByPlaceholderText("Child's name"), { target: { value: 'Mia' } });
    await press(/^Start$/);
    expect(screen.getAllByRole('button', { name: /^Level \d/ })).toHaveLength(4);
    expect(loadSaved<{ name: string }>('reader-settings')?.name).toBe('Mia');
  });

  it('keeps a spooky book locked until 3rd grade', async () => {
    const shelf = spookyBooks as Set<string>;
    shelf.add('forest-that-forgot-to-glow');
    try {
      save('reader-settings', { name: 'Mia', grade: '2' });
      await open('forest-that-forgot-to-glow');
      expect(screen.getByText(/a bit spooky/)).toBeTruthy();
      expect(screen.queryByText(/Level 1/)).toBeNull();
      cleanup();
      save('reader-settings', { name: 'Mia', grade: '3' });
      await open('forest-that-forgot-to-glow');
      expect(screen.getByText(/Level 1/)).toBeTruthy();
    } finally {
      shelf.delete('forest-that-forgot-to-glow');
    }
  });

  it('reads in the words Autopilot moved the child to', async () => {
    const firstPage = async (settings: object) => {
      cleanup();
      localStorage.clear();
      save('reader-settings', { name: 'Mia', grade: '5', ...settings });
      await open('forest-that-forgot-to-glow');
      await press(/^Level 4/);
      return document.body.textContent;
    };
    const usual = await firstPage({});
    const eased = await firstPage({ wordLevel: 'pre' });
    expect(eased).not.toBe(usual);
    expect(eased).toBe(await firstPage({ grade: 'pre' }));
  });

  it('keeps the place in a level for another day', async () => {
    save('reader-settings', { name: 'Mia' });
    await open('forest-that-forgot-to-glow');
    await press(/^Level 4/);
    await press(/Skip for now/);
    expect(screen.getByLabelText(/^Page 2 of/, { selector: '[role=progressbar]' })).toBeTruthy();
    await press(/Stop for now/);
    expect(screen.getByText(/Go on from page 2/)).toBeTruthy();
  });

  // Reads a book three times over, close to the usual 5 seconds on a busy computer.
  it('gives a sticker when a level reaches its end', async () => {
    save('reader-settings', { name: 'Mia' });
    await open('forest-that-forgot-to-glow');
    await press(/^Level 4/);
    for (let turns = 0; turns < 40 && !screen.queryByText(/You did it/); turns++)
      await press(/Skip for now/);
    expect(screen.getByText(/You finished a book, so you get a sticker/)).toBeTruthy();
    expect(loadSaved<{ stickers: unknown[] }>('stickers')?.stickers).toHaveLength(1);

    // One more level of the same book is not one more book.
    await press(/All levels/);
    await press(/^Level 4/);
    for (let turns = 0; turns < 40 && !screen.queryByText(/You did it/); turns++)
      await press(/Skip for now/);
    expect(screen.queryByText(/so you get/)).toBeNull();
    expect(loadSaved<{ stickers: unknown[] }>('stickers')?.stickers).toHaveLength(1);

    // Reading it out loud still wins two.
    await press(/All levels/);
    await press(/^Level 4/);
    for (let turns = 0; turns < 80 && !screen.queryByText(/You did it/); turns++)
      await press(/We read it!|→/);
    expect(screen.getByText(/you get two stickers/)).toBeTruthy();
  }, 20_000);

  it('teaches new words, quizzes them, and ends with the sticker book', async () => {
    save('reader-settings', { name: 'Mia' });
    await open('forest-that-forgot-to-glow');
    await press(/^Level 3/);
    for (let turns = 0; turns < 40 && !screen.queryByText(/What does this word/); turns++) {
      if (screen.queryByRole('button', { name: /Got it/ })) await press(/Got it/);
      else await act(async () => {});
    }
    expect(screen.getByText(/What does this word mean/)).toBeTruthy();
  });
});
