import { DataProvider } from '@data-client/react';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';

import { loadSaved, save } from '@/storage/device';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { Reader } from './Reader';

const mockParams: { book?: string } = {};

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useLocalSearchParams: () => mockParams,
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
}));

jest.mock('@/stories/library');
jest.mock('@/reader/moving');

jest.mock('@/print/printBook', () => ({
  canPrint: true,
  coloringPage: () => Promise.resolve('data:image/png;base64,'),
  printBook: jest.fn(() => Promise.resolve()),
}));
const { printBook: mockPrintBook } = jest.requireMock<{ printBook: jest.Mock }>(
  '@/print/printBook',
);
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

  it('doesn’t ask again for a name setup already saved, but lets it change', async () => {
    save('reader-settings', { name: 'Mia', grade: '1', words: 'right' });
    renderReader('night-bakery');
    expect(await screen.findByText(/Starring Mia · 1st grade/)).toBeTruthy();
    expect(screen.queryByPlaceholderText("Child's name")).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Change' }));
    expect((screen.getByPlaceholderText("Child's name") as HTMLInputElement).value).toBe('Mia');
  });

  it('opens straight away as the saved hero', async () => {
    save('reader-settings', { name: 'Mia', grade: 'K', words: 'right' });
    renderReader('night-bakery');
    fireEvent.click(await screen.findByRole('button', { name: /Open the book/ }));
    expect(await screen.findByRole('button', { name: 'Next page' })).toBeTruthy();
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

  it('keeps words that are not for stories out of the hero name', async () => {
    renderReader('collected-clouds');
    await openAs('Stupid Arya');
    expect(await screen.findByText(/^Arya collects clouds in glass jars!/)).toBeTruthy();
    expect(loadSaved<{ name: string }>('reader-settings')?.name).toBe('Arya');
    expect(loadSaved<{ notes: { said: string }[] }>('safety-notes')?.notes[0]?.said).toBe(
      'Stupid Arya',
    );
  });

  it('never takes a child’s real name away', async () => {
    renderReader('collected-clouds');
    await openAs('Harshit');
    expect(await screen.findByText(/^Harshit collects clouds in glass jars!/)).toBeTruthy();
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

  it('prints the book with the hero in it, two pages to a sideways sheet unless picked otherwise', async () => {
    renderReader('collected-clouds');
    fireEvent.change(await screen.findByPlaceholderText("Child's name"), {
      target: { value: 'Arya' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Print/ }));
    const two = await screen.findByRole('radio', { name: /Two pages, sideways/ });
    expect(two.getAttribute('aria-checked')).toBe('true');

    fireEvent.click(screen.getByRole('radio', { name: /One page, upright/ }));
    fireEvent.click(screen.getByRole('radio', { name: /Coloring book/ }));
    // Printing draws one coloring page, then waits until the test lets it finish.
    let finish = () => {};
    mockPrintBook.mockImplementationOnce((...args: unknown[]) => {
      const outlines = args[3] as (picture: number) => Promise<string>;
      return outlines(1).then(() => new Promise<void>((resolve) => (finish = resolve)));
    });
    fireEvent.click(screen.getByRole('button', { name: '🖨️ Print' }));
    const [pages, options] = mockPrintBook.mock.calls.at(-1) as [
      { kind: string; hero?: string }[],
      object,
    ];
    expect(options).toEqual({ layout: 'one', pictures: 'coloring' });
    expect(pages[0]).toMatchObject({ kind: 'cover', hero: 'Arya' });
    expect(loadSaved<{ name: string }>('reader-settings')?.name).toBe('Arya');

    // The Print button counts the coloring pages drawn so far.
    expect(
      await screen.findByRole('button', { name: /Drawing coloring pages… 1 of \d+/ }),
    ).toBeTruthy();
    // Back waits until the pages are ready, so the print window can't open after leaving.
    expect(
      screen.getByRole('button', { name: 'Back to the cover' }).getAttribute('aria-disabled'),
    ).toBe('true');
    act(() => finish());
    await waitFor(() =>
      expect(
        screen.getByRole('button', { name: 'Back to the cover' }).getAttribute('aria-disabled'),
      ).not.toBe('true'),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Back to the cover' }));
    expect(await screen.findByRole('button', { name: /Open the book/ })).toBeTruthy();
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
