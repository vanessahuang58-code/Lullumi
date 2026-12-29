import { DataProvider } from '@data-client/react';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';

import { loadSaved, save } from '@/storage/device';
import { translations } from '@/stories/translations';
import { ThemeRoot } from '@/theme/ThemeRoot';

import { Reader } from './Reader';

const mockParams: { book?: string; mood?: string } = {};

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useLocalSearchParams: () => mockParams,
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
}));

jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(() => Promise.resolve()),
}));
const speech = jest.requireMock<{ speak: jest.Mock; stop: jest.Mock }>('expo-speech');

jest.mock('@/stories/library');
jest.mock('@/stories/choiceArt');
const { mockLoad } = jest.requireMock<{ mockLoad: { fails: number } }>('@/stories/library');

function renderReader(book?: string, mood?: string) {
  mockParams.book = book;
  mockParams.mood = mood;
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
  beforeEach(() => {
    localStorage.clear();
    speech.speak.mockClear();
    speech.stop.mockClear();
  });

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

  it('reads the question and then each answer aloud', async () => {
    renderReader('collected-clouds');
    await openAs('Arya');
    next();
    next();
    fireEvent.click(screen.getByRole('button', { name: 'Read it to me' }));
    await screen.findByRole('button', { name: 'Stop reading' });
    const said = () => speech.speak.mock.calls.map(([text]) => text);
    expect(said()).toEqual([
      'Before chasing the storm cloud, does Arya grab a raincoat or an umbrella?',
    ]);
    // Each line starts the next when it is done.
    const done = () =>
      act(() => (speech.speak.mock.calls.at(-1)![1] as { onDone: () => void }).onDone());
    done();
    done();
    expect(said().slice(1)).toEqual(['A raincoat?', 'Or an umbrella?']);
    done();
    expect(screen.getByRole('button', { name: 'Read it to me' })).toBeTruthy();
  });

  it('reads a translated book in its own language', async () => {
    // Jest can't run `import()`, so the Spanish words load with `require`.
    jest
      .spyOn(translations.es, 'night-the-stars-fell-down')
      .mockImplementationOnce(() =>
        Promise.resolve(jest.requireActual('@/stories/translations/es/night-the-stars-fell-down')),
      );
    save('language', { language: 'es' });
    renderReader('night-the-stars-fell-down');
    await openAs('Arya');
    next();
    next();
    fireEvent.click(await screen.findByRole('button', { name: 'Read it to me' }));
    await screen.findByRole('button', { name: 'Stop reading' });
    const done = () =>
      act(() => (speech.speak.mock.calls.at(-1)![1] as { onDone: () => void }).onDone());
    done();
    done();
    expect(speech.speak.mock.calls.map(([text]) => text).slice(1)).toEqual([
      'En un bolsillo?',
      'O en las manos?',
    ]);
    expect(speech.speak.mock.calls[0]![1]).toMatchObject({ language: 'es-ES' });
  });

  it('stops reading when an answer is picked, and never stops a voice it did not start', async () => {
    renderReader('collected-clouds');
    await openAs('Arya');
    next();
    next();
    // Passing choice pages, read or not, leaves the voice alone.
    expect(speech.stop).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Read it to me' }));
    await screen.findByRole('button', { name: 'Stop reading' });
    speech.stop.mockClear();
    fireEvent.click(screen.getByRole('radio', { name: /An umbrella/ }));
    expect(speech.stop).toHaveBeenCalledTimes(1);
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
    expect(await screen.findByText(/It was keeping my toes warm/)).toBeTruthy();
  });

  it('rests at bedtime, and not by day, in a book for both', async () => {
    /** Reads on, answering each question, until `reached` shows. */
    const readUntil = (reached: () => HTMLElement | null) => {
      for (let step = 0; step < 40 && !reached(); step++) {
        const answer = screen.queryAllByRole('radio')[0];
        if (answer) fireEvent.click(answer);
        else next();
      }
      expect(reached()).toBeTruthy();
    };
    const saveButton = () => screen.queryByRole('button', { name: /Save my place/ });

    renderReader('earth-day-garden', 'bedtime');
    await openAs('Arya');
    readUntil(saveButton);
    fireEvent.click(saveButton()!);
    expect(await screen.findByText('Sweet dreams, Arya.')).toBeTruthy();

    cleanup();
    renderReader('earth-day-garden', 'daytime');
    expect(await screen.findByRole('button', { name: /Open the book/ })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Keep reading/ })).toBeNull();
    await openAs('Arya');
    readUntil(() => screen.queryByRole('button', { name: /Read again/ }));
    expect(saveButton()).toBeNull();

    cleanup();
    renderReader('earth-day-garden', 'bedtime');
    expect(await screen.findByRole('button', { name: /Keep reading/ })).toBeTruthy();

    // From a shelf of every book, the saved place opens too, and reads as bedtime to the end.
    cleanup();
    renderReader('earth-day-garden');
    fireEvent.click(await screen.findByRole('button', { name: /Keep reading/ }));
    readUntil(() => screen.queryByRole('button', { name: /Read again/ }));
    expect(screen.getByText('Goodnight, Arya.')).toBeTruthy();

    cleanup();
    renderReader('earth-day-garden');
    expect(await screen.findByRole('button', { name: /Open the book/ })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Keep reading/ })).toBeNull();
  });
});
