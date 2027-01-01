import { DataProvider } from '@data-client/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';

import { forget, save } from '@/storage/device';
import { moodsOf, stories } from '@/stories/catalog';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { FindBook } from './FindBook';

const mockRouter = { canGoBack: jest.fn(() => false), back: jest.fn(), replace: jest.fn() };
jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useRouter: () => mockRouter,
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
}));

let mockLocked = (_book: string) => false;
jest.mock('@/stories/useLocked', () => ({ useLocked: () => mockLocked }));

let mockSignedIn = false;
jest.mock('@/account/session', () => {
  const real = jest.requireActual<typeof import('@/account/session')>('@/account/session');
  return {
    ...real,
    getAccount: real.getAccount.extend({
      fetch: async () => ({ id: 'account', signedIn: mockSignedIn }) as never,
    }),
  };
});

async function openFinder() {
  render(
    <DataProvider>
      <ThemeRoot>
        <FindBook />
      </ThemeRoot>
    </DataProvider>,
  );
  await act(async () => {
    await jest.advanceTimersByTimeAsync(50);
  });
}

async function pick(answer: string) {
  fireEvent.click(screen.getByRole('radio', { name: answer }));
  await act(async () => {
    await jest.advanceTimersByTimeAsync(1000);
  });
}

const question = () => screen.getByRole('heading', { level: 1 }).textContent;
const found = () =>
  screen.getAllByRole('link', { name: /^Open / }).map((link) => link.getAttribute('aria-label'));

describe('FindBook', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    save('mode-settings', { choice: 'day' });
    mockSignedIn = false;
    mockLocked = () => false;
    mockRouter.replace.mockClear();
  });
  afterEach(() => {
    cleanup();
    jest.useRealTimers();
    forget('mode-settings');
  });

  it('asks three questions, then shows three books that fit and how long they are', async () => {
    await openFinder();
    expect(question()).toBe('How should your book feel?');
    await pick('Silly');
    expect(question()).toBe('Who should be in it?');
    await pick('Robots');
    expect(question()).toBe('Short or long?');
    await pick('Short');
    expect(question()).toBe('I found these for you!');
    const names = found();
    expect(names).toHaveLength(3);
    for (const name of names)
      expect(Number(name?.match(/(\d+) pages$/)?.[1])).toBeLessThanOrEqual(12);
  });

  it('shows three other books on "Show me more"', async () => {
    await openFinder();
    fireEvent.click(screen.getByRole('button', { name: /Surprise me/ }));
    const first = found();
    fireEvent.click(screen.getByRole('button', { name: /Show me more/ }));
    const more = found();
    expect(more).toHaveLength(3);
    expect(more.some((name) => first.includes(name))).toBe(false);
  });

  it('goes back to the last question with its answer still picked', async () => {
    await openFinder();
    await pick('Cozy');
    fireEvent.click(screen.getByRole('button', { name: 'Go back' }));
    expect(question()).toBe('How should your book feel?');
    expect(screen.getByRole('radio', { name: 'Cozy' }).getAttribute('aria-checked')).toBe('true');
  });

  it('asks a signed-in family two questions at bedtime and finds only bedtime books', async () => {
    save('mode-settings', { choice: 'night' });
    mockSignedIn = true;
    await openFinder();
    expect(question()).toBe('Who should be in it?');
    fireEvent.click(screen.getByRole('button', { name: /Surprise me/ }));
    const awake = stories
      .filter((story) => moodsOf(story).includes('bedtime'))
      .map(({ title, pages }) => `Open ${title}, ${pages} pages`);
    for (const name of found()) expect(awake).toContain(name);
  });

  it.each(['Who should be in it?', 'Short or long?', 'I found these for you!'])(
    'starts over with the bedtime books when bedtime comes at "%s"',
    async (reached) => {
      jest.setSystemTime(new Date(2027, 0, 1, 17, 50));
      save('mode-settings', { choice: 'auto' });
      mockSignedIn = true;
      await openFinder();
      for (const answer of ['Silly', 'Robots', 'Short'])
        if (question() !== reached) await pick(answer);
      expect(question()).toBe(reached);

      await act(async () => {
        await jest.advanceTimersByTimeAsync(15 * 60_000);
      });
      expect(question()).toBe('Who should be in it?');
      expect(screen.getByRole('img', { name: 'Question 1 of 2' })).toBeTruthy();
    },
  );

  it('leaves out the books this child finds locked', async () => {
    const open = stories.slice(0, 3);
    mockLocked = (book) => !open.some(({ id }) => id === book);
    await openFinder();
    fireEvent.click(screen.getByRole('button', { name: /Surprise me/ }));
    expect(found().sort()).toEqual(
      open.map(({ title, pages }) => `Open ${title}, ${pages} pages`).sort(),
    );
  });

  it('closes to the dashboard when it was the first page opened', async () => {
    await openFinder();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(mockRouter.replace).toHaveBeenCalledWith('/dashboard');
  });
});
