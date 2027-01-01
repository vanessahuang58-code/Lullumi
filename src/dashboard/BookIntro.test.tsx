import { expect, it, jest } from '@jest/globals';
import { DataProvider } from '@data-client/react';
import { fireEvent, render, screen } from '@testing-library/react';
import { Suspense } from 'react';

import { galaxyStars } from '@/crew/storyGalaxy';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { BookIntro } from './BookIntro';

const mockNavigate = jest.fn();
jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useRouter: () => ({ navigate: mockNavigate }),
}));
const mockSay = jest.fn();
jest.mock('@/reading/speech', () => ({
  ...jest.requireActual<object>('@/reading/speech'),
  say: (...said: unknown[]) => mockSay(...said),
}));

it('reads the story’s name and what it is about, and starts it', async () => {
  const star = galaxyStars.find(({ friend }) => friend === 'lumi')!;
  render(
    <DataProvider>
      <ThemeRoot>
        <Suspense fallback={null}>
          <BookIntro star={star} padding={28} />
        </Suspense>
      </ThemeRoot>
    </DataProvider>,
  );
  const speaker = await screen.findByRole('button', { name: 'Read it to me' });
  // It stands in front of the first word.
  expect(speaker.nextElementSibling?.textContent).toMatch(/^\w/);
  fireEvent.click(speaker);
  expect(mockSay).toHaveBeenCalledWith(`${star.title}. ${speaker.nextElementSibling!.textContent}`);
  fireEvent.click(screen.getByRole('link', { name: 'Start the story' }));
  expect(mockNavigate).toHaveBeenCalledWith({
    pathname: '/read',
    params: { book: star.story, from: 'map' },
  });
});
