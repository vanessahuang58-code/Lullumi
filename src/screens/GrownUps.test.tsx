import { DataProvider } from '@data-client/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';

import { forget, loadSaved, save } from '@/storage/device';
import { dayOf } from '@/family/days';
import { promiseVersion } from '@/family/promise';
import { forgetPin, setPin } from '@/grownUpPin/pin';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { GrownUps } from './GrownUps';

jest.mock('@/facts/load');
// The stars' own tests: families don't see them yet.
jest.mock('@/streak/streakOn', () => ({ streakOn: true }));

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

/** Types a PIN on the number pad. */
function typePin(pin: string) {
  for (const digit of pin) fireEvent.click(screen.getByRole('button', { name: digit }));
}

describe('GrownUps', () => {
  beforeEach(() => {
    mockPlan = { most: 2, welcomeThrough: 'March 4' };
    forget('safety-notes');
    forget('story-limit');
    forget('language');
    forget('reader-settings');
    jest.spyOn(Math, 'random').mockReturnValue(0);
    setPin('2468');
  });
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('opens only for the right PIN', async () => {
    renderPage();
    expect(await screen.findByText('Type your grown-up PIN')).toBeTruthy();
    typePin('1357');
    expect(screen.getByText('Not quite. 4 more tries before a short wait.')).toBeTruthy();
    expect(screen.queryByText('Safety notes ⓘ')).toBeNull();
    typePin('2468');
    expect(await screen.findByText('Safety notes ⓘ')).toBeTruthy();
    expect(screen.getByTestId('no-notes')).toBeTruthy();
    // Nobody here has agreed to anything yet, so there is nothing to ask again.
    expect(screen.queryByText('Our promise changed')).toBeNull();
  });

  it('asks a family from before PINs the grown-up question once, then a new PIN', async () => {
    forgetPin();
    renderPage();
    expect(await screen.findByText('What is 12 × 3?')).toBeTruthy();
    fireEvent.change(screen.getByRole('textbox'), { target: { value: '36' } });
    fireEvent.click(screen.getByRole('button', { name: 'Check' }));
    expect(await screen.findByText('Pick your grown-up PIN')).toBeTruthy();
    typePin('1357');
    expect(await screen.findByText('Type it once more')).toBeTruthy();
    typePin('1357');
    expect(await screen.findByText('Safety notes ⓘ')).toBeTruthy();
    expect(screen.getByText('Your grown-up PIN')).toBeTruthy();
  });

  it('asks a grown-up who agreed to an older promise again, and keeps the new OK', async () => {
    save('family', { consentedAt: '2026-12-27T10:00:00Z', consentVersion: '2026-12-27b' });
    renderPage();
    await screen.findByText('Type your grown-up PIN');
    typePin('2468');
    expect(await screen.findByText('Our promise changed')).toBeTruthy();
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: 'I agree' }));
    await waitFor(() => expect(screen.queryByText('Our promise changed')).toBeNull());
    expect(loadSaved<{ consentVersion: string }>('family')?.consentVersion).toBe(promiseVersion);
    forget('family');
  });

  it('lets a grown-up pick fewer new stories a day, or all the plan makes', async () => {
    renderPage();
    typePin('2468');
    expect(await screen.findByText(/a day through March 4, then/)).toBeTruthy();
    const usual = screen.getByRole('radio', { name: '3' });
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
    typePin('2468');
    expect((await screen.findByTestId('made-today')).textContent).toBe('Made today: 1 of 2');
  });

  it('tells a family without an account about its free story', async () => {
    mockTrying = true;
    try {
      mockPlan = { most: 1 };
      renderPage();
      typePin('2468');
      expect(await screen.findByText(/The first story is free/)).toBeTruthy();
      expect(screen.queryByTestId('made-today')).toBeNull();
    } finally {
      mockTrying = false;
    }
  });

  it('counts the extra story, and still does once it is made', async () => {
    mockPlan = { most: 1 };
    save('streak', { extra: true });
    try {
      renderPage();
      typePin('2468');
      expect((await screen.findByTestId('made-today')).textContent).toBe('Made today: 0 of 2');
      cleanup();
      forget('streak');
      save('story-limit', { perDay: null, day: dayOf(new Date()), made: 2 });
      renderPage();
      typePin('2468');
      expect((await screen.findByTestId('made-today')).textContent).toBe('Made today: 2 of 2');
    } finally {
      forget('streak');
    }
  });

  it('lets a grown-up pick how books look, starting from the grade', async () => {
    save('reader-settings', { name: 'Mia', grade: '4' });
    renderPage();
    typePin('2468');
    const open = await screen.findByRole('radio', { name: /^Open book.*our pick$/ });
    expect(open.getAttribute('aria-checked')).toBe('true');
    fireEvent.click(screen.getByRole('radio', { name: /^Chapter book/ }));
    await waitFor(() => expect(open.getAttribute('aria-checked')).toBe('false'));
    expect(loadSaved('reader-settings')).toMatchObject({ grade: '4', bookLook: 'chapter' });
  });

  it('lets a grown-up pick the books’ language', async () => {
    renderPage();
    typePin('2468');
    const english = await screen.findByRole('radio', { name: 'English' });
    expect(english.getAttribute('aria-checked')).toBe('true');
    fireEvent.click(screen.getByRole('radio', { name: 'Español' }));
    await waitFor(() => expect(english.getAttribute('aria-checked')).toBe('false'));
    expect(loadSaved('language')).toEqual({ language: 'es' });
  });

  it('links to the pages the true facts come from, once a grown-up asks', async () => {
    renderPage();
    typePin('2468');
    const show = await screen.findByRole('button', { name: 'Show the sources' });
    expect(screen.queryByRole('link', { name: /NASA/ })).toBeNull();
    fireEvent.click(show);
    const [nasa] = await screen.findAllByRole('link', { name: /NASA/ });
    expect(nasa!.getAttribute('href')).toMatch(/^https:\/\/.*nasa\.gov/);
  });

  it('changes the reading help, starting from our pick', async () => {
    save('reader-settings', { name: 'Mia' });
    renderPage();
    typePin('2468');
    expect(
      (await screen.findByRole('radio', { name: 'Normal ⭐ our pick' })).getAttribute(
        'aria-checked',
      ),
    ).toBe('true');
    fireEvent.click(screen.getByRole('radio', { name: 'Short' }));
    await waitFor(() => expect(loadSaved('reader-settings')).toMatchObject({ pageRest: 'short' }));
  });

  it('shows the notes, with where to get help after a worry, and marks them seen', async () => {
    save('safety-notes', {
      seenAt: 0,
      notes: [{ at: 5, kind: 'worry', place: 'idea', said: 'my dad hits me', words: ['hits me'] }],
    });
    renderPage();
    typePin('2468');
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
