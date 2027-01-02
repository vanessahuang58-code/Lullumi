import { DataProvider } from '@data-client/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';

import { CountVisits } from '@/account/CountVisits';
import { dayOf } from '@/family/days';
import { forget, loadSaved, save } from '@/storage/device';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { GrownUps } from './GrownUps';
import { MakeStory } from './MakeStory';

jest.mock('@/storyMaker/starsOn', () => ({ starsOn: false }));

let mockMost = 1;
jest.mock('@/storyMaker/plan', () => ({
  ...jest.requireActual<object>('@/storyMaker/plan'),
  storyPlan: () => ({ most: mockMost }),
}));

jest.mock('@/account/useSignedIn', () => ({ useSignedIn: () => true }));
jest.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: {
      getSession: async () => ({ data: { session: { user: { email: 'parent@example.com' } } } }),
    },
  }),
}));

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useLocalSearchParams: () => ({}),
  useRouter: () => ({ navigate: () => {} }),
  useFocusEffect: () => {},
  Stack: { Screen: () => null },
}));

jest.mock('@/storyMaker/endpoints', () => ({
  ...jest.requireActual<object>('@/storyMaker/endpoints'),
  getStoryMakerReady: () => {},
}));

const show = (page: ReactNode) =>
  render(
    <DataProvider>
      <ThemeRoot>{page}</ThemeRoot>
    </DataProvider>,
  );

async function openGrownUps() {
  const random = jest.spyOn(Math, 'random').mockReturnValue(0);
  show(<GrownUps />);
  fireEvent.change(screen.getByRole('textbox'), { target: { value: '36' } });
  fireEvent.click(screen.getByRole('button', { name: 'Open' }));
  fireEvent.click(await screen.findByRole('button', { name: /^Safety and account/ }));
  const made = await screen.findByText(/^Made today/);
  random.mockRestore();
  return made.textContent;
}

describe('with the stars switched off', () => {
  beforeEach(() => {
    mockMost = 1;
    // The day that would light the fifth star.
    save('visits', { day: dayOf(new Date()), days: 5 });
  });
  afterEach(() => {
    forget('visits');
    forget('story-limit');
  });

  it('makes no extra story, and says nothing of stars, in the story maker', async () => {
    show(<MakeStory />);
    expect((await screen.findByTestId('stories-left')).textContent).toBe('1 new story left today');
    expect(screen.queryByTestId('stars')).toBeNull();
  });

  it('shows grown-ups the plain number, and a pick only when there is one', async () => {
    expect(await openGrownUps()).toMatch(/^Made today: 0 of 1\./);
    expect(document.body.innerHTML).not.toMatch(/extra story|Days so far|Most in one day/);
  });

  it('lets a grown-up pick fewer in the first days', async () => {
    mockMost = 2;
    expect(await openGrownUps()).toMatch(/^Made today: 0 of 2\./);
    const button = (name: string) => screen.getByRole<HTMLButtonElement>('button', { name });
    expect(button('More: Most in one day').disabled).toBe(true);
    fireEvent.click(button('Less: Most in one day'));
    expect(await screen.findByText(/^Made today: 0 of 1\./)).toBeTruthy();
  });

  it('counts no days', async () => {
    forget('visits');
    show(<CountVisits />);
    await act(async () => {});
    expect(loadSaved('visits')).toBeUndefined();
  });
});
