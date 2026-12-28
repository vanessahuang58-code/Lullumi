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

  it('asks nothing before the second book', async () => {
    save('vocab', { ...fresh, booksRead: 1 });
    renderIt();
    await act(async () => {});
    expect(screen.queryByText('How did that book feel?')).toBeNull();
  });

  it('after two books, the first answer moves the level and adds practice words', async () => {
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
