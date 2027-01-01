import { DataProvider } from '@data-client/react';
import { describe, expect, it } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { howItWorks } from '@/info/content';
import { stories } from '@/stories/catalog';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { HomeWelcome } from './HomeWelcome';

describe('HomeWelcome', () => {
  it('shows each step with its own picture, and the ways to the companions and more questions', () => {
    render(
      <DataProvider>
        <ThemeRoot>
          <HomeWelcome />
        </ThemeRoot>
      </DataProvider>,
    );
    for (const step of ['Make your hero', 'Open a book', 'Choose what happens'])
      expect(screen.getByRole('heading', { level: 3, name: step })).toBeTruthy();
    expect(screen.getByRole('img', { name: /character maker/ })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'Our story' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Meet the companions' }).getAttribute('href')).toMatch(
      /\/crew$/,
    );
    expect(screen.getByRole('link', { name: 'More questions' }).getAttribute('href')).toMatch(
      /\/contact$/,
    );
  });

  it('opens a question when it is pressed', () => {
    render(
      <DataProvider>
        <ThemeRoot>
          <HomeWelcome />
        </ThemeRoot>
      </DataProvider>,
    );
    const cost = screen.getByRole('button', { name: /What does it cost/ });
    expect(cost.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(cost);
    expect(cost.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText(/free to use right now/)).toBeTruthy();
  });

  it('promises no more stories than the library has', () => {
    const promised = Number(
      /more than (\d+) stories/.exec(howItWorks.book.text(stories.length))?.[1],
    );
    expect(stories.length).toBeGreaterThan(promised);
  });
});
