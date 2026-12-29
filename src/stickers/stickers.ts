import { Entity, Endpoint } from '@data-client/endpoint';

import { loadSaved, save } from '@/storage/device';

import { stickerFriends, type StickerFriend } from './art';

/** Stickers that fill a page, and make a star (Vanessa, 12-26: "Ten stickers equal a star"). */
export const stickersPerPage = 10;

/** Stickers for a finished book: more when the child read it out loud. */
export const stickersFor = { listened: 1, aloud: 2 } as const;

/** Of the book's pages, the part to read out loud for the whole book to count: any real try does. */
const aloudPart = 1 / 4;

/** Times a book gives stickers just for listening; after that the child has to try reading it out loud. */
export const listensPerBook = 3;

/** A friend won by reading, gold when the child read out loud. */
export interface Sticker {
  readonly friend: StickerFriend;
  readonly gold: boolean;
  /** Where its middle sits on the page, in percent; none until the child puts it there. */
  readonly at?: Spot | undefined;
}

export interface Spot {
  readonly x: number;
  readonly y: number;
}

/** What a finished book was like, as the app heard it. */
export interface Reading {
  readonly story: string;
  readonly pages: number;
  /** Pages the child read out loud. */
  readonly aloudPages: number;
  /** Whether the app can hear this book read: it knows English words only. */
  readonly canHear: boolean;
}

/** Why a book gave stickers, or that it now waits for a try out loud. */
export type Earned = 'listened' | 'aloud' | 'tryAloud';

/** The child's stickers, oldest first: every ten are a page. The ones not placed yet come last. */
export class StickerBook extends Entity {
  readonly id = 'stickers';
  readonly stickers: readonly Sticker[] = [];
  /** Times each book was finished. */
  readonly reads: Readonly<Record<string, number>> = {};

  static override key = 'StickerBook';

  static override process(input: Partial<StickerBook>): Partial<StickerBook> {
    const isSpot = (at: unknown): at is Spot =>
      Number.isFinite((at as Spot | undefined)?.x) && Number.isFinite((at as Spot | undefined)?.y);
    const stickers = Array.isArray(input.stickers) ? (input.stickers as Partial<Sticker>[]) : [];
    return {
      id: 'stickers',
      stickers: stickers.flatMap((sticker) => {
        // Saved by hand or by an older version, any part may be missing.
        const { friend, gold, at }: Partial<Sticker> = sticker ?? {};
        return friend && stickerFriends.includes(friend)
          ? [{ friend, gold: gold === true, ...(isSpot(at) && { at: onPage(at) }) }]
          : [];
      }),
      reads: Object.fromEntries(
        Object.entries(input.reads ?? {}).filter(([, times]) => Number.isInteger(times)),
      ),
    };
  }
}

type BookValues = Pick<StickerBook, 'stickers' | 'reads'>;

/** Keeps a sticker's middle on the page. */
export function onPage({ x, y }: Spot): Spot {
  const within = (value: number, min: number, max: number) =>
    Math.round(Math.min(max, Math.max(min, value)) * 10) / 10;
  return { x: within(x, 7, 93), y: within(y, 10, 92) };
}

/** What finishing a book earns. */
export function earnedBy(
  { story, pages, aloudPages, canHear }: Reading,
  reads: BookValues['reads'],
): Earned {
  if (aloudPages > 0 && aloudPages >= pages * aloudPart) return 'aloud';
  const again = (reads[story] ?? 0) >= listensPerBook;
  return canHear && again && aloudPages === 0 ? 'tryAloud' : 'listened';
}

/** The friend on a coming sticker: the next one, or `ahead` of it. */
export const nextFriend = ({ length }: readonly Sticker[], ahead = 0): StickerFriend =>
  stickerFriends[(length + ahead) % stickerFriends.length]!;

/** The sticker book after a finished book. */
export function addReading(now: BookValues, reading: Reading): BookValues {
  const earned = earnedBy(reading, now.reads);
  const count = earned === 'tryAloud' ? 0 : stickersFor[earned];
  const more = Array.from({ length: count }, (_, i): Sticker => ({
    friend: nextFriend(now.stickers, i),
    gold: earned === 'aloud',
  }));
  return {
    stickers: [...now.stickers, ...more],
    reads: { ...now.reads, [reading.story]: (now.reads[reading.story] ?? 0) + 1 },
  };
}

/** How many stickers are on their pages. */
export const placed = (stickers: readonly Sticker[]) => stickers.filter(({ at }) => at).length;

/** Stars from full pages: one for every ten stickers put on a page. */
export const pageStars = (stickers: readonly Sticker[]) =>
  Math.floor(placed(stickers) / stickersPerPage);

const savedName = 'stickers';

export function savedBook(): BookValues {
  const { stickers, reads } = StickerBook.process({
    ...loadSaved<Partial<StickerBook>>(savedName),
  });
  return { stickers: stickers!, reads: reads! };
}

/** Changes the book as last saved, so two quick changes both stick. */
export function changeStickers(change: (now: BookValues) => BookValues) {
  const values = change(savedBook());
  save(savedName, values);
  return { id: 'stickers', ...values };
}

export const getStickers = new Endpoint(async () => ({ id: 'stickers', ...savedBook() }), {
  schema: StickerBook,
  name: 'getStickers',
});

/** Puts a sticker down on its page, or moves it. */
export const placeSticker = new Endpoint(
  async ({ index, at }: { index: number; at: Spot }) =>
    changeStickers((now) => ({
      ...now,
      stickers: now.stickers.map((sticker, i) =>
        i === index ? { ...sticker, at: onPage(at) } : sticker,
      ),
    })),
  { schema: StickerBook, name: 'placeSticker', sideEffect: true },
);

/** A sticker won in a game: the friend the child caught. */
export const winSticker = new Endpoint(
  async (friend: StickerFriend) =>
    changeStickers((now) => ({ ...now, stickers: [...now.stickers, { friend, gold: false }] })),
  { schema: StickerBook, name: 'winSticker', sideEffect: true },
);

/** The claw machine's catch after a book: the friend on the sticker just won, unless it is already on its page. */
export const chooseFriend = new Endpoint(
  async (friend: StickerFriend) =>
    changeStickers((now) => ({
      ...now,
      stickers: now.stickers.map((sticker, i) =>
        i === now.stickers.length - 1 && !sticker.at ? { ...sticker, friend } : sticker,
      ),
    })),
  { schema: StickerBook, name: 'chooseFriend', sideEffect: true },
);
