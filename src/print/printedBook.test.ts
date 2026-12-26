import { beforeAll, describe, expect, it, jest } from '@jest/globals';

import { loadBook, type Book, type Picture } from '@/reader/books';
import { answerLabels, grownUpsNote } from '@/stories/starter/reading';

import { defaultPrintOptions, printDocument, printedPages, toSheets } from './printedBook';

jest.mock('@/stories/library');
jest.mock('@/stories/poems');
jest.mock('@/reader/moving');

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

  it('fills every sideways sheet with two pages, drawing on a spare half', () => {
    for (const book of [clouds, stars]) {
      const pages = printedPages(book, 'Arya', version);
      const two = toSheets(pages, 'two');
      expect(two.every((sheet) => sheet.length === 2)).toBe(true);
      expect(two.flat().filter((page) => page.kind === 'draw')).toHaveLength(pages.length % 2);
      expect(toSheets(pages, 'one')).toHaveLength(pages.length);
    }
  });

  it('gives a picture that already showed a frame to draw in instead', () => {
    const pages = printedPages(unpainted, 'Arya', version).filter((page) => page.kind === 'page');
    expect(pages[0]?.picture).toBe(clouds.pictures[0]);
    expect(pages.slice(1).every((page) => page.picture === undefined)).toBe(true);
  });
});

describe('printDocument', () => {
  const url = (picture: Picture) => `https://example.test/${picture}.webp`;

  it('puts two pages on each sideways sheet by default', () => {
    const pages = printedPages(clouds, 'Arya', version);
    const html = printDocument(pages, defaultPrintOptions, url, {
      title: 'Clouds',
    });
    expect(html).toContain('size: landscape');
    expect(html.match(/class="sheet"/g)).toHaveLength(Math.ceil(pages.length / 2));
    expect(html.match(/class="page"/g)).toHaveLength(Math.ceil(pages.length / 2) * 2);
    expect(html).toContain(url(clouds.pictures[1]!));
  });

  it('puts one page on each upright sheet', () => {
    const pages = printedPages(clouds, 'Arya', version);
    const html = printDocument(pages, { layout: 'one', pictures: 'coloring' }, url, {
      title: 'Clouds',
    });
    expect(html).toContain('size: portrait');
    expect(html).toContain('<body class="coloring">');
    expect(html.match(/class="sheet"/g)).toHaveLength(pages.length);
  });

  it('keeps a typed name as words, never as page code', () => {
    const pages = printedPages(clouds, '<b>Arya</b>', version);
    const html = printDocument(pages, { layout: 'one', pictures: 'color' }, url, { title: 'x' });
    expect(html).not.toContain('<b>Arya');
    expect(html).toContain('&lt;b&gt;Arya');
  });
});
