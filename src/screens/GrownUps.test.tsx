import { DataProvider } from '@data-client/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import { forget, loadSaved, save } from '@/storage/device';
import { dayOf } from '@/storyMaker/dailyLimit';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { GrownUps } from './GrownUps';

// A family in its first days, or after them.
let mockPlan: { most: number; welcomeThrough?: string };
jest.mock('@/storyMaker/plan', () => ({
  ...jest.requireActual<object>('@/storyMaker/plan'),
  storyPlan: () => mockPlan,
}));

let mockTrying = false;
jest.mock('@/account/accounts', () => ({
  ...jest.requireActual<object>('@/account/accounts'),
  isTrying: () => mockTrying,
}));

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  Stack: { Screen: () => null },
}));

function renderPage() {
  render(
    <DataProvider>
      <ThemeRoot>
        <GrownUps />
      </ThemeRoot>
    </DataProvider>,
  );
}

/** Answers the grown-up question, whose factors are 12 and 3 with Math.random at 0. */
function answer(value: string) {
  fireEvent.change(screen.getByRole('textbox'), { target: { value } });
  fireEvent.click(screen.getByRole('button', { name: 'Open' }));
}

describe('GrownUps', () => {
  beforeEach(() => {
    mockPlan = { most: 2, welcomeThrough: 'March 4' };
    forget('safety-notes');
    forget('story-limit');
    forget('language');
    jest.spyOn(Math, 'random').mockReturnValue(0);
  });
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('opens only for the right answer', async () => {
    renderPage();
    expect(await screen.findByText('Grown-ups only: what is 12 × 3?')).toBeTruthy();
    answer('35');
    expect(screen.getByTestId('wrong-answer')).toBeTruthy();
    expect(screen.queryByText('Safety notes ⓘ')).toBeNull();
    answer('36');
    expect(await screen.findByText('Safety notes ⓘ')).toBeTruthy();
    expect(screen.getByTestId('no-notes')).toBeTruthy();
  });

  it('lets a grown-up pick fewer new stories a day, or all the plan makes', async () => {
    renderPage();
    answer('36');
    expect(await screen.findByText(/a day through March 4, then/)).toBeTruthy();
    const usual = screen.getByRole('radio', { name: '2' });
    expect(usual.getAttribute('aria-checked')).toBe('true');
    fireEvent.click(screen.getByRole('radio', { name: '1' }));
    await waitFor(() => expect(usual.getAttribute('aria-checked')).toBe('false'));
    expect(loadSaved('story-limit')).toMatchObject({ perDay: 1 });
    fireEvent.click(usual);
    await waitFor(() => expect(usual.getAttribute('aria-checked')).toBe('true'));
    // No pick, so it follows the plan when that changes.
    expect(loadSaved('story-limit')).toMatchObject({ perDay: null });
  });

  it('shows a grown-up how many new stories were made today', async () => {
    save('story-limit', { perDay: null, day: dayOf(new Date()), made: 1 });
    renderPage();
    answer('36');
    expect((await screen.findByTestId('made-today')).textContent).toBe('Made today: 1 of 2');
  });

  it('tells a family without an account about its free story', async () => {
    mockTrying = true;
    try {
      mockPlan = { most: 1 };
      renderPage();
      answer('36');
      expect(await screen.findByText(/The first story is free/)).toBeTruthy();
      expect(screen.queryByTestId('made-today')).toBeNull();
    } finally {
      mockTrying = false;
    }
  });

  it('says how a second story is earned when the plan makes one a day', async () => {
    mockPlan = { most: 1 };
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    save('story-limit', { perDay: null, day: dayOf(yesterday), made: 1, most: 1 });
    renderPage();
    answer('36');
    expect(await screen.findByText(/^1 new story a day, or 2 the day after/)).toBeTruthy();
    expect(screen.getByTestId('made-today').textContent).toBe('Made today: 0 of 2');
    expect(screen.getByRole('radio', { name: '2' }).getAttribute('aria-checked')).toBe('true');
  });

  it('lets a grown-up pick the books’ language', async () => {
    renderPage();
    answer('36');
    const english = await screen.findByRole('radio', { name: 'English' });
    expect(english.getAttribute('aria-checked')).toBe('true');
    fireEvent.click(screen.getByRole('radio', { name: 'Español' }));
    await waitFor(() => expect(english.getAttribute('aria-checked')).toBe('false'));
    expect(loadSaved('language')).toEqual({ language: 'es' });
  });

  it('shows the notes, with where to get help after a worry, and marks them seen', async () => {
    save('safety-notes', {
      seenAt: 0,
      notes: [{ at: 5, kind: 'worry', place: 'idea', said: 'my dad hits me', words: ['hits me'] }],
    });
    renderPage();
    answer('36');
    expect(await screen.findByText('“my dad hits me”')).toBeTruthy();
    expect(screen.getByTestId('needs-look')).toBeTruthy();
    expect(screen.getByTestId('help')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Mark as seen/ }));
    expect(await screen.findByText(/Something that may need a grown-up$/)).toBeTruthy();
    expect(screen.queryByTestId('needs-look')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Clear notes/ }));
    expect(screen.queryByTestId('no-notes')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Tap again to clear/ }));
    expect(await screen.findByTestId('no-notes')).toBeTruthy();
  });
});
