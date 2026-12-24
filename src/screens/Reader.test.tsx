import { DataProvider } from '@data-client/react';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import * as Speech from 'expo-speech';

import { loadSaved } from '@/storage/device';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { Reader } from './Reader';

const mockParams: { book?: string } = {};

jest.mock('expo-speech', () => ({ speak: jest.fn(), stop: jest.fn(async () => {}) }));

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useLocalSearchParams: () => mockParams,
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
}));

jest.mock('@/stories/library');
const { mockLoad } = jest.requireMock<{ mockLoad: { fails: number } }>('@/stories/library');

function renderReader(book?: string) {
  mockParams.book = book;
  render(
    <DataProvider>
      <ThemeRoot>
        <Reader />
      </ThemeRoot>
    </DataProvider>,
  );
}

async function openAs(name: string) {
  fireEvent.change(await screen.findByPlaceholderText("Child's name"), {
    target: { value: name },
  });
  fireEvent.click(screen.getByRole('button', { name: /Open the book/ }));
}

/**
 * Finds story words, which word help prints one tappable word at a time: the
 * smallest element whose whole text matches.
 */
function words(match: string | RegExp) {
  const fits = (text: string) => (typeof match === 'string' ? text === match : match.test(text));
  return (_: string, element: Element | null) =>
    element !== null &&
    fits(element.textContent ?? '') &&
    !Array.from(element.children).some((child) => fits(child.textContent ?? ''));
}

const next = () => fireEvent.click(screen.getByRole('button', { name: 'Next page' }));

describe('Reader', () => {
  beforeEach(() => localStorage.clear());

  it('says so when the book is not on the shelf', async () => {
    renderReader('no-such-book');
    expect(await screen.findByText('📚 Pick a book')).toBeTruthy();
  });

  it('opens a book from the library once its words arrive', async () => {
    renderReader('night-bakery');
    expect(await screen.findByPlaceholderText("Child's name")).toBeTruthy();
    expect(screen.queryByText('📖 The book is stuck')).toBeNull();
  });

  it('says when a book could not open, and opens it on try again', async () => {
    mockLoad.fails = 1;
    renderReader('night-bakery');
    fireEvent.click(await screen.findByRole('button', { name: 'Try again' }));
    expect(await screen.findByPlaceholderText("Child's name")).toBeTruthy();
  });

  it('opens only once the hero has a name', async () => {
    renderReader('collected-clouds');
    const open = await screen.findByRole('button', { name: /Open the book/ });
    expect(open.getAttribute('aria-disabled')).toBe('true');
    await openAs('Arya');
    expect(await screen.findByText(words(/^Arya collects clouds in glass jars!/))).toBeTruthy();
  });

  it('keeps words that are not for stories out of the hero name', async () => {
    renderReader('collected-clouds');
    await openAs('Stupid Arya');
    expect(await screen.findByText(words(/^Arya collects clouds in glass jars!/))).toBeTruthy();
    expect(loadSaved<{ name: string }>('reader-settings')?.name).toBe('Arya');
    expect(loadSaved<{ notes: { said: string }[] }>('safety-notes')?.notes[0]?.said).toBe(
      'Stupid Arya',
    );
  });

  it('never takes a child’s real name away', async () => {
    renderReader('collected-clouds');
    await openAs('Harshit');
    expect(await screen.findByText(words(/^Harshit collects clouds in glass jars!/))).toBeTruthy();
  });

  it('stays on the cover, kindly, when the name box holds only words that are not kind', async () => {
    renderReader('collected-clouds');
    await openAs('stupid');
    expect(screen.getByTestId('tucked-away')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Open the book/ })).toBeTruthy();

    fireEvent.change(screen.getByPlaceholderText("Child's name"), {
      target: { value: 'my dad hits me' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Open the book/ }));
    expect(await screen.findByTestId('worry')).toBeTruthy();
    expect((screen.getByPlaceholderText("Child's name") as HTMLInputElement).value).toBe('');
    expect(loadSaved<{ notes: { kind: string }[] }>('safety-notes')?.notes[0]?.kind).toBe('worry');
  });

  it('asks the child by name and opens the next page with the answer', async () => {
    renderReader('collected-clouds');
    await openAs('Arya');
    next();
    next();
    expect(
      screen.getByText('Before chasing the storm cloud, does Arya grab a raincoat or an umbrella?'),
    ).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Next page' }).getAttribute('aria-disabled')).toBe(
      'true',
    );
    fireEvent.click(screen.getByRole('radio', { name: /An umbrella/ }));
    expect(
      screen.getByText(words('Arya pops open a big umbrella. Pitter-patter, pitter-patter!')),
    ).toBeTruthy();
  });

  // Turns many pages, each a run of tappable words, so it needs longer than the default on CI.
  it('saves the place at bedtime and offers it next time', async () => {
    renderReader('night-the-stars-fell-down');
    await openAs('Arya');
    next();
    next();
    fireEvent.click(screen.getByRole('radio', { name: /In a pocket/ }));
    for (let i = 0; i < 4; i++) next();
    fireEvent.click(screen.getByRole('radio', { name: /A wave/ }));
    next();
    next();
    fireEvent.click(screen.getByRole('button', { name: /Save my place/ }));
    expect(await screen.findByText('Sweet dreams, Arya.')).toBeTruthy();

    cleanup();
    renderReader('night-the-stars-fell-down');
    fireEvent.click(await screen.findByRole('button', { name: /Keep reading/ }));
    expect(await screen.findByText(words(/The giant smiles/))).toBeTruthy();
  }, 20_000);

  it('says a tapped word and shows its sound parts and meaning', async () => {
    renderReader('collected-clouds');
    await openAs('Arya');
    fireEvent.click(screen.getAllByRole('button', { name: 'Hear the word elephant' })[0]!);
    expect(await screen.findByText('⭐ A huge gray animal with a long trunk.')).toBeTruthy();
    expect(Speech.speak).toHaveBeenCalledWith('elephant', expect.anything());
    expect(screen.getByRole('button', { name: 'Hear phant' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  });

  it('waits for the page to be read aloud when a grown-up asks for it', async () => {
    renderReader('collected-clouds');
    fireEvent.click(await screen.findByRole('radio', { name: 'Every page' }));
    await openAs('Arya');
    fireEvent.click(
      screen.getByRole('button', { name: 'Read this page aloud to open the next one' }),
    );
    // This browser can't listen on its own, so a grown-up says when the child has read.
    fireEvent.click(await screen.findByRole('button', { name: /We read it!/ }));
    fireEvent.click(await screen.findByRole('button', { name: /Next page →/ }));
    expect(await screen.findByText(words(/^Bump! The shelf wobbles/))).toBeTruthy();

    // A page read once turns freely after that.
    fireEvent.click(screen.getByRole('button', { name: 'Back a page' }));
    next();
    expect(await screen.findByText(words(/^Bump! The shelf wobbles/))).toBeTruthy();
  });

  it('always lets the child skip the read-aloud turn', async () => {
    renderReader('collected-clouds');
    fireEvent.click(await screen.findByRole('radio', { name: 'Every page' }));
    await openAs('Arya');
    fireEvent.click(
      screen.getByRole('button', { name: 'Read this page aloud to open the next one' }),
    );
    fireEvent.click(await screen.findByRole('button', { name: 'Skip for now' }));
    expect(await screen.findByText(words(/^Bump! The shelf wobbles/))).toBeTruthy();
  });

  it('saves a tapped word to the word stars, where it shows with a star', async () => {
    renderReader('collected-clouds');
    await openAs('Arya');
    fireEvent.click(screen.getAllByRole('button', { name: 'Hear the word elephant' })[0]!);
    fireEvent.click(await screen.findByRole('switch', { name: 'Save to my word stars' }));
    expect(await screen.findByText('⭐ In my word stars!')).toBeTruthy();
    expect(JSON.stringify(localStorage)).toContain('elephant');
  });
});
