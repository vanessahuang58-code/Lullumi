import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { crew, starterIds } from '@/crew/friends';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { Crew } from './Crew';
import { Friend } from './Friend';

const mockParams: { id?: string } = {};

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useLocalSearchParams: () => mockParams,
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
}));

function show(page: React.ReactNode, params: typeof mockParams = {}) {
  mockParams.id = params.id;
  render(<ThemeRoot>{page}</ThemeRoot>);
}

describe('Crew', () => {
  it('shows every friend, the starters first', () => {
    show(<Crew />);
    const friends = screen.getAllByRole('button', { name: /^Meet / });
    expect(friends).toHaveLength(crew.length);
    expect(friends[0]!.getAttribute('aria-label')).toBe('Meet Lumi the fox');
    expect(friends[starterIds.length - 1]!.getAttribute('aria-label')).toMatch(/^Meet Bramble /);
  });

  it('opens a friend’s profile, and Next goes on to the next friend', () => {
    show(<Crew />);
    fireEvent.click(screen.getByRole('button', { name: 'Meet Cheddar the mouse' }));
    expect(screen.getByText(/Grandma is WRONG/)).toBeTruthy();
    expect(screen.getByText(`8 of ${crew.length}`)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Next friend/ }));
    expect(screen.getByText(`9 of ${crew.length}`)).toBeTruthy();
    expect(screen.getByText(/Hi, I’m Mochi!/)).toBeTruthy();
  });
});

describe('Friend', () => {
  it('introduces the friend, with their fact and their books', () => {
    show(<Friend />, { id: 'cheddar' });
    expect(screen.getByRole('heading', { name: 'Hi, I’m Cheddar!' })).toBeTruthy();
    expect(screen.getByText(/Grandma is WRONG/)).toBeTruthy();
    expect(screen.getByRole('link', { name: /Open Cheddar’s Grand Plan/ })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Meet Braille/ })).toBeTruthy();
  });

  it('says when a friend has no book yet', () => {
    show(<Friend />, { id: 'stretch' });
    expect(screen.getByText(/Stretch’s own book is coming soon/)).toBeTruthy();
  });

  it('offers the whole crew when nobody has that name', () => {
    show(<Friend />, { id: 'nobody' });
    expect(screen.getByText(/couldn’t find that friend/)).toBeTruthy();
  });
});
