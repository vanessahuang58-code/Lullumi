import type { Book, Picture } from '@/reader/books';
import { bookSteps } from '@/reader/steps';
import {
  answerLabels,
  farewell,
  grownUpsNote,
  storyPages,
  withName,
  type StoryVersion,
} from '@/stories/starter/reading';
import { display, paper, sans } from '@/theme/palette';

/** What both folding layouts share: a sideways sheet with two book pages, folded down the middle. */
const folded = {
  folds: true,
  orientation: 'landscape',
  /** Width over height of the paper, for the preview. */
  aspect: 11 / 8.5,
  height: '7.4in',
  /** The square every picture (or frame to draw in) fills, the same on facing pages. */
  picture: '4.6in',
  /** Room for the words under the picture, so facing pages' words start level. */
  textHeight: '1.7in',
  textSize: '14pt',
  title: '24pt',
  heading: '18pt',
} as const;

/**
 * How the pages sit on paper, and the sizes each way needs. Sheet sizes fit
 * both Letter and A4 inside the margins; the printer picks the paper.
 */
export const sheetLayouts = {
  /** Folds into a book with any printer: each sheet's back stays blank (the default). */
  fold: { ...folded, label: '📖 Fold into a book', sidesPerSheet: 1 },
  /** Folds into a book with half the paper, on a printer that prints both sides. */
  foldBothSides: { ...folded, label: '📖 Fold into a book, both sides', sidesPerSheet: 2 },
  /** One upright page per sheet. */
  one: {
    label: '📄 One page, upright',
    sidesPerSheet: 1,
    folds: false,
    orientation: 'portrait',
    aspect: 8.5 / 11,
    height: '10in',
    picture: '6.6in',
    textHeight: '2.6in',
    textSize: '18pt',
    title: '32pt',
    heading: '24pt',
  },
} as const;

export type SheetLayout = keyof typeof sheetLayouts;

/** How the pictures print: the paintings in full color, or black outlines for the child to color in. */
export const pictureStyles = {
  color: '🎨 Full color',
  coloring: '🖍️ Coloring book',
} as const;

export type PictureStyle = keyof typeof pictureStyles;

export interface PrintOptions {
  readonly layout: SheetLayout;
  readonly pictures: PictureStyle;
}

/** How the book's pictures get ready to print, one after the other. */
export interface PrintSteps {
  /** A picture as it prints: with the child in it, and as outlines for a coloring book. */
  readonly finished: (picture: Picture) => Promise<Picture>;
  /** Whether the grown-up still waits for this print; asked before each picture and the window. */
  readonly wanted: () => boolean;
}

export const defaultPrintOptions: PrintOptions = { layout: 'fold', pictures: 'color' };

/** One page of the printed book. Pictures are the book's own. */
export type PrintedPage =
  | {
      readonly kind: 'cover';
      readonly title: string;
      readonly hero: string;
      readonly picture: Picture;
    }
  | {
      readonly kind: 'page';
      readonly number: number;
      /** None when the picture already showed on an earlier page: the child draws this one. */
      readonly picture: Picture | undefined;
      readonly text: string;
    }
  | { readonly kind: 'question'; readonly ask: string; readonly options: readonly string[] }
  | {
      readonly kind: 'end';
      /** The book's last words to the hero. */
      readonly farewell: string;
      readonly note: string;
    }
  /** A blank frame to draw in, so a folded book fills its last sheet. */
  | { readonly kind: 'draw'; readonly idea: string };

/** The picture a printed page shows, if any. */
export function pagePicture(page: PrintedPage): Picture | undefined {
  return page.kind === 'cover' || page.kind === 'page' ? page.picture : undefined;
}

/** Each picture the printed book shows, once. */
export function printedPictures(pages: readonly PrintedPage[]): Set<Picture> {
  return new Set(pages.map(pagePicture).filter((picture) => picture !== undefined));
}

/**
 * Every page of a book as it prints, in the app's reading order: the cover
 * (the first page's painting, as in the app), each story page with its
 * picture and words, each question with every answer to circle, and The End.
 * A picture an earlier story page already showed (a book whose pages aren't
 * painted yet shows its cover on every page) becomes a frame for the child's
 * own drawing instead. No answer's extra line prints, since none is picked.
 */
export function printedPages(
  book: Book,
  hero: string,
  version: StoryVersion,
): readonly PrintedPage[] {
  const { story, pictures } = book;
  const texts = storyPages(story, version, hero);
  const pages: PrintedPage[] = [{ kind: 'cover', title: story.title, hero, picture: pictures[0]! }];
  const shown = new Set<Picture>();
  for (const step of bookSteps(story, { rest: false, questions: Infinity })) {
    switch (step.kind) {
      case 'page':
        for (const page of step.pages) {
          const picture = pictures[page];
          const fresh = picture !== undefined && !shown.has(picture);
          if (picture !== undefined) shown.add(picture);
          pages.push({
            kind: 'page',
            number: page + 1,
            picture: fresh ? picture : undefined,
            text: texts[page]!,
          });
        }
        break;
      case 'choice': {
        const moment = story.choices![step.choice]!;
        pages.push({
          kind: 'question',
          ask: withName(moment.ask, hero),
          options: answerLabels(moment, hero),
        });
        break;
      }
      case 'rest':
        break;
      case 'end':
        pages.push({
          kind: 'end',
          farewell: farewell(story.mood === 'bedtime', hero),
          note: grownUpsNote(story),
        });
    }
  }
  return pages;
}

/** What to draw on each spare page: a folded book has three at most. */
const drawingIdeas = [
  'Draw your favorite part of the story',
  'Draw a new friend for the story',
  'Draw what happens next',
] as const;

/**
 * The pages on each printed side of paper, in the order they print, left to
 * right. A folded book's sides are in folding order: stack the sheets, fold
 * the stack once, and the cover is on the front, The End on the back, and the
 * pages between read in order. Spare pages to draw on go just before The End.
 */
export function toSides(
  pages: readonly PrintedPage[],
  layout: SheetLayout,
): readonly (readonly PrintedPage[])[] {
  const { folds, sidesPerSheet } = sheetLayouts[layout];
  if (!folds) return pages.map((page) => [page]);
  const perSheet = 2 * sidesPerSheet;
  const spare = (perSheet - (pages.length % perSheet)) % perSheet;
  const book: readonly PrintedPage[] = [
    ...pages.slice(0, -1),
    ...drawingIdeas.slice(0, spare).map((idea) => ({ kind: 'draw', idea }) as const),
    ...pages.slice(-1),
  ];
  // Each side pairs a page from the front of the book with its partner from the back.
  return Array.from({ length: book.length / 2 }, (_, at) => {
    const early = book[at]!;
    const late = book[book.length - 1 - at]!;
    // The outside of a sheet has the earlier page on the right; the inside, on the left.
    const inside = at % sidesPerSheet === 1;
    return inside ? [early, late] : [late, early];
  });
}

/** Escapes text for HTML. */
function esc(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function pageCss(layout: SheetLayout): string {
  const size = sheetLayouts[layout];
  return `
@page { size: ${size.orientation}; margin: 0.35in; }
* { box-sizing: border-box; }
html, body { margin: 0; background: ${paper.sheet}; color: ${paper.ink};
  -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: ${sans}; }
.side { display: flex; gap: 0.5in; width: 100%; height: ${size.height};
  break-after: page; page-break-after: always; }
.side:last-child { break-after: auto; page-break-after: auto; }
.page { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; align-items: center;
  padding-top: calc((${size.height} - ${size.picture} - ${size.textHeight}) / 2); text-align: center; }
.art, .text { width: 100%; flex: none; display: flex; flex-direction: column; align-items: center; }
.art { height: ${size.picture}; justify-content: center; }
.text { min-height: ${size.textHeight}; padding-top: 0.2in; gap: 0.08in; }
.whole { height: calc(${size.picture} + ${size.textHeight}); width: 100%; display: flex;
  flex-direction: column; align-items: center; justify-content: center; gap: 0.2in; }
.picture, .frame { width: min(100%, ${size.picture}); aspect-ratio: 1; }
.picture { object-fit: contain; border-radius: 0.12in; }
.coloring .picture { border-radius: 0; }
.frame { border: 3px dashed ${paper.frame}; border-radius: 0.2in; display: flex;
  align-items: center; justify-content: center; color: ${paper.softInk}; font-size: 14pt; }
.words { font-size: ${size.textSize}; line-height: 1.45; margin: 0; white-space: pre-line; }
h1, h2 { font-family: ${display}; margin: 0; }
h1 { font-size: ${size.title}; }
h2 { font-size: ${size.heading}; }
.hero { font-size: 14pt; color: ${paper.softInk}; margin: 0; }
.answers { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column;
  gap: 0.2in; font-size: 16pt; }
.answers li { border: 2px solid ${paper.line}; border-radius: 0.3in; padding: 0.1in 0.3in; }
.note { font-size: 10pt; color: ${paper.softInk}; margin: 0; }
.number { font-size: 9pt; color: ${paper.faintInk}; margin: auto 0 0; }
`;
}

/**
 * A page's inside. Every page with a picture has the same square for it and
 * the same room for words below, so facing pages line up: pictures level,
 * words starting on the same line. A page without one centers in that space.
 */
function pageHtml(page: PrintedPage, url: (picture: Picture) => string): string {
  const art = (inside: string) => `<div class="art">${inside}</div>`;
  const text = (inside: string) => `<div class="text">${inside}</div>`;
  const picture = (id: Picture, alt: string) =>
    art(`<img class="picture" src="${esc(url(id))}" alt="${esc(alt)}">`);
  const frame = (note: string) => art(`<div class="frame">✏️ ${note}</div>`);
  switch (page.kind) {
    case 'cover':
      return `${picture(page.picture, 'Cover')}${text(`<h1>${esc(page.title)}</h1><p class="hero">Starring ${esc(page.hero)}</p>`)}`;
    case 'page': {
      const top =
        page.picture === undefined
          ? frame('Draw this part of the story')
          : picture(page.picture, `Page ${page.number}`);
      return `${top}${text(`<p class="words">${esc(page.text)}</p><p class="number">${page.number}</p>`)}`;
    }
    case 'question':
      return `<div class="whole"><h2>✨ ${esc(page.ask)}</h2><p class="note">Circle your answer!</p><ul class="answers">${page.options
        .map((o) => `<li>${esc(o)}</li>`)
        .join('')}</ul></div>`;
    case 'end':
      return `<div class="whole"><h1>The End</h1><p class="hero">${esc(page.farewell)}</p><p class="note">${esc(page.note)}</p></div>`;
    case 'draw':
      return `${frame(page.idea)}${text('')}`;
  }
}

/**
 * The printed book as one HTML document, ready for the printer, a printed
 * side of paper after another. `url` gives each picture's address (already turned to
 * outlines for a coloring book); `fontCss` brings the app's fonts along.
 */
export function printDocument(
  pages: readonly PrintedPage[],
  { layout, pictures }: PrintOptions,
  url: (picture: Picture) => string,
  { title, fontCss = '' }: { readonly title: string; readonly fontCss?: string },
): string {
  const sides = toSides(pages, layout)
    .map(
      (side) =>
        `<div class="side">${side
          .map((page) => `<section class="page">${pageHtml(page, url)}</section>`)
          .join('')}</div>`,
    )
    .join('');
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${fontCss}${pageCss(layout)}</style></head><body class="${pictures}">${sides}</body></html>`;
}
