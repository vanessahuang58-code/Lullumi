import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react';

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

jest.mock('expo-asset', () => ({
  Asset: { fromModule: () => ({ uri: 'sound.mp3' }) },
}));

// As if every friend's books had their pictures, and only Sparky's were still without them.
jest.mock('@/stories/catalog', () => {
  const actual = jest.requireActual<typeof import('@/stories/catalog')>('@/stories/catalog');
  const unpainted = ['sparkys-great-big-tale', 'finally-the-story-about-the-goat'];
  return {
    ...actual,
    stories: actual.allStories.filter((story) => !unpainted.includes(story.id)),
  };
});

const play = jest.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
beforeEach(() => {
  play.mockClear();
});

function show(page: React.ReactNode, params: typeof mockParams = {}) {
  mockParams.id = params.id;
  render(<ThemeRoot>{page}</ThemeRoot>);
}

describe('Crew', () => {
  it('shows the four main friends, then everyone else six to a page', () => {
    show(<Crew />);
    for (const name of ['Lumi', 'Luna', 'Dream', 'Nova']) {
      expect(screen.getByRole('button', { name: `Tap ${name} to say hi` })).toBeTruthy();
    }
    // In the order kids meet them: the other starters come first.
    const page = () => screen.getAllByRole('link', { name: /’s page$/ }).map((l) => l.textContent);
    expect(page()).toEqual(['Lulu', 'The Moonmoths', 'Barnaby', 'Cheddar', 'Mochi', 'Bramble']);
    fireEvent.click(screen.getByRole('button', { name: 'Next page of friends' }));
    expect(page()).toEqual(['Hazel', 'Mimi', 'Maple', 'Braille', 'Merlin', 'Rory']);
    fireEvent.click(screen.getByRole('button', { name: 'Friends page 4' }));
    expect(page()).toEqual(['Sparky', 'Opal', 'Stretch', 'Rascal']);
    // The last page wraps round to the first.
    fireEvent.click(screen.getByRole('button', { name: 'Next page of friends' }));
    expect(page()[0]).toBe('Lulu');
  });

  it('shows the friends in the water and on the ground', () => {
    show(<Crew />);
    fireEvent.click(screen.getByRole('button', { name: /In the water/ }));
    expect(screen.getByText('Braille')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /On the ground/ }));
    expect(screen.getByText('Barnaby')).toBeTruthy();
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

  it('says hi in the friend’s own way when tapped', () => {
    show(<Friend />, { id: 'luna' });
    expect(screen.queryByText('Awoo!')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Tap Luna to say hi' }));
    expect(screen.getByText('Awoo!')).toBeTruthy();
    expect(play).toHaveBeenCalledTimes(1);
  });

  it('stays quiet once sounds are turned off', () => {
    show(<Friend />, { id: 'luna' });
    fireEvent.click(screen.getByRole('switch', { name: 'Animal sounds' }));
    expect(screen.getByText('🔇 Sounds off')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Tap Luna to say hi' }));
    expect(play).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('switch', { name: 'Animal sounds' }));
  });

  it('leaves the book shelf out while a friend has no painted book', () => {
    show(<Friend />, { id: 'fizz' });
    expect(screen.queryByText(/Sparky’s (story|stories|own book)/)).toBeNull();
  });

  it('offers the whole crew when nobody has that name', () => {
    show(<Friend />, { id: 'nobody' });
    expect(screen.getByText(/couldn’t find that friend/)).toBeTruthy();
  });
});
