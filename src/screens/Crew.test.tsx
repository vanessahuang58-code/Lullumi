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
  it('shows the ten starter friends, and the others one at a time', () => {
    show(<Crew />);
    const named = screen.getAllByRole('link', { name: /^Meet / });
    expect(named).toHaveLength(starterIds.length + 1);
    expect(screen.getByText(`1 of ${crew.length - starterIds.length}`)).toBeTruthy();
  });

  it('shows the next friend, and goes round to the first', () => {
    show(<Crew />);
    const others = crew.filter((friend) => !(starterIds as readonly string[]).includes(friend.id));
    expect(
      screen.getByRole('link', { name: new RegExp(`^Meet ${others[0]!.name} `) }),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Next friend/ }));
    expect(
      screen.getByRole('link', { name: new RegExp(`^Meet ${others[1]!.name} `) }),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Last friend' }));
    fireEvent.click(screen.getByRole('button', { name: 'Last friend' }));
    expect(screen.getByText(`${others.length} of ${others.length}`)).toBeTruthy();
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
