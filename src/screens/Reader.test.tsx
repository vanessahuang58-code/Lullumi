import { DataProvider, useController } from '@data-client/react';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import {
  act,
  cleanup,
  configure,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import * as Speech from 'expo-speech';
import { useEffect, useEffectEvent, type ComponentProps } from 'react';

import { lookToSaved, startingLook } from '@/avatar/look';
import { kidLayers } from '@/avatar/options';
import dinosaur from '@/heroes/books/dinosaur-who-ate-the-homework.json';
import { nightOf, type ModeSettingsValues } from '@/modes/settings';
import type { PrintSteps } from '@/print/printedBook';
import { saveReaderSettings, type ReaderSettingsValues } from '@/reader/settings';
import { loadSaved, save } from '@/storage/device';
import type { Mood } from '@/stories/catalog';
import { spookyBooks } from '@/stories/spooky';
import clouds from '@/stories/starter/collected-clouds';
import { ThemeRoot } from '@/theme/ThemeRoot';
import { useWorldMood } from '@/ui/worldMood';

import { Reader } from './Reader';

// The whole screen can take over a second to show again on a busy machine.
configure({ asyncUtilTimeout: 4_000 });

const mockParams: { book?: string; resume?: string } = {};

jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(async () => {}),
  isSpeakingAsync: jest.fn(async () => false),
  // A device with Spanish for Mexico but none for the US, like many iPhones.
  getAvailableVoicesAsync: jest.fn(async () => [
    { identifier: 'en-voice', name: 'Voice', language: 'en-US', localService: true },
    { identifier: 'mx-voice', name: 'Voice', language: 'es-MX', localService: true },
  ]),
}));

jest.mock('expo-router', () => ({
  ...jest.requireActual<object>('expo-router'),
  useLocalSearchParams: () => mockParams,
  // Shown for as long as it is mounted, with no navigator to cover it.
  useFocusEffect: (effect: () => void) =>
    jest.requireActual<typeof import('react')>('react').useEffect(effect, [effect]),
  useIsFocused: () => true,
  // The page title needs the app's navigator, which this test leaves out.
  Stack: { Screen: () => null },
}));

jest.mock('@/stories/library');
jest.mock('@/reader/moving');
jest.mock('@/heroes/books');

// Gone as soon as it closes: jsdom never ends the fade that would take it away.
jest.mock('@/heroes/KeepHeroDialog', () => {
  const { KeepHeroDialog } =
    jest.requireActual<typeof import('@/heroes/KeepHeroDialog')>('@/heroes/KeepHeroDialog');
  return {
    KeepHeroDialog: (props: ComponentProps<typeof KeepHeroDialog>) =>
      props.open ? <KeepHeroDialog {...props} /> : null,
  };
});

/** Who is signed in; nobody unless a test says so. */
let mockSession: object | null = null;
jest.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: {
      getSession: async () => ({ data: { session: mockSession } }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    },
  }),
}));

jest.mock('@/print/printBook', () => ({
  canPrint: true,
  coloringPage: () => Promise.resolve('data:image/png;base64,'),
  printBook: jest.fn(() => Promise.resolve()),
}));
const { printBook: mockPrintBook } = jest.requireMock<{ printBook: jest.Mock }>(
  '@/print/printBook',
);
// Pages wait five seconds before the next one opens; only the tests about that wait for it.
let mockWaits = false;
jest.mock('@/reader/settings', () => {
  const actual = jest.requireActual<typeof import('@/reader/settings')>('@/reader/settings');
  return {
    ...actual,
    pageWaitMs: (on: boolean) => (mockWaits ? actual.pageWaitMs(on) : 0),
  };
});
jest.mock('@/stories/choiceArt');
jest.mock('@/stories/translations');
const { mockLoad } = jest.requireMock<{ mockLoad: { fails: number } }>('@/stories/library');

/** Saves settings as another page would while the book stays open. */
let saveElsewhere: (changes: Partial<ReaderSettingsValues>) => Promise<unknown>;
function Elsewhere() {
  const ctrl = useController();
  useEffect(() => {
    saveElsewhere = (changes) => ctrl.fetch(saveReaderSettings, changes);
  }, [ctrl]);
  return null;
}

/** The reader, opened after a child tapped a vibe on the home page. */
function AfterPicking({ mood }: { readonly mood: Mood }) {
  const [picked, pick] = useWorldMood();
  const pickIt = useEffectEvent(() => pick(mood));
  useEffect(() => pickIt(), []);
  return picked ? <Reader /> : null;
}

function renderReader(book?: string, picked?: Mood, resume?: '1') {
  Object.assign(mockParams, { book, resume });
  render(
    <DataProvider>
      <ThemeRoot>
        {picked ? <AfterPicking mood={picked} /> : <Reader />}
        <Elsewhere />
      </ThemeRoot>
    </DataProvider>,
  );
}

async function openAs(name: string) {
  await nameHero(name);
  fireEvent.click(screen.getByRole('button', { name: /Open the book/ }));
}

async function nameHero(name: string) {
  fireEvent.change(await screen.findByPlaceholderText("Child's name"), {
    target: { value: name },
  });
  await pastHero();
}

/** Goes from making the hero to the cover, in a book that stars the child. */
async function pastHero() {
  await screen.findByRole('button', { name: /Open the book|Next: how to read it/ });
  const next = screen.queryByRole('button', { name: 'Next: how to read it' });
  if (next) fireEvent.click(next);
}

async function openInSpanish(name: string) {
  fireEvent.change(await screen.findByPlaceholderText('Nombre del niño o la niña'), {
    target: { value: name },
  });
  fireEvent.click(screen.getByRole('button', { name: /Abrir el libro/ }));
}

const nextInSpanish = () =>
  fireEvent.click(screen.getByRole('button', { name: 'Página siguiente' }));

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

// By label: finding a button by role reads every element's styles, half a second on a full page.
const next = () => fireEvent.click(screen.getByLabelText('Next page'));

const { speak, isSpeakingAsync } = jest.requireMock<{
  speak: jest.Mock;
  isSpeakingAsync: jest.Mock<() => Promise<boolean>>;
}>('expo-speech');

/** What the narrator said last. */
const lastSaid = () => speak.mock.lastCall?.[0] as string | undefined;

/** The narrator reaches the end of what it was saying. */
function finishSaying() {
  const options = speak.mock.lastCall?.[1] as { onDone?: () => void } | undefined;
  act(() => options?.onDone?.());
}

/** At night: the narrator finishes the page, and the pause after it passes. */
function hearPage() {
  finishSaying();
  act(() => jest.advanceTimersByTime(5000));
}

/** At night: hear the page out, then turn it. */
function hearAndTurn() {
  hearPage();
  next();
}

/** Day or Night for the next book, as a grown-up would set it. */
function setMode(values: Partial<ModeSettingsValues>) {
  save('mode-settings', { choice: 'day', ...values });
}

/** Answers the grown-up question, whose factors are 12 and 3 with Math.random at 0. */
function answerGrownUpQuestion() {
  fireEvent.change(screen.getByLabelText('Grown-ups only: what is 12 × 3?'), {
    target: { value: '36' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Open' }));
}

describe('a spooky book', () => {
  // Stands in for the real ones, so these tests don't depend on which are in the library.
  const shelf = spookyBooks as Set<string>;
  beforeEach(() => {
    localStorage.clear();
    for (const name of ['reader-settings', 'spooky-books']) save(name, {});
    setMode({ choice: 'day' });
    shelf.add('night-bakery');
    jest.spyOn(Math, 'random').mockReturnValue(0);
  });
  afterEach(() => {
    shelf.delete('night-bakery');
    jest.restoreAllMocks();
  });

  // By text: finding a button by role reads every element's styles, which is slow on a busy computer.
  const locked = () => screen.findByText(/a bit spooky/);

  it.each([undefined, 'pre', 'K', '1', '2'])('is locked for grade %s', async (grade) => {
    if (grade) save('reader-settings', { name: 'Mia', grade });
    renderReader('night-bakery');
    expect(await locked()).toBeTruthy();
    expect(screen.queryByText(/Open the book/)).toBeNull();
  });

  it.each(['3', '4', '5'])('opens for grade %s', async (grade) => {
    save('reader-settings', { name: 'Mia', grade });
    renderReader('night-bakery');
    expect(await screen.findByText(/Open the book/)).toBeTruthy();
  });

  it('opens early when a grown-up answers, and stays open', async () => {
    save('reader-settings', { name: 'Mia', grade: '1' });
    renderReader('night-bakery');
    await locked();
    fireEvent.click(screen.getByText('Grown-ups: open this book'));
    answerGrownUpQuestion();
    expect(await screen.findByText(/Open the book/)).toBeTruthy();
    cleanup();
    renderReader('night-bakery');
    expect(await screen.findByText(/Open the book/)).toBeTruthy();
  });
});

describe('Reader', () => {
  beforeEach(() => {
    mockWaits = false;
    localStorage.clear();
    // This visit's saves outlive the browser's storage, so start each test afresh.
    for (const name of ['reader-settings', 'stickers', 'goals', 'prizes', 'tonight', 'open-books'])
      save(name, {});
    for (const book of ['collected-clouds', 'night-the-stars-fell-down', 'night-bakery'])
      save(`bookmark:${book}`, {});
    setMode({ choice: 'day' });
    mockSession = null;
    jest.mocked(Speech.speak).mockClear();
    jest.mocked(Speech.stop).mockClear();
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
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

  it('doesn’t ask again for a name setup already saved, but lets it change', async () => {
    save('reader-settings', { name: 'Mia', grade: '1', words: 'right' });
    renderReader('night-bakery');
    expect(await screen.findByText(/Starring Mia · 1st grade/)).toBeTruthy();
    expect(screen.queryByPlaceholderText("Child's name")).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Change' }));
    expect((screen.getByPlaceholderText("Child's name") as HTMLInputElement).value).toBe('Mia');
  });

  it('lets only a grown-up move a child up to the grades with spooky books', async () => {
    jest.spyOn(Math, 'random').mockReturnValue(0);
    save('reader-settings', { name: 'Mia', grade: '1', words: 'right' });
    renderReader('night-bakery');
    fireEvent.click(await screen.findByRole('button', { name: 'Change' }));
    const grade = (name: string) => screen.getByRole('radio', { name });
    fireEvent.click(grade('2nd'));
    expect(grade('2nd').getAttribute('aria-checked')).toBe('true');
    expect(screen.queryByText(/Grown-ups only/)).toBeNull();

    fireEvent.click(grade('4th'));
    expect(grade('4th').getAttribute('aria-checked')).toBe('false');
    expect(grade('2nd').getAttribute('aria-checked')).toBe('true');
    answerGrownUpQuestion();
    expect(grade('4th').getAttribute('aria-checked')).toBe('true');
    expect(screen.queryByText(/Grown-ups only/)).toBeNull();
  });

  it('asks a grown-up on a first visit too, before any name is saved', async () => {
    renderReader('night-bakery');
    fireEvent.click(await screen.findByRole('radio', { name: '3rd' }));
    expect(screen.getByRole('radio', { name: '3rd' }).getAttribute('aria-checked')).toBe('false');
    expect(screen.getByText(/Grown-ups only/)).toBeTruthy();
  });

  it('opens straight away as the saved hero', async () => {
    save('reader-settings', { name: 'Mia', grade: 'K', words: 'right' });
    renderReader('night-bakery');
    fireEvent.click(await screen.findByRole('button', { name: /Open the book/ }));
    expect(await screen.findByRole('button', { name: 'Next page' })).toBeTruthy();
  });

  it('shows two pages with both pictures from 3rd grade, and reads both aloud', async () => {
    save('reader-settings', { name: 'Mia', grade: '3', words: 'right' });
    renderReader('collected-clouds');
    await openAs('Mia');
    expect(await screen.findByLabelText('Page 1 of 8')).toBeTruthy();
    expect(screen.getByLabelText('Page 2 of 8')).toBeTruthy();
    const { text } = clouds;
    const both = text['6-7'].challenging.slice(0, 2).join(' ').replaceAll('{name}', 'Mia');
    await waitFor(() => expect(lastSaid()).toBe(both));
  });

  it('shows the words of two pages with one picture in a chapter book', async () => {
    save('reader-settings', { name: 'Mia', grade: '4', bookLook: 'chapter' });
    renderReader('collected-clouds');
    await openAs('Mia');
    expect(await screen.findByLabelText('Page 1 of 8')).toBeTruthy();
    expect(screen.queryByLabelText('Page 2 of 8')).toBeNull();
    const second = clouds.text['8-9'].harder[1]!.replaceAll('{name}', 'Mia');
    expect(screen.getByText(words(second))).toBeTruthy();
  });

  it('says when a book could not open, and opens it on try again', async () => {
    mockLoad.fails = 1;
    renderReader('night-bakery');
    fireEvent.click(await screen.findByRole('button', { name: 'Try again' }));
    expect(await screen.findByPlaceholderText("Child's name")).toBeTruthy();
  });

  it('opens only once the hero has a name', async () => {
    renderReader('secret-garden-kingdom');
    const open = await screen.findByRole('button', { name: /Open the book/ });
    expect(open.getAttribute('aria-disabled')).toBe('true');
    await openAs('Arya');
    expect(await screen.findByRole('button', { name: 'Next page' })).toBeTruthy();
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

  it('keeps what a grown-up changed elsewhere while the book was on its cover', async () => {
    save('reader-settings', { name: 'Mia', grade: '1' });
    renderReader('collected-clouds');
    await pastHero();
    const open = await screen.findByRole('button', { name: /Open the book/ });
    await act(async () => {
      await saveElsewhere({ grade: '2', autopilot: false });
    });
    fireEvent.click(open);
    await screen.findByRole('button', { name: 'Next page' });
    expect(loadSaved('reader-settings')).toMatchObject({
      name: 'Mia',
      grade: '2',
      autopilot: false,
    });
  });

  it('never takes a child’s real name away', async () => {
    renderReader('collected-clouds');
    await openAs('Harshit');
    expect(await screen.findByText(words(/^Harshit collects clouds in glass jars!/))).toBeTruthy();
  });

  it('stays on the cover, kindly, when the name box holds only words that are not kind', async () => {
    renderReader('secret-garden-kingdom');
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

  it('prints the book with the hero in it, ready to fold into a book unless picked otherwise', async () => {
    renderReader('collected-clouds');
    await nameHero('Arya');
    fireEvent.click(screen.getByRole('button', { name: /Print/ }));
    const fold = await screen.findByRole('radio', { name: '📖 Fold into a book' });
    expect(fold.getAttribute('aria-checked')).toBe('true');

    fireEvent.click(screen.getByRole('radio', { name: /One page, upright/ }));
    fireEvent.click(screen.getByRole('radio', { name: /Coloring book/ }));
    // Printing draws one coloring page, then waits until the test lets it finish.
    let finish = () => {};
    mockPrintBook.mockImplementationOnce((...args: unknown[]) => {
      const { finished } = args[3] as PrintSteps;
      return finished(1).then(() => new Promise<void>((resolve) => (finish = resolve)));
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
    // Leaving takes the print back, so its window can't open over the next page.
    const { wanted } = mockPrintBook.mock.calls.at(-1)![3] as PrintSteps;
    expect(wanted()).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Back to the cover' }));
    expect(await screen.findByRole('button', { name: /Open the book/ })).toBeTruthy();
    expect(wanted()).toBe(false);
    await act(async () => finish());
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

  it('reads the question and then each answer aloud', async () => {
    renderReader('collected-clouds');
    await openAs('Arya');
    next();
    jest.mocked(Speech.speak).mockClear();
    next();
    await screen.findByRole('button', { name: 'Stop reading' });
    const said = () => jest.mocked(Speech.speak).mock.calls.map(([text]) => text);
    expect(said()).toEqual([
      'Before chasing the storm cloud, does Arya grab a raincoat or an umbrella?',
    ]);
    // Each line starts the next when it is done.
    const done = () =>
      act(() =>
        (jest.mocked(Speech.speak).mock.calls.at(-1)![1] as { onDone: () => void }).onDone(),
      );
    done();
    done();
    expect(said().slice(1)).toEqual(['A raincoat?', 'Or an umbrella?']);
    done();
    expect(screen.getByRole('button', { name: 'Read it to me' })).toBeTruthy();
  });

  it('reads a translated book in its own language', async () => {
    save('language', { language: 'es' });
    renderReader('night-the-stars-fell-down');
    await openInSpanish('Arya');
    await waitFor(() => expect(Speech.speak).toHaveBeenCalledTimes(1));
    nextInSpanish();
    await waitFor(() => expect(Speech.speak).toHaveBeenCalledTimes(2));
    jest.mocked(Speech.speak).mockClear();
    nextInSpanish();
    await screen.findByRole('button', { name: 'Dejar de leer' });
    const done = async (lines: number) => {
      await waitFor(() => expect(Speech.speak).toHaveBeenCalledTimes(lines));
      act(() =>
        (jest.mocked(Speech.speak).mock.calls.at(-1)![1] as { onDone: () => void }).onDone(),
      );
    };
    await done(1);
    await done(2);
    await waitFor(() => expect(Speech.speak).toHaveBeenCalledTimes(3));
    expect(
      jest
        .mocked(Speech.speak)
        .mock.calls.map(([text]) => text)
        .slice(1),
    ).toEqual(['¿En un bolsillo?', '¿O en las manos?']);
    expect(jest.mocked(Speech.speak).mock.calls[0]![1]).toMatchObject({
      language: 'es-US',
      voice: 'mx-voice',
    });
  });

  it('says a tapped word of a translated book in its language, without the English word card', async () => {
    save('language', { language: 'es' });
    renderReader('night-the-stars-fell-down');
    await openInSpanish('Arya');
    fireEvent.click(screen.getAllByRole('button', { name: /^Hear the word / })[0]!);
    await waitFor(() =>
      expect(jest.mocked(Speech.speak).mock.calls[0]?.[1]).toMatchObject({ language: 'es-US' }),
    );
    expect(screen.queryByText('🐢 Say it slowly')).toBeNull();
  });

  it('stops reading when an answer is picked, and never stops a voice it did not start', async () => {
    setMode({ readByDay: false });
    renderReader('collected-clouds');
    await openAs('Arya');
    next();
    next();
    // Passing choice pages, read or not, leaves the voice alone.
    expect(Speech.stop).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Read it to me' }));
    await screen.findByRole('button', { name: 'Stop reading' });
    jest.mocked(Speech.stop).mockClear();
    fireEvent.click(screen.getByRole('radio', { name: /An umbrella/ }));
    expect(Speech.stop).toHaveBeenCalledTimes(1);
  });

  it('reads each page aloud by day as it opens', async () => {
    renderReader('collected-clouds');
    await openAs('Arya');
    expect(Speech.speak).toHaveBeenCalledTimes(1);
    expect(lastSaid()).toMatch(/^Arya collects clouds in glass jars!/);
    next();
    expect(Speech.speak).toHaveBeenCalledTimes(2);
    expect(lastSaid()).toMatch(/^Bump! The shelf wobbles/);
  });

  it('goes back to the page the child left by day', async () => {
    renderReader('collected-clouds');
    await openAs('Arya');
    next();
    // Turning back to the first page keeps the place.
    fireEvent.click(screen.getByRole('button', { name: 'Back a page' }));
    cleanup();
    renderReader('collected-clouds', undefined, '1');
    expect(await screen.findByText(words(/^Bump! The shelf wobbles/))).toBeTruthy();
  });

  it('goes back to the two pages that hold the one left in a picture at a time', async () => {
    save('reader-settings', { name: 'Mia', grade: '3' });
    save('bookmark:collected-clouds', { id: 'collected-clouds', page: 3, picks: [1] });
    renderReader('collected-clouds', undefined, '1');
    await waitFor(() => expect(Speech.speak).toHaveBeenCalled());
    for (const text of clouds.text['6-7'].challenging.slice(2, 4))
      expect(lastSaid()).toContain(text.replaceAll('{name}', 'Mia'));
  });

  it('goes on with the first two pages when the one left is the second', async () => {
    save('reader-settings', { name: 'Mia', grade: '3' });
    save('bookmark:night-bakery', { id: 'night-bakery', page: 1, picks: [] });
    renderReader('night-bakery');
    fireEvent.click(await screen.findByRole('button', { name: /Keep reading/ }));
    expect(await screen.findByLabelText('Next page')).toBeTruthy();
  });

  describe('with books left partway', () => {
    const left = { optional: false, mood: 'bedtime' };
    const stars = { ...left, book: 'night-the-stars-fell-down', page: 1 };
    const poppy = { ...left, book: 'star-who-couldnt-fall-asleep', page: 3 };

    /** A grown-up answers their quick question. */
    function askToSwap() {
      fireEvent.click(screen.getByRole('button', { name: /A grown-up can swap it/ }));
      const [, a, b] = screen.getByText(/^Grown-ups only/).textContent!.match(/(\d+) × (\d+)/)!;
      fireEvent.change(screen.getByRole('textbox'), {
        target: { value: `${Number(a) * Number(b)}` },
      });
      fireEvent.click(screen.getByRole('button', { name: 'Open' }));
    }

    const opens = async () =>
      expect(await screen.findByRole('button', { name: /Open the book/ })).toBeTruthy();

    it('lets a child leave one book and start a second', async () => {
      renderReader(stars.book);
      await openAs('Arya');
      next();
      expect(loadSaved('open-books')).toEqual([stars]);
      cleanup();
      renderReader('night-bakery');
      await opens();
    });

    it('keeps a third for after one of them, until a grown-up swaps one', async () => {
      save('open-books', [stars, poppy]);
      renderReader('night-bakery');
      expect(await screen.findByText('Let’s finish one first!')).toBeTruthy();
      expect(screen.queryByRole('button', { name: /Open the book/ })).toBeNull();
      const back = screen.getAllByRole('link', { name: /Keep reading/ });
      expect(back.map((link) => link.getAttribute('href'))).toEqual([
        `/read?book=${stars.book}&resume=1`,
        `/read?book=${poppy.book}&resume=1`,
      ]);
      askToSwap();
      fireEvent.click(screen.getByRole('button', { name: /Couldn’t Fall Asleep/ }));
      await opens();
      expect(loadSaved('open-books')).toEqual([stars]);
    });

    it('keeps the old place of a book started over until a page is turned', async () => {
      save('open-books', [stars]);
      save(`bookmark:${stars.book}`, { id: stars.book, page: 3, picks: [] });
      save('reader-settings', { name: 'Arya' });
      renderReader(stars.book);
      fireEvent.click(await screen.findByRole('button', { name: /Start over/ }));
      expect(loadSaved('open-books')).toEqual([stars]);
      next();
      expect(loadSaved('bookmark:night-the-stars-fell-down')).toMatchObject({ page: 1 });
    });

    it('still opens the books that are waiting', async () => {
      save('open-books', [stars, poppy]);
      renderReader(stars.book);
      await opens();
    });

    it('opens one left by day at bedtime too', async () => {
      save('open-books', [
        stars,
        poppy,
        { ...left, book: 'collected-clouds', page: 2, mood: 'daytime' },
      ]);
      renderReader('collected-clouds');
      expect(await screen.findByRole('button', { name: /how to read it/ })).toBeTruthy();
    });

    it('asks to finish the one book when a grown-up allows one', async () => {
      setMode({ unfinishedBooks: 1 });
      save('open-books', [stars]);
      renderReader('night-bakery');
      expect(await screen.findByText('Let’s finish this one first!')).toBeTruthy();
      askToSwap();
      await opens();
    });

    it('never counts one read before, tried by a visitor, or for another time of day', async () => {
      const others = ['dinosaur-who-ate-the-homework', 'big-robot-race'];
      save('open-books', [
        stars,
        { ...poppy, optional: true },
        ...others.map((book) => ({ book, page: 2, optional: false })),
      ]);
      renderReader('night-bakery');
      await opens();
    });

    it('counts a book on both shelves for the time of day it was read', async () => {
      const both = { ...left, book: 'collected-clouds', page: 2 };
      save('open-books', [stars, { ...both, mood: 'daytime' }]);
      renderReader('night-bakery');
      await opens();
      cleanup();
      save('open-books', [stars, both]);
      renderReader('night-bakery');
      expect(await screen.findByText('Let’s finish one first!')).toBeTruthy();
    });

    it('always opens a book the child has finished before', async () => {
      save('open-books', [stars, poppy]);
      save('stickers', { reads: { 'night-bakery': 1 } });
      renderReader('night-bakery');
      await opens();
    });

    it('opens any book when a grown-up set no limit', async () => {
      setMode({ unfinishedBooks: null });
      save('open-books', [stars, poppy]);
      renderReader('night-bakery');
      await opens();
    });
  });

  it('reads on by day, page after page and the question, until it is tapped off', async () => {
    setMode({ readByDay: false });
    renderReader('collected-clouds');
    await openAs('Arya');
    next();
    expect(Speech.speak).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Back a page' }));
    fireEvent.click(screen.getByRole('button', { name: 'Read this page to me' }));
    const first = lastSaid();
    // By day the next page never waits for the voice.
    next();
    expect(Speech.speak).toHaveBeenCalledTimes(2);
    expect(lastSaid()).not.toBe(first);
    next();
    expect(lastSaid()).toMatch(/\?$/);
    // Tapping the question's voice off ends it for the pages after too.
    fireEvent.click(screen.getByRole('button', { name: 'Stop reading' }));
    jest.mocked(Speech.speak).mockClear();
    fireEvent.click(screen.getByRole('radio', { name: /An umbrella/ }));
    expect(Speech.speak).not.toHaveBeenCalled();
  });

  it('can be tapped off by day after a page is read, and leaves a page a tapped word cut', async () => {
    setMode({ readByDay: false });
    jest.useFakeTimers();
    renderReader('collected-clouds');
    await openAs('Arya');
    fireEvent.click(screen.getByRole('button', { name: 'Read this page to me' }));
    fireEvent.click(screen.getAllByRole('button', { name: /^Hear the word / })[0]!);
    act(() => jest.advanceTimersByTime(10_000));
    expect(Speech.speak).toHaveBeenCalledTimes(2);
    next();
    hearPage();
    fireEvent.click(screen.getByRole('button', { name: 'Stop reading' }));
    next();
    expect(Speech.speak).toHaveBeenCalledTimes(3);
  });

  // Turns many pages, each a run of tappable words, so it needs longer than the default on CI.
  it('saves the place at bedtime and offers it next time', async () => {
    jest.useFakeTimers();
    setMode({ choice: 'night', nightInteraction: 'full' });
    renderReader('night-the-stars-fell-down');
    await openAs('Arya');
    hearAndTurn();
    hearAndTurn();
    fireEvent.click(screen.getByRole('radio', { name: /In a pocket/ }));
    for (let i = 0; i < 4; i++) hearAndTurn();
    fireEvent.click(screen.getByRole('radio', { name: /A wave/ }));
    hearAndTurn();
    hearAndTurn();
    fireEvent.click(screen.getByRole('button', { name: /Save my place/ }));
    expect(await screen.findByText('Sweet dreams, Arya.')).toBeTruthy();

    cleanup();
    renderReader('night-the-stars-fell-down');
    fireEvent.click(await screen.findByRole('button', { name: /Keep reading/ }));
    expect(await screen.findByText(words(/It was keeping my toes warm/))).toBeTruthy();
  }, 20_000);

  it('keeps a bedtime page five seconds and until the narrator finishes, with a filling moon', async () => {
    jest.useFakeTimers();
    mockWaits = true;
    setMode({ choice: 'night', nightInteraction: 'full' });
    renderReader('night-the-stars-fell-down');
    await openAs('Arya');
    const nextButton = () => screen.getByLabelText(/Listen to this page|Next page/);
    expect(nextButton().textContent).toContain('🎧');
    act(() => jest.advanceTimersByTime(2000));
    finishSaying();
    expect(nextButton().textContent).toContain('🌑');
    act(() => jest.advanceTimersByTime(1500));
    expect(nextButton().textContent).toMatch(/[🌒🌓🌔]/u);
    act(() => jest.advanceTimersByTime(1000));
    expect(screen.queryByLabelText('Next page')).toBeNull();
    act(() => jest.advanceTimersByTime(600));
    fireEvent.click(screen.getByLabelText('Next page'));
    // A page read for longer than that opens the next one after a breath.
    act(() => jest.advanceTimersByTime(9000));
    finishSaying();
    act(() => jest.advanceTimersByTime(900));
    expect(screen.queryByLabelText('Next page')).toBeNull();
    act(() => jest.advanceTimersByTime(200));
    expect(screen.getByLabelText('Next page')).toBeTruthy();
  });

  it('opens the next bedtime page as the narrator finishes when the wait is off', async () => {
    jest.useFakeTimers();
    mockWaits = true;
    setMode({ choice: 'night', nightInteraction: 'full' });
    save('reader-settings', { pageWait: false });
    renderReader('night-the-stars-fell-down');
    await openAs('Arya');
    finishSaying();
    act(() => jest.advanceTimersByTime(0));
    expect(screen.getByLabelText('Next page')).toBeTruthy();
  });

  it('keeps a page five seconds by day from when it opens, so pages can’t be flipped through', async () => {
    jest.useFakeTimers();
    mockWaits = true;
    setMode({ choice: 'day' });
    renderReader('collected-clouds');
    await openAs('Arya');
    const back = () => screen.getByRole('button', { name: 'Back a page' });
    const resting = screen.getByLabelText('Next page, in a moment');
    expect(resting.textContent).toContain('🌑');
    fireEvent.click(resting);
    // Still on the first page, which has nothing to go back to.
    expect(back().getAttribute('aria-disabled')).toBe('true');
    act(() => jest.advanceTimersByTime(4900));
    expect(screen.queryByLabelText('Next page')).toBeNull();
    act(() => jest.advanceTimersByTime(200));
    next();
    // The new page rests too, then a page already rested turns freely.
    expect(await screen.findByLabelText('Next page, in a moment')).toBeTruthy();
    expect(back().getAttribute('aria-disabled')).not.toBe('true');
    fireEvent.click(back());
    expect(screen.getByLabelText('Next page')).toBeTruthy();
  });

  it('says a tapped word and shows its sound parts and meaning', async () => {
    renderReader('collected-clouds');
    await openAs('Arya');
    fireEvent.click(screen.getAllByRole('button', { name: 'Hear the word elephant' })[0]!);
    expect(await screen.findByText('⭐ A huge gray animal with a long trunk.')).toBeTruthy();
    expect(Speech.speak).toHaveBeenCalledWith('elephant', expect.anything());
    expect(screen.getByRole('button', { name: 'Hear phant' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  });

  it('never stops a page for a read-aloud turn: reading is for relaxing', async () => {
    renderReader('collected-clouds');
    await openAs('Arya');
    expect(screen.queryByRole('button', { name: 'Read this page out loud' })).toBeNull();
    next();
    expect(await screen.findByText(words(/^Bump! The shelf wobbles/))).toBeTruthy();
  });

  it('asks no reading help questions on a book’s cover', async () => {
    save('reader-settings', { name: 'Mia' });
    renderReader('collected-clouds');
    await pastHero();
    await screen.findByRole('button', { name: /Open the book/ });
    expect(screen.queryByRole('button', { name: /Reading help/ })).toBeNull();
    expect(screen.queryByRole('radio', { name: /Every page/ })).toBeNull();
  });

  it('reads every page aloud at night, and asks no questions in Just listen', async () => {
    jest.useFakeTimers();
    setMode({ choice: 'night', nightInteraction: 'listen', lightsOff: false });
    renderReader('collected-clouds');
    await openAs('Arya');
    expect(lastSaid()).toMatch(/^Arya collects clouds in glass jars!/);
    // The next page waits for the narrator, then turns by itself.
    expect(screen.queryByRole('button', { name: 'Next page' })).toBeNull();
    hearPage();
    hearPage();
    // The story picked its own path: no question, and its first answer's line.
    expect(screen.queryByRole('radiogroup')).toBeNull();
    expect(lastSaid()).toMatch(/^Arya zips up a sunny yellow raincoat/);
  });

  it('keeps a night page shut while the narrator reads it again', async () => {
    jest.useFakeTimers();
    setMode({ choice: 'night', nightInteraction: 'full', lightsOff: false });
    renderReader('collected-clouds');
    await openAs('Arya');
    const first = speak.mock.lastCall?.[1] as { onDone: () => void };
    fireEvent.click(screen.getByRole('button', { name: 'Read this page to me' }));
    // The first reading was cut off: that is not the page being heard.
    act(() => first.onDone());
    act(() => jest.advanceTimersByTime(5000));
    expect(screen.queryByRole('button', { name: 'Next page' })).toBeNull();
    hearPage();
    expect(screen.getByRole('button', { name: 'Next page' })).toBeTruthy();
  });

  it('reads a night page again when a tapped word cuts in', async () => {
    jest.useFakeTimers();
    setMode({ choice: 'night', nightInteraction: 'full', lightsOff: false });
    renderReader('collected-clouds');
    await openAs('Arya');
    const page = lastSaid();
    // The voice is still saying the tapped word at the first two checks.
    isSpeakingAsync.mockResolvedValueOnce(true).mockResolvedValueOnce(true);
    fireEvent.click(screen.getAllByRole('button', { name: /^Hear the word / })[0]!);
    const word = lastSaid();
    await act(async () => {
      await jest.advanceTimersByTimeAsync(2000);
    });
    expect(lastSaid()).toBe(word);
    await act(async () => {
      await jest.advanceTimersByTimeAsync(5000);
    });
    // Still shut, and the narrator starts the page over.
    expect(screen.queryByRole('button', { name: 'Next page' })).toBeNull();
    expect(lastSaid()).toBe(page);
    hearPage();
    expect(screen.getByRole('button', { name: 'Next page' })).toBeTruthy();
  });

  it('puts the stories to sleep once tonight’s stories are read', async () => {
    setMode({ choice: 'night', storiesPerNight: 2 });
    save('tonight', { night: nightOf(new Date()), finished: 2 });
    renderReader('collected-clouds');
    expect(await screen.findByText('The stories are asleep now.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Open the book/ })).toBeNull();
  });

  it('keeps the stories asleep when a child taps adventure at night', async () => {
    setMode({ choice: 'night', storiesPerNight: 2 });
    save('tonight', { night: nightOf(new Date()), finished: 2 });
    renderReader('collected-clouds', 'daytime');
    expect(await screen.findByText('The stories are asleep now.')).toBeTruthy();
  });

  it('counts a story toward tonight even when a child tapped adventure', async () => {
    setMode({ choice: 'night', storiesPerNight: 2 });
    renderReader('collected-clouds', 'daytime');
    await openAs('Arya');
    next();
    next();
    fireEvent.click(screen.getByRole('radio', { name: /An umbrella/ }));
    for (let i = 0; i < 4; i++) next();
    fireEvent.click(screen.getAllByRole('radio')[0]!);
    next();
    next();
    expect(await screen.findByText('Adventure complete, Arya!')).toBeTruthy();
    expect(loadSaved<{ finished: number }>('tonight')?.finished).toBe(1);
  });

  it('shows on the cover where Autopilot moved the words, and starts over from a pick', async () => {
    save('reader-settings', { name: 'Arya', grade: '2', words: 'right', wordLevel: '4' });
    renderReader('night-bakery');
    fireEvent.click(await screen.findByRole('button', { name: 'Change' }));
    const words = within(screen.getByRole('radiogroup', { name: 'Words' }));
    const picked = () =>
      words.getAllByRole('radio').filter((each) => each.getAttribute('aria-checked') === 'true');
    expect(picked()).toEqual([]);
    fireEvent.click(words.getByRole('radio', { name: /Just right/ }));
    expect(picked()).toHaveLength(1);
    fireEvent.click(screen.getByRole('button', { name: /Open the book/ }));
    await waitFor(() =>
      expect(loadSaved('reader-settings')).toMatchObject({ words: 'right', wordLevel: null }),
    );
  });

  it('asks a sleepy child if it’s time to sleep, and puts the stories to sleep on yes', async () => {
    jest.useFakeTimers();
    setMode({ choice: 'night', nightInteraction: 'listen', lightsOff: false, storiesPerNight: 3 });
    renderReader('collected-clouds');
    await openAs('Arya');
    for (let i = 0; i < 8; i++) hearPage();
    expect(
      await screen.findByText('Are you tired yet, Arya? Let’s continue tomorrow.'),
    ).toBeTruthy();
    expect(lastSaid()).toBe('Are you tired yet, Arya? Let’s continue tomorrow.');
    fireEvent.click(screen.getByRole('button', { name: /Yes, goodnight/ }));
    expect(await screen.findByText('The stories will be here tomorrow night.')).toBeTruthy();
    expect(loadSaved<{ sleepy: boolean }>('tonight')?.sleepy).toBe(true);
    cleanup();
    renderReader('night-bakery');
    expect(await screen.findByText('The stories are asleep now.')).toBeTruthy();
  });

  it('lets a child say not yet', async () => {
    jest.useFakeTimers();
    setMode({ choice: 'night', nightInteraction: 'listen', lightsOff: false, storiesPerNight: 2 });
    renderReader('collected-clouds');
    await openAs('Arya');
    for (let i = 0; i < 8; i++) hearPage();
    fireEvent.click(await screen.findByRole('button', { name: /Not yet/ }));
    expect(screen.queryByText(/Are you tired yet/)).toBeNull();
  });

  it('says goodnight after the night’s last story, without asking', async () => {
    jest.useFakeTimers();
    setMode({ choice: 'night', nightInteraction: 'listen', lightsOff: false, storiesPerNight: 2 });
    save('tonight', { night: nightOf(new Date()), finished: 1 });
    renderReader('collected-clouds');
    await openAs('Arya');
    for (let i = 0; i < 8; i++) hearPage();
    expect(
      await screen.findByText(
        'That was tonight’s last story. The stories will be here tomorrow night.',
      ),
    ).toBeTruthy();
    expect(screen.queryByText(/Are you tired yet/)).toBeNull();
    expect(speak.mock.calls.join()).not.toMatch(/Are you tired yet/);
  });

  it('never asks if a grown-up turned the question off', async () => {
    jest.useFakeTimers();
    setMode({
      choice: 'night',
      nightInteraction: 'listen',
      lightsOff: false,
      storiesPerNight: 3,
      sleepyNudges: false,
    });
    renderReader('collected-clouds');
    await openAs('Arya');
    for (let i = 0; i < 8; i++) hearPage();
    expect(await screen.findByText(/Goodnight, Arya/)).toBeTruthy();
    expect(screen.queryByText(/Are you tired yet/)).toBeNull();
  });

  it('turns the lights off for the last page at night, then says goodnight', async () => {
    jest.useFakeTimers();
    setMode({ choice: 'night', nightInteraction: 'listen', lightsOff: true, storiesPerNight: 1 });
    renderReader('collected-clouds');
    await openAs('Arya');
    for (let i = 0; i < 7; i++) hearPage();
    expect(await screen.findByText('Lights off. Just listen.')).toBeTruthy();
    finishSaying();
    expect(lastSaid()).toBe('Goodnight, Arya. Sleep tight.');
    finishSaying();
    expect(await screen.findByText('Sweet dreams.')).toBeTruthy();
    // The book counts as tonight's story, and the lights can come back on.
    fireEvent.click(screen.getByRole('button', { name: /Lights on/ }));
    expect(await screen.findByText('Goodnight, Arya.')).toBeTruthy();
    // Only a prize opens at bedtime, as soon as it is won. Stickers wait for the day.
    expect(await screen.findByText('Pick a box!')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /sticker page/ })).toBeNull();
  });

  it('ends the book in the dark if the voice is cut off there', async () => {
    jest.useFakeTimers();
    setMode({ choice: 'night', nightInteraction: 'listen', lightsOff: true, storiesPerNight: 1 });
    renderReader('collected-clouds');
    await openAs('Arya');
    for (let i = 0; i < 7; i++) hearPage();
    expect(await screen.findByText('Lights off. Just listen.')).toBeTruthy();
    const page = lastSaid();
    act(() => (speak.mock.lastCall?.[1] as { onStopped: () => void }).onStopped());
    expect(await screen.findByText('Sweet dreams.')).toBeTruthy();
    expect(lastSaid()).toBe(page);
  });

  it('asks if the child is tired, and goes dark only in the night’s last story, as a family starts', async () => {
    jest.useFakeTimers();
    setMode({ choice: 'night', nightInteraction: 'listen' });
    renderReader('collected-clouds');
    await openAs('Arya');
    for (let i = 0; i < 8; i++) hearPage();
    expect(
      await screen.findByText('Are you tired yet, Arya? Let’s continue tomorrow.'),
    ).toBeTruthy();
    expect(screen.queryByText('Lights off. Just listen.')).toBeNull();
    cleanup();

    save('tonight', { night: nightOf(new Date()), finished: 2 });
    renderReader('collected-clouds');
    await openAs('Arya');
    for (let i = 0; i < 7; i++) hearPage();
    expect(await screen.findByText('Lights off. Just listen.')).toBeTruthy();
  });

  /** Reads the short book through by day. */
  async function readThrough() {
    await openAs('Arya');
    next();
    next();
    fireEvent.click(screen.getByRole('radio', { name: /An umbrella/ }));
    for (let i = 0; i < 4; i++) next();
    fireEvent.click(screen.getAllByRole('radio')[0]!);
    next();
    next();
    expect(await screen.findByText('Adventure complete, Arya!')).toBeTruthy();
  }

  it('gives a sticker for a story finished by day, and opens the sticker page after it', async () => {
    renderReader('collected-clouds');
    await readThrough();
    expect(await screen.findByText('You finished a book, so you get a sticker!')).toBeTruthy();
    // A child's first book also gives a present.
    expect(await screen.findByText('You reached a goal!')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Go to my sticker page/ }));
    expect(await screen.findByText('My stickers')).toBeTruthy();
    expect(await screen.findByText(/Drag it anywhere you like/)).toBeTruthy();
  }, 15_000);

  describe('in a book that stars the child', () => {
    const makeHero = async () => {
      fireEvent.change(await screen.findByPlaceholderText("Child's name"), {
        target: { value: 'Arya' },
      });
      fireEvent.click(screen.getByRole('radio', { name: 'Braids' }));
      fireEvent.click(screen.getByRole('button', { name: 'Next: how to read it' }));
    };

    /** How many pictures of a drawing show, by its name. */
    const drawings = (name: keyof typeof dinosaur.pieces) =>
      document.querySelectorAll(`img[src*="${dinosaur.pieces[name]}"]`).length;

    it('makes the hero first, then opens the book, then shows them in the pictures', async () => {
      renderReader('dinosaur-who-ate-the-homework');
      await makeHero();
      expect(await screen.findByText(/Starring Arya/)).toBeTruthy();
      // Reading choices are the grown-up's, in Settings, not on the cover.
      expect(screen.queryByText('School grade')).toBeNull();
      fireEvent.click(screen.getByRole('button', { name: /Open the book/ }));
      expect(drawings('hair-braids-dark')).toBeGreaterThan(0);
    });

    it('waits, kindly, while the name box holds only words that are not kind', async () => {
      renderReader('dinosaur-who-ate-the-homework');
      await nameHero('stupid');
      expect(screen.getByTestId('tucked-away')).toBeTruthy();
      expect(screen.queryByRole('button', { name: /Open the book/ })).toBeNull();
    });

    it('invites a grown-up without an account to keep the hero, and takes no for an answer', async () => {
      renderReader('dinosaur-who-ate-the-homework');
      await makeHero();
      fireEvent.click(await screen.findByRole('button', { name: /Open the book/ }));
      for (let page = 0; page < 8; page++) next();
      expect(await screen.findByText('Adventure complete, Arya!')).toBeTruthy();
      expect(screen.queryByText('Keep Arya, the hero')).toBeNull();
      expect(
        await screen.findByText('Keep Arya, the hero', undefined, { timeout: 5000 }),
      ).toBeTruthy();
      fireEvent.click(screen.getByRole('button', { name: 'Maybe later' }));
      await waitFor(() => expect(screen.queryByText('Keep Arya, the hero')).toBeNull());
    }, 15_000);

    it('goes straight to the cover for a family that keeps its hero', async () => {
      mockSession = { user: { email: 'parent@example.com' } };
      renderReader('dinosaur-who-ate-the-homework');
      await makeHero();
      expect(await screen.findByText(/Starring Arya/)).toBeTruthy();
      await waitFor(() => expect(loadSaved('hero-look')).toMatchObject({ hair: 'braids' }));
      // Until the book is opened again, back still leads to the hero they just made.
      expect(screen.getByText('Step 2 of 2')).toBeTruthy();
      cleanup();
      renderReader('dinosaur-who-ate-the-homework');
      expect(await screen.findByText(/Starring Arya/)).toBeTruthy();
      expect(screen.queryByText('Step 2 of 2')).toBeNull();
    });

    it('stars the saved character without asking for the name or look again', async () => {
      const { hair } = kidLayers.girl;
      const look = { ...startingLook('girl'), hairStyle: hair.indexOf('Two braids') };
      save('avatar', lookToSaved(look));
      save('reader-settings', { name: 'Arya' });
      renderReader('dinosaur-who-ate-the-homework');
      fireEvent.click(await screen.findByRole('button', { name: /Open the book/ }));
      expect(drawings('hair-braids-dark')).toBeGreaterThan(0);
    });

    it('asks who the hero is when a kept hero has no name', async () => {
      save('hero-look', { hair: 'braids' });
      renderReader('dinosaur-who-ate-the-homework');
      expect(await screen.findByPlaceholderText("Child's name")).toBeTruthy();
    });
  });

  it('sends a child who knows a book by heart to read it out loud in learning mode', async () => {
    save('stickers', { stickers: [], reads: { 'collected-clouds': 3 } });
    renderReader('collected-clouds');
    await readThrough();
    const link = await screen.findByRole('link', { name: /Read it out loud/ });
    expect(link.getAttribute('href')).toBe('/learn?book=collected-clouds');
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
