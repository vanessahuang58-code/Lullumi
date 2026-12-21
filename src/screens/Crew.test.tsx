import { describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

import { crew } from '@/crew/friends';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { Crew } from './Crew';
import { Friend } from './Friend';

const mockParams: { group?: string; id?: string } = {};
const mockSetParams = jest.fn();

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useLocalSearchParams: () => mockParams,
  useRouter: () => ({ setParams: mockSetParams }),
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
}));

function show(page: React.ReactNode, params: typeof mockParams = {}) {
  mockParams.group = params.group;
  mockParams.id = params.id;
  render(<ThemeRoot>{page}</ThemeRoot>);
}

describe('Crew', () => {
  it('shows every friend', () => {
    show(<Crew />);
    expect(screen.getAllByRole('link', { name: /^Meet / })).toHaveLength(crew.length);
  });

  it('shows only the friends who live where the filter says', () => {
    show(<Crew />, { group: 'water' });
    const water = crew.filter((friend) => friend.group === 'water');
    expect(screen.getAllByRole('link', { name: /^Meet / })).toHaveLength(water.length);
    expect(screen.getByRole('radio', { name: /Water/ }).getAttribute('aria-checked')).toBe('true');
    fireEvent.click(screen.getByRole('radio', { name: /Everyone/ }));
    expect(mockSetParams).toHaveBeenCalledWith({ group: undefined });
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
