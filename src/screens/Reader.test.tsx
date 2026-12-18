import { DataProvider } from '@data-client/react';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { ThemeRoot } from '@/theme/ThemeRoot';

import { Reader } from './Reader';

const mockParams: { book?: string } = {};

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useLocalSearchParams: () => mockParams,
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
}));

// Jest can't run the library's `import()`: a book loads from the full list, and
// a test can make its next load fail, as when the connection drops.
const mockLoad = { fails: 0 };
jest.mock('@/stories/library', () => {
  const { starterStories } =
    jest.requireActual<typeof import('@/stories/starter')>('@/stories/starter');
  return {
    library: starterStories.map((story) => ({
      id: story.id,
      load: async () => {
        if (mockLoad.fails > 0) {
          mockLoad.fails--;
          throw new Error('Loading module failed');
        }
        return { default: story };
      },
    })),
  };
});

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
    expect(await screen.findByText(/^Arya collects clouds in glass jars!/)).toBeTruthy();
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
      screen.getByText('Arya pops open a big umbrella. Pitter-patter, pitter-patter!'),
    ).toBeTruthy();
  });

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
    expect(await screen.findByText(/The giant smiles/)).toBeTruthy();
  });
});
