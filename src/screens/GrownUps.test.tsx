import { DataProvider } from '@data-client/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';

import { dayOf } from '@/family/days';
import { promiseVersion } from '@/family/promise';
import { forget, loadSaved, save } from '@/storage/device';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { GrownUps } from './GrownUps';

jest.mock('@/facts/load');
// The stars' own tests: families don't see them yet.
jest.mock('@/storyMaker/starsOn', () => ({ starsOn: true }));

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

let mockLeave: () => void;
jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useFocusEffect: (effect: () => () => void) =>
    jest.requireActual<typeof import('react')>('react').useEffect(() => {
      mockLeave = effect();
    }, [effect]),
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

const press = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));

/** Opens parent controls at one of its sections. */
async function openSection(title: string) {
  renderPage();
  answer('36');
  fireEvent.click(await screen.findByRole('button', { name: new RegExp(`^${title}`) }));
  await screen.findByRole('heading', { name: title });
}

const checked = (role: 'radio' | 'switch', name: string) =>
  screen.getByRole(role, { name }).getAttribute('aria-checked');

describe('GrownUps', () => {
  beforeEach(() => {
    mockPlan = { most: 2, welcomeThrough: 'March 4' };
    mockTrying = false;
    ['safety-notes', 'story-limit', 'language', 'visits', 'mode-settings', 'family'].forEach(
      forget,
    );
    save('reader-settings', { name: 'Mia', grade: '1' });
    jest.spyOn(Math, 'random').mockReturnValue(0);
  });
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('opens only for the right answer, on three sections that say what is set', async () => {
    save('mode-settings', { nightFrom: 19.5, storiesPerNight: 1 });
    renderPage();
    expect(await screen.findByText('Grown-ups only: what is 12 × 3?')).toBeTruthy();
    answer('35');
    expect(screen.getByTestId('wrong-answer')).toBeTruthy();
    expect(screen.queryByText('Child preferences')).toBeNull();
    answer('36');
    expect(await screen.findByText('Child preferences')).toBeTruthy();
    expect(screen.getByText('1st grade, Autopilot on')).toBeTruthy();
    expect(screen.getByText('7:30 pm to 6 am, 1 book')).toBeTruthy();
    expect(screen.getByText('All quiet')).toBeTruthy();
  });

  it('goes from one section to another and back to all three', async () => {
    await openSection('Child preferences');
    fireEvent.click(screen.getByRole('tab', { name: 'Night settings' }));
    expect(await screen.findByRole('heading', { name: 'Night settings' })).toBeTruthy();
    expect(screen.getByRole('tab', { name: 'Night settings' }).getAttribute('aria-selected')).toBe(
      'true',
    );
    press(/Parent controls/);
    expect(await screen.findByText('Everything is already set for Mia.')).toBeTruthy();
  });

  describe('Child preferences', () => {
    beforeEach(() => openSection('Child preferences'));

    it('changes the grade and the books’ language', async () => {
      press(/^School grade/);
      fireEvent.click(screen.getByRole('radio', { name: '3rd' }));
      await waitFor(() => expect(loadSaved('reader-settings')).toMatchObject({ grade: '3' }));
      press(/^Language/);
      fireEvent.click(screen.getByRole('radio', { name: 'Español' }));
      await waitFor(() => expect(loadSaved('language')).toEqual({ language: 'es' }));
      // Only books in English ask how they felt, which is what Autopilot goes by.
      expect(await screen.findByText(/^After each book in English Mia says/)).toBeTruthy();
    });

    it('lets a grown-up pick how hard the words are once Autopilot is off', async () => {
      expect(screen.queryByRole('radiogroup', { name: 'How hard the words are' })).toBeNull();
      fireEvent.click(screen.getByRole('switch', { name: 'Autopilot' }));
      await screen.findByRole('radiogroup', { name: 'How hard the words are' });
      fireEvent.click(screen.getByRole('radio', { name: '4th' }));
      await waitFor(() =>
        expect(loadSaved('reader-settings')).toMatchObject({
          autopilot: false,
          grade: '1',
          wordLevel: '4',
        }),
      );
    });

    it('starts the word level over from a new grade right away', async () => {
      fireEvent.click(screen.getByRole('switch', { name: 'Autopilot' }));
      fireEvent.click(await screen.findByRole('radio', { name: '4th' }));
      await waitFor(() => expect(checked('radio', '4th')).toBe('true'));
      press(/^School grade/);
      const grades = within(screen.getByRole('radiogroup', { name: 'School grade' }));
      fireEvent.click(grades.getByRole('radio', { name: '2nd' }));
      const levels = within(screen.getByRole('radiogroup', { name: 'How hard the words are' }));
      await waitFor(() =>
        expect(levels.getByRole('radio', { name: '2nd' }).getAttribute('aria-checked')).toBe(
          'true',
        ),
      );
    });

    it('shows how books look as the choice changes, starting from the grade', async () => {
      expect(checked('radio', '1 page')).toBe('true');
      fireEvent.click(screen.getByRole('radio', { name: 'More words' }));
      expect(await screen.findByText(/^The words of two pages, with one picture/)).toBeTruthy();
      expect(loadSaved('reader-settings')).toMatchObject({ bookLook: 'chapter' });
    });

    it('turns the page wait off', async () => {
      expect(checked('switch', 'Page wait')).toBe('true');
      fireEvent.click(screen.getByRole('switch', { name: 'Page wait' }));
      await waitFor(() => expect(loadSaved('reader-settings')).toMatchObject({ pageWait: false }));
    });

    it('sets how many books can wait unfinished, and who reads by day', async () => {
      const most = within(screen.getByRole('radiogroup', { name: 'Unfinished books at a time' }));
      const usual = most.getByRole('radio', { name: '2' });
      expect(usual.getAttribute('aria-checked')).toBe('true');
      fireEvent.click(most.getByRole('radio', { name: 'No limit' }));
      await waitFor(() => expect(usual.getAttribute('aria-checked')).toBe('false'));
      fireEvent.click(screen.getByRole('switch', { name: 'Read daytime books aloud' }));
      await waitFor(() =>
        expect(loadSaved('mode-settings')).toMatchObject({
          unfinishedBooks: null,
          readByDay: false,
        }),
      );
    });
  });

  describe('Night settings', () => {
    beforeEach(() => openSection('Night settings'));

    it('moves bedtime by half an hour, and apart on weekends', async () => {
      press(/^Bedtime hours/);
      press('More: Night starts');
      await screen.findByText('6:30 pm');
      fireEvent.click(screen.getByRole('switch', { name: 'Different on weekends' }));
      await screen.findByText('7:30 pm');
      press('More: Weekend night starts');
      await waitFor(() =>
        expect(loadSaved('mode-settings')).toMatchObject({
          nightFrom: 18.5,
          weekendNightFrom: 20,
        }),
      );
      expect(await screen.findByText('6:30 pm to 6 am, weekends 8 pm')).toBeTruthy();

      fireEvent.click(screen.getByRole('switch', { name: 'Different on weekends' }));
      expect(await screen.findByText('6:30 pm to 6 am')).toBeTruthy();
      expect(checked('switch', 'Different on weekends')).toBe('false');
    });

    it('rests the hours while Day or Night is picked', async () => {
      press(/^Bedtime hours/);
      fireEvent.click(screen.getByRole('radio', { name: 'Day' }));
      await screen.findByText(/until you pick Automatic/);
      expect(
        screen.getByRole<HTMLButtonElement>('button', { name: 'More: Night starts' }).disabled,
      ).toBe(true);
    });

    it('has no gentle goodnight to turn on with one book a night', async () => {
      expect(checked('switch', 'Gentle goodnight')).toBe('true');
      press('Less: Books each night');
      await screen.findByText('2');
      press('Less: Books each night');
      expect(await screen.findByText('Needs 2 or more books each night.')).toBeTruthy();
      expect(loadSaved('mode-settings')).toMatchObject({ storiesPerNight: 1 });
    });
  });

  it('asks again after another page was opened over it', async () => {
    await openSection('Night settings');
    act(() => mockLeave());
    expect(screen.getByText('Grown-ups only: what is 12 × 3?')).toBeTruthy();
    expect(screen.queryByText('Falling asleep')).toBeNull();
  });

  it('asks a grown-up who agreed to an older promise again, and keeps the new OK', async () => {
    save('family', { consentedAt: '2026-12-27T10:00:00Z', consentVersion: '2026-12-27b' });
    renderPage();
    await screen.findByText('Grown-ups only: what is 12 × 3?');
    answer('36');
    expect(await screen.findByText('Our promise changed')).toBeTruthy();
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: 'I agree' }));
    await waitFor(() => expect(screen.queryByText('Our promise changed')).toBeNull());
    expect(loadSaved<{ consentVersion: string }>('family')?.consentVersion).toBe(promiseVersion);
    forget('family');
  });

  it('lets a grown-up pick fewer new stories a day, or all the plan makes', async () => {
    save('story-limit', { perDay: null, day: dayOf(new Date()), made: 1 });
    await openSection('Safety and account');
    expect(await screen.findByText(/a day through March 4, then/)).toBeTruthy();
    expect(screen.getByText(/^Made today: 1 of 2\./)).toBeTruthy();
    press('Less: Most in one day');
    await waitFor(() => expect(loadSaved('story-limit')).toMatchObject({ perDay: 2 }));
    await screen.findByText('2');
    press('More: Most in one day');
    // No pick, so it follows the plan when that changes.
    await waitFor(() => expect(loadSaved('story-limit')).toMatchObject({ perDay: null }));
  });

  it('tells a family without an account about its free story', async () => {
    mockTrying = true;
    await openSection('Safety and account');
    expect(await screen.findByText('The first story is free')).toBeTruthy();
    expect(screen.queryByText(/^Made today/)).toBeNull();
  });

  it('counts the days with Lullumi, and the extra story on the fifth', async () => {
    mockPlan = { most: 1 };
    save('visits', { day: dayOf(new Date()), days: 5 });
    await openSection('Safety and account');
    expect(await screen.findByText(/Days so far: 5\./)).toBeTruthy();
    expect(screen.getByText(/^Made today: 0 of 2\./)).toBeTruthy();
  });

  it('links to the pages the true facts come from, once a grown-up asks', async () => {
    await openSection('Safety and account');
    await screen.findByText('Where true facts come from');
    expect(screen.queryByRole('link', { name: /NASA/ })).toBeNull();
    press(/^Where true facts come from/);
    const [nasa] = await screen.findAllByRole('link', { name: /NASA/ });
    expect(nasa!.getAttribute('href')).toMatch(/^https:\/\/.*nasa\.gov/);
  });

  it('opens on new notes, with where to get help after a worry, and marks them seen', async () => {
    save('safety-notes', {
      seenAt: 0,
      notes: [{ at: 5, kind: 'worry', place: 'idea', said: 'my dad hits me', words: ['hits me'] }],
    });
    await openSection('Safety and account');
    expect(await screen.findByText('“my dad hits me”')).toBeTruthy();
    expect(screen.getByText('1 new note')).toBeTruthy();
    expect(screen.getByTestId('needs-look')).toBeTruthy();
    expect(screen.getByTestId('help')).toBeTruthy();

    press(/Mark as seen/);
    expect(await screen.findByText(/Something that may need a grown-up$/)).toBeTruthy();
    expect(screen.queryByTestId('needs-look')).toBeNull();

    press(/Clear notes/);
    expect(screen.queryByText('All quiet')).toBeNull();
    press(/Tap again to clear/);
    expect(await screen.findByText('All quiet')).toBeTruthy();
  });
});
