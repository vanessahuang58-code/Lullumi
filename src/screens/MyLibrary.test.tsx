import { DataProvider } from '@data-client/react';
import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { stories } from '@/stories/catalog';
import { HeartButton } from '@/stories/HeartButton';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { MyLibrary } from './MyLibrary';

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
}));

const [book] = stories;

const show = () =>
  render(
    <DataProvider>
      <ThemeRoot>
        <HeartButton story={book!.id} label="Keep it" />
        <MyLibrary />
      </ThemeRoot>
    </DataProvider>,
  );

describe('MyLibrary', () => {
  it('holds the books given a heart, until it is taken back', async () => {
    const first = show();
    expect(await screen.findByText(/will live here/)).toBeTruthy();
    fireEvent.click(screen.getByRole('switch', { name: 'Keep it' }));
    expect(await screen.findByLabelText('💜 My Favorites, 1 story')).toBeTruthy();
    first.unmount();

    show();
    expect(await screen.findByRole('link', { name: `Open ${book!.title}` })).toBeTruthy();
    fireEvent.click(screen.getByRole('switch', { name: 'Keep it' }));
    expect(await screen.findByText(/will live here/)).toBeTruthy();
  });
});
