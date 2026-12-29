import { DataProvider } from '@data-client/react';
import { afterEach, describe, expect, it, jest } from '@jest/globals';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';

import { dayOf } from '@/family/days';
import { savedBook } from '@/stickers/stickers';
import { save } from '@/storage/device';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { savedStreak } from './streak';
import { StreakShelf } from './StreakShelf';

let mockOn = true;
jest.mock('@/streak/streakOn', () => ({
  get streakOn() {
    return mockOn;
  },
}));
let mockSignedIn = true;
jest.mock('@/account/useSignedIn', () => ({ useSignedIn: () => mockSignedIn }));
let mockMode = 'day';
jest.mock('@/modes/useMode', () => ({
  ...jest.requireActual<object>('@/modes/useMode'),
  useTimeOfDay: () => ({ mode: mockMode }),
}));

async function show(streak: object) {
  save('streak', streak);
  render(
    <DataProvider>
      <ThemeRoot>
        <StreakShelf />
      </ThemeRoot>
    </DataProvider>,
  );
  await act(async () => {});
}
const today = () => dayOf(new Date());

afterEach(() => {
  mockOn = true;
  mockSignedIn = true;
  mockMode = 'day';
  save('streak', {});
  save('stickers', {});
});

describe('StreakShelf', () => {
  it('shows how many stars shine and how far the next gift is', async () => {
    await show({ day: today(), lit: 1 });
    expect(screen.getByTestId('star-sky').getAttribute('aria-label')).toBe(
      '1 of 5 stars are shining',
    );
    expect(screen.getByText(/2 more days in a row/)).toBeTruthy();
    cleanup();
    await show({ day: today(), lit: 4 });
    expect(screen.getByText(/1 more day in a row/)).toBeTruthy();
  });

  it('opens a gift once, with a sticker in it', async () => {
    await show({ day: today(), lit: 3, waiting: ['star'] });
    fireEvent.click(screen.getByRole('button', { name: 'Open my gift' }));
    expect(await screen.findByText('A new sticker!')).toBeTruthy();
    await act(async () => {});
    expect(savedBook().stickers).toHaveLength(1);
    expect(savedStreak().waiting).toEqual([]);
    expect(screen.queryByRole('button', { name: 'Open my gift' })).toBeNull();
  });

  it('greets a child who was away without saying so', async () => {
    await show({ day: today(), lit: 1, waiting: ['welcome'] });
    expect(screen.getByText('I’m so happy to see you!')).toBeTruthy();
    expect(screen.getByTestId('reading-stars').textContent).not.toMatch(/away|miss|days/);
  });

  it('keeps presents for the morning at night', async () => {
    mockMode = 'night';
    await show({ day: today(), lit: 3, waiting: ['star'] });
    expect(screen.getByText(/in the morning/)).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Open my gift' })).toBeNull();
  });

  it('shows nothing while the stars are off, or without an account', async () => {
    mockOn = false;
    await show({ day: today(), lit: 3 });
    expect(screen.queryByTestId('reading-stars')).toBeNull();
    cleanup();
    mockOn = true;
    mockSignedIn = false;
    await show({ day: today(), lit: 3 });
    expect(screen.queryByTestId('reading-stars')).toBeNull();
  });
});

describe('a present already opened', () => {
  it('leaves its star, and the next one can be opened', async () => {
    await show({ day: today(), lit: 3, waiting: ['star', 'welcome'] });
    const gifts = () => screen.getByTestId('star-sky').querySelectorAll('img').length;
    const before = gifts();
    fireEvent.click(screen.getByRole('button', { name: 'Open my gift' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Open another present' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Open my present' }));
    await act(async () => {});
    cleanup();
    await show({ ...savedStreak() });
    expect(gifts()).toBe(before - 1);
  });
});
