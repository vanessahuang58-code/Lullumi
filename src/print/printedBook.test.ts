import { beforeAll, describe, expect, it, jest } from '@jest/globals';

import { loadBook, type Book, type Picture } from '@/reader/books';
import { answerLabels, grownUpsNote } from '@/stories/starter/reading';

import {
  defaultPrintOptions,
  printDocument,
  printedPages,
  toSides,
  type PrintedPage,
} from './printedBook';

jest.mock('@/stories/library');
jest.mock('@/reader/moving');
jest.mock('@/heroes/books');

let clouds: Book;
let stars: Book;
const version = { age: '4-5', level: 'simple' } as const;

/** The same book, as one whose pages aren't painted: its cover on every page. */
let unpainted: Book;

beforeAll(async () => {
  clouds = (await loadBook('collected-clouds'))!;
  stars = (await loadBook('night-the-stars-fell-down'))!;
  unpainted = {
    story: clouds.story,
    pictures: clouds.pictures.map(() => clouds.pictures[0]!),
  };
});

describe('printedPages', () => {
  it('prints the cover, every page with the hero’s name, each question, and the end', () => {
    const pages = printedPages(clouds, 'Arya', version);
    expect(pages[0]).toMatchObject({ kind: 'cover', title: clouds.story.title, hero: 'Arya' });
    const storyPages = pages.filter((page) => page.kind === 'page');
    expect(storyPages).toHaveLength(clouds.story.scenes.length);
    expect(storyPages[0]).toMatchObject({ number: 1, picture: clouds.pictures[0] });
    expect(storyPages.every((page) => !page.text.includes('{name}'))).toBe(true);
    expect(pages.find((page) => page.kind === 'question')).toMatchObject({
      ask: 'Before chasing the storm cloud, does Arya grab a raincoat or an umbrella?',
    });
    expect(pages.at(-1)?.kind).toBe('end');
  });

  it('ends with goodnight after a bedtime book and a cheer after a daytime one', () => {
    const last = (book: Book) => printedPages(book, 'Arya', version).at(-1);
    expect(last(stars)).toMatchObject({ kind: 'end', farewell: 'Goodnight, Arya.' });
    expect(last(clouds)).toMatchObject({ kind: 'end', farewell: 'Adventure complete, Arya!' });
    expect(last(clouds)).toMatchObject({ note: grownUpsNote(clouds.story) });
  });

  it('prints every answer with its icon, for the child to circle', () => {
    const question = printedPages(clouds, 'Arya', version).find((page) => page.kind === 'question');
    const moment = clouds.story.choices![0]!;
    expect(question).toMatchObject({ options: answerLabels(moment, 'Arya') });
    expect(answerLabels(moment, 'Arya')[0]).toBe(
      `${moment.options[0].icon} ${moment.options[0].label}`,
    );
  });

  it('asks the question right after the page it follows', () => {
    const pages = printedPages(clouds, 'Arya', version);
    const at = pages.findIndex((page) => page.kind === 'question');
    expect(pages[at - 1]).toMatchObject({
      kind: 'page',
      number: clouds.story.choices![0]!.afterPage,
    });
  });

  it('gives a picture that already showed a frame to draw in instead', () => {
    const pages = printedPages(unpainted, 'Arya', version).filter((page) => page.kind === 'page');
    expect(pages[0]?.picture).toBe(clouds.pictures[0]);
    expect(pages.slice(1).every((page) => page.picture === undefined)).toBe(true);
  });
});

describe('toSides', () => {
  /** A book of this many pages: the cover, numbered pages, The End. */
  const bookOf = (count: number): readonly PrintedPage[] => [
    { kind: 'cover', title: 'Clouds', hero: 'Arya', picture: 'cover' },
    ...Array.from({ length: count - 2 }, (_, at) => ({
      kind: 'page' as const,
      number: at + 1,
      picture: undefined,
      text: `Page ${at + 1}`,
    })),
    { kind: 'end', farewell: 'Goodnight', note: '' },
  ];

  /**
   * The pages in the order a reader meets them: the sheets stacked with the
   * first on the outside, folded once, then turned leaf by leaf.
   */
  function foldAndRead(
    sides: readonly (readonly PrintedPage[])[],
    sidesPerSheet: 1 | 2,
  ): readonly PrintedPage[] {
    const front: (PrintedPage | undefined)[] = [];
    const back: (PrintedPage | undefined)[] = [];
    for (let at = 0; at < sides.length; at += sidesPerSheet) {
      const outside = sides[at]!;
      const inside = sidesPerSheet === 2 ? sides[at + 1]! : [];
      // The right half's outside and the left half inside it are one leaf; the rest, its partner.
      front.push(outside[1], inside[0]);
      back.unshift(inside[1], outside[0]);
    }
    return [...front, ...back].filter((page) => page !== undefined);
  }

  it.each([
    ['fold', 1],
    ['foldBothSides', 2],
  ] as const)('reads in order once folded, cover to The End (%s)', (layout, sidesPerSheet) => {
    for (let count = 9; count <= 24; count++) {
      const book = bookOf(count);
      const read = foldAndRead(toSides(book, layout), sidesPerSheet);
      expect(read.filter((page) => page.kind !== 'draw')).toEqual(book);
      expect(read.at(-1)?.kind).toBe('end');
      expect(read.length % (2 * sidesPerSheet)).toBe(0);
      expect(read.length - count).toBeLessThan(2 * sidesPerSheet);
    }
  });

  it('prints 12 pages on 6 sheets, or on both sides of 3', () => {
    const book = bookOf(12);
    expect(toSides(book, 'fold')).toHaveLength(6);
    expect(toSides(book, 'foldBothSides')).toHaveLength(3 * 2);
    expect(toSides(book, 'fold')[0]).toEqual([book[11], book[0]]);
    expect(toSides(book, 'foldBothSides')[1]).toEqual([book[1], book[10]]);
  });

  it('gives each spare page its own drawing idea', () => {
    const spare = toSides(bookOf(9), 'foldBothSides')
      .flat()
      .flatMap((page) => (page.kind === 'draw' ? [page.idea] : []));
    expect(new Set(spare).size).toBe(3);
  });

  it('carries a page with too many words on over the next, between sentences', () => {
    const sentences = Array.from(
      { length: 60 },
      (_, at) => `“This is sentence ${at + 1}!” she says.`,
    );
    const book = bookOf(12).map((page) =>
      page.kind === 'page' && page.number === 3 ? { ...page, text: sentences.join(' ') } : page,
    );
    const read = foldAndRead(toSides(book, 'foldBothSides'), 2);
    const at = read.findIndex((page) => page.kind === 'more');
    const [start, more] = [read[at - 1]!, read[at]!];
    if (start.kind !== 'page' || more.kind !== 'more') throw new Error('not carried on');
    expect(start.number).toBe(3);
    expect(`${start.text} ${more.text}`).toBe(sentences.join(' '));
    expect(more.text).toMatch(/^“This is/);
    expect(Math.abs(start.text.length - more.text.length)).toBeLessThan(100);
    expect(read[at + 1]).toMatchObject({ kind: 'page', number: 4 });
  });

  it.each([
    [
      'never after a short title',
      'Then along comes Mr. Fox with a lantern. ',
      /(Fox with a lantern\.)$/,
    ],
    ['between words when it is one long sentence', 'and then they ran and ran ', /\w$/],
  ])('breaks a long page %s', (_, piece, end) => {
    const text = piece.repeat(Math.ceil(1500 / piece.length)).trim();
    const book = bookOf(12).map((page) => (page.kind === 'page' ? { ...page, text } : page));
    const pages = toSides(book, 'fold').flat();
    const texts = pages.flatMap((page) =>
      page.kind === 'page' || page.kind === 'more' ? [page.text] : [],
    );
    expect(texts).toHaveLength(2 * 10);
    expect(texts.every((part) => part.length < 1100 && end.test(part))).toBe(true);
  });

  it('keeps one page a sheet in reading order', () => {
    const book = bookOf(9);
    expect(toSides(book, 'one').flat()).toEqual(book);
  });
});

describe('printDocument', () => {
  const url = (picture: Picture) => `https://example.test/${picture}.webp`;

  it('puts two pages on each sideways sheet by default, the cover on the right of the first', () => {
    const pages = printedPages(clouds, 'Arya', version);
    const html = printDocument(pages, defaultPrintOptions, url, {
      title: 'Clouds',
    });
    expect(html).toContain('size: landscape');
    expect(html.match(/class="side"/g)).toHaveLength(Math.ceil(pages.length / 2));
    expect(html.match(/class="page"/g)).toHaveLength(Math.ceil(pages.length / 2) * 2);
    expect(html).toContain(url(clouds.pictures[1]!));
    expect(html.indexOf('The End')).toBeLessThan(html.indexOf('alt="Cover"'));
  });

  it('puts one page on each upright sheet', () => {
    const pages = printedPages(clouds, 'Arya', version);
    const html = printDocument(pages, { layout: 'one', pictures: 'coloring' }, url, {
      title: 'Clouds',
    });
    expect(html).toContain('size: portrait');
    expect(html).toContain('<body class="coloring">');
    expect(html.match(/class="side"/g)).toHaveLength(pages.length);
  });

  it('keeps a typed name as words, never as page code', () => {
    const pages = printedPages(clouds, '<b>Arya</b>', version);
    const html = printDocument(pages, { layout: 'one', pictures: 'color' }, url, { title: 'x' });
    expect(html).not.toContain('<b>Arya');
    expect(html).toContain('&lt;b&gt;Arya');
  });
});
