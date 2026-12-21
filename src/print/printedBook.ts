import type { Book } from '@/reader/books';
import { storyPages, withName, type StoryVersion } from '@/stories/starter/reading';
import { paper } from '@/theme/palette';
import { display, sans } from '@/theme/themes';

/** How the pages sit on paper. */
export const sheetLayouts = ['two', 'one'] as const;
/**
 * `two`: the sheet turned sideways with two upright book pages side by side,
 * like an open book (the default). `one`: one upright page per sheet.
 */
export type SheetLayout = (typeof sheetLayouts)[number];

export const sheetLayoutLabels: Readonly<Record<SheetLayout, string>> = {
  two: '📖 Two pages, sideways',
  one: '📄 One page, upright',
};

/** How the pictures print. */
export const pictureStyles = ['color', 'coloring'] as const;
/** `color`: the paintings in full color. `coloring`: black outlines for the child to color in. */
export type PictureStyle = (typeof pictureStyles)[number];

export const pictureStyleLabels: Readonly<Record<PictureStyle, string>> = {
  color: '🎨 Full color',
  coloring: '🖍️ Coloring book',
};

export interface PrintOptions {
  readonly layout: SheetLayout;
  readonly pictures: PictureStyle;
}

export const defaultPrintOptions: PrintOptions = { layout: 'two', pictures: 'color' };

/** How many book pages each sheet of paper holds. */
export function pagesPerSheet(layout: SheetLayout): number {
  return layout === 'two' ? 2 : 1;
}

/** One page of the printed book. Pictures are the book's picture ids. */
export type PrintedPage =
  | {
      readonly kind: 'cover';
      readonly title: string;
      readonly hero: string;
      readonly picture: number;
    }
  | {
      readonly kind: 'page';
      readonly number: number;
      /** None when the picture already showed on an earlier page: the child draws this one. */
      readonly picture: number | undefined;
      readonly text: string;
    }
  | { readonly kind: 'question'; readonly ask: string; readonly options: readonly string[] }
  | {
      readonly kind: 'end';
      readonly title: string;
      /** Goodnight for a bedtime book, a cheer for a daytime one. */
      readonly cheer: string;
      readonly note: string;
    }
  /** A blank frame to draw in, so a book printed two to a sheet ends on a full sheet. */
  | { readonly kind: 'draw' };

/**
 * Every page of a book as it prints, in reading order: the cover, each story
 * page with its picture and words, each question with its answers to circle,
 * and The End. The cover shows the first page's painting, as it does in the
 * app. A picture an earlier story page already showed (a book whose pages
 * aren't painted yet shows its cover on every page) becomes a frame for the
 * child's own drawing instead. A question prints every answer with its icon,
 * for the child to circle one; no answer's extra line is printed, since none
 * is picked. Ends on a full sheet: a drawing page fills a half-empty one.
 */
export function printedPages(
  book: Book,
  hero: string,
  version: StoryVersion,
  layout: SheetLayout,
): readonly PrintedPage[] {
  const { story, pictures } = book;
  const texts = storyPages(story, version, hero);
  const pages: PrintedPage[] = [{ kind: 'cover', title: story.title, hero, picture: pictures[0]! }];
  const shown = new Set<number>();
  texts.forEach((text, page) => {
    const picture = pictures[page];
    const fresh = picture !== undefined && !shown.has(picture);
    if (picture !== undefined) shown.add(picture);
    pages.push({ kind: 'page', number: page + 1, picture: fresh ? picture : undefined, text });
    const choice = story.choices?.find((c) => c.afterPage === page + 1);
    if (choice) {
      pages.push({
        kind: 'question',
        ask: withName(choice.ask, hero),
        options: choice.options.map((o) => `${o.icon} ${withName(o.label, hero)}`),
      });
    }
  });
  pages.push({
    kind: 'end',
    title: 'The End',
    cheer: story.mood === 'bedtime' ? `Goodnight, ${hero}.` : `Great adventure, ${hero}!`,
    note: `For grown-ups: ${story.lesson}`,
  });
  while (pages.length % pagesPerSheet(layout) !== 0) pages.push({ kind: 'draw' });
  return pages;
}

/** Escapes text for HTML. */
function esc(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/** Paper sizes are left to the printer; these fit both Letter and A4 inside the margins. */
const pageCss = (layout: SheetLayout) => `
@page { size: ${layout === 'two' ? 'landscape' : 'portrait'}; margin: 0.35in; }
* { box-sizing: border-box; }
html, body { margin: 0; background: ${paper.sheet}; color: ${paper.ink};
  -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: ${sans}; }
.sheet { display: flex; gap: 0.5in; width: 100%;
  height: ${layout === 'two' ? '7.4in' : '10in'}; break-after: page; page-break-after: always; }
.sheet:last-child { break-after: auto; page-break-after: auto; }
.page { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; align-items: center;
  justify-content: center; gap: 0.2in; text-align: center; overflow: hidden; }
.picture { width: 100%; flex: 0 1 auto; max-height: ${layout === 'two' ? '4.6in' : '6.6in'};
  object-fit: contain; border-radius: 0.12in; }
.coloring .picture { border-radius: 0; }
.frame { width: 100%; height: ${layout === 'two' ? '4.4in' : '6.4in'}; border: 3px dashed ${paper.frame};
  border-radius: 0.2in; display: flex; align-items: center; justify-content: center;
  color: ${paper.softInk}; font-size: 14pt; }
.words { font-size: ${layout === 'two' ? '14pt' : '18pt'}; line-height: 1.45; margin: 0; }
h1, h2 { font-family: ${display}; margin: 0; }
h1 { font-size: ${layout === 'two' ? '24pt' : '32pt'}; }
h2 { font-size: ${layout === 'two' ? '18pt' : '24pt'}; }
.hero { font-size: 14pt; color: ${paper.softInk}; margin: 0; }
.answers { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column;
  gap: 0.2in; font-size: 16pt; }
.answers li { border: 2px solid ${paper.line}; border-radius: 0.3in; padding: 0.1in 0.3in; }
.note { font-size: 10pt; color: ${paper.softInk}; margin: 0; }
.number { font-size: 9pt; color: ${paper.faintInk}; margin: 0; }
`;

function pageHtml(page: PrintedPage, url: (picture: number) => string): string {
  const picture = (id: number, alt: string) =>
    `<img class="picture" src="${esc(url(id))}" alt="${esc(alt)}">`;
  switch (page.kind) {
    case 'cover':
      return `${picture(page.picture, 'Cover')}<h1>${esc(page.title)}</h1><p class="hero">Starring ${esc(page.hero)}</p>`;
    case 'page':
      return `${
        page.picture === undefined
          ? '<div class="frame">✏️ Draw this part of the story</div>'
          : picture(page.picture, `Page ${page.number}`)
      }<p class="words">${esc(page.text)}</p><p class="number">${page.number}</p>`;
    case 'question':
      return `<h2>✨ ${esc(page.ask)}</h2><p class="note">Circle your answer!</p><ul class="answers">${page.options
        .map((o) => `<li>${esc(o)}</li>`)
        .join('')}</ul>`;
    case 'end':
      return `<h1>${esc(page.title)}</h1><p class="hero">${esc(page.cheer)}</p><p class="note">${esc(page.note)}</p>`;
    case 'draw':
      return '<div class="frame">✏️ Draw your favorite part of the story</div>';
  }
}

/**
 * The printed book as one HTML document, ready for the printer: a sheet per
 * page, or two pages to a sideways sheet. `url` gives each picture's address
 * (already turned to outlines for a coloring book); `fontCss` brings the app's
 * fonts along.
 */
export function printDocument(
  pages: readonly PrintedPage[],
  { layout, pictures }: PrintOptions,
  url: (picture: number) => string,
  { title, fontCss = '' }: { readonly title: string; readonly fontCss?: string },
): string {
  const perSheet = pagesPerSheet(layout);
  const sheets: string[] = [];
  for (let at = 0; at < pages.length; at += perSheet) {
    const inner = pages
      .slice(at, at + perSheet)
      .map((page) => `<section class="page">${pageHtml(page, url)}</section>`)
      .join('');
    sheets.push(`<div class="sheet">${inner}</div>`);
  }
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${fontCss}${pageCss(layout)}</style></head><body class="${pictures}">${sheets.join('')}</body></html>`;
}
