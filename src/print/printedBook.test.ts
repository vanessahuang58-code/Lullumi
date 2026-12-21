import { describe, expect, it } from '@jest/globals';

import { paintedById, type Book } from '@/reader/books';

import { defaultPrintOptions, printDocument, printedPages } from './printedBook';

const clouds = paintedById.get('collected-clouds')!;
const version = { age: '4-5', level: 'simple' } as const;

/** The same book, as one whose pages aren't painted: its cover on every page. */
const unpainted: Book = {
  story: clouds.story,
  pictures: clouds.pictures.map(() => clouds.pictures[0]!),
};

describe('printedPages', () => {
  it('prints the cover, every page with the hero’s name, each question, and the end', () => {
    const pages = printedPages(clouds, 'Arya', version, 'one');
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

  it('asks the question right after the page it follows', () => {
    const pages = printedPages(clouds, 'Arya', version, 'one');
    const at = pages.findIndex((page) => page.kind === 'question');
    expect(pages[at - 1]).toMatchObject({
      kind: 'page',
      number: clouds.story.choices![0]!.afterPage,
    });
  });

  it('fills a whole number of sideways sheets, two pages each', () => {
    for (const book of [clouds, paintedById.get('night-the-stars-fell-down')!]) {
      const two = printedPages(book, 'Arya', version, 'two');
      expect(two.length % 2).toBe(0);
      const one = printedPages(book, 'Arya', version, 'one');
      expect(one.every((page) => page.kind !== 'draw')).toBe(true);
      expect(two.length - one.length).toBe(one.length % 2);
    }
  });

  it('gives a picture that already showed a frame to draw in instead', () => {
    const pages = printedPages(unpainted, 'Arya', version, 'one').filter(
      (page) => page.kind === 'page',
    );
    expect(pages[0]?.picture).toBe(clouds.pictures[0]);
    expect(pages.slice(1).every((page) => page.picture === undefined)).toBe(true);
  });
});

describe('printDocument', () => {
  const url = (picture: number) => `https://example.test/${picture}.webp`;

  it('puts two pages on each sideways sheet by default', () => {
    const pages = printedPages(clouds, 'Arya', version, defaultPrintOptions.layout);
    const html = printDocument(pages, defaultPrintOptions, url, {
      title: 'Clouds',
    });
    expect(html).toContain('size: landscape');
    expect(html.match(/class="sheet"/g)).toHaveLength(pages.length / 2);
    expect(html.match(/class="page"/g)).toHaveLength(pages.length);
    expect(html).toContain(url(clouds.pictures[1]!));
  });

  it('puts one page on each upright sheet', () => {
    const pages = printedPages(clouds, 'Arya', version, 'one');
    const html = printDocument(pages, { layout: 'one', pictures: 'coloring' }, url, {
      title: 'Clouds',
    });
    expect(html).toContain('size: portrait');
    expect(html).toContain('<body class="coloring">');
    expect(html.match(/class="sheet"/g)).toHaveLength(pages.length);
  });

  it('keeps a typed name as words, never as page code', () => {
    const pages = printedPages(clouds, '<b>Arya</b>', version, 'one');
    const html = printDocument(pages, { layout: 'one', pictures: 'color' }, url, { title: 'x' });
    expect(html).not.toContain('<b>Arya');
    expect(html).toContain('&lt;b&gt;Arya');
  });
});
