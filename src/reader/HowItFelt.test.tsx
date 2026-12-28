import { DataProvider } from '@data-client/react';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { Suspense } from 'react';

import { meetPage, type VocabValues } from '@/reading/vocab';
import { loadSaved, save } from '@/storage/device';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { HowItFelt } from './HowItFelt';

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  Link: ({ children }: { children: unknown }) => children,
}));

const fresh: VocabValues = { met: [], booksRead: 0, askedAt: 0, level: null, wins: 0 };

function renderIt() {
  return render(
    <DataProvider>
      <ThemeRoot>
        <Suspense fallback={null}>
          <HowItFelt />
        </Suspense>
      </ThemeRoot>
    </DataProvider>,
  );
}

describe('HowItFelt', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('asks nothing before a book is finished', async () => {
    save('vocab', fresh);
    renderIt();
    await act(async () => {});
    expect(screen.queryByText('How was that book?')).toBeNull();
  });

  it('grows the words after three easy books, and not with Autopilot off', async () => {
    async function easyBook() {
      const vocab = loadSaved<VocabValues>('vocab')!;
      save('vocab', { ...vocab, booksRead: vocab.booksRead + 1 });
      const { unmount } = renderIt();
      fireEvent.click(await screen.findByRole('button', { name: 'Easy' }));
      await act(async () => {});
      unmount();
    }
    save('vocab', fresh);
    save('reader-settings', { name: 'Mia', grade: '1' });
    for (let book = 0; book < 3; book++) await easyBook();
    expect(loadSaved('reader-settings')).toMatchObject({ grade: '1', wordLevel: '2' });
    save('reader-settings', { name: 'Mia', grade: '1', autopilot: false });
    for (let book = 0; book < 3; book++) await easyBook();
    expect(loadSaved('reader-settings')).toEqual({ name: 'Mia', grade: '1', autopilot: false });
  });

  it('the first answer moves the level and adds practice words', async () => {
    const read = meetPage(fresh, 'The gentle rabbit hid a lantern in the garden by the meadow.');
    save('vocab', { ...read, booksRead: 2 });
    save('arcade', { grade: 2, stars: 0 });
    renderIt();
    fireEvent.click(await screen.findByRole('button', { name: 'Easy' }));
    await act(async () => {});
    const vocab = loadSaved<VocabValues>('vocab')!;
    expect(vocab.askedAt).toBe(2);
    expect(vocab.level).toBe(3);
    const bank = loadSaved<{ words: { word: string }[] }>('word-bank')!.words;
    expect(bank.length).toBeGreaterThan(0);
    expect(await screen.findByText(/Lumi picked \d+ words/)).toBeTruthy();
  });
});
