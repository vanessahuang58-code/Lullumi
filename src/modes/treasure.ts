import { Endpoint, Entity } from '@data-client/endpoint';

import { loadSaved, save } from '@/storage/device';

/**
 * A sticker in the sticker book: a finished story's cover (`story:<id>`), a
 * shiny reading sticker for pages read aloud (`read:<emoji>`), or a prize from
 * the galaxy claw machine (`prize:<emoji>`, now and then a `rare:<emoji>`).
 */
export type StickerKind = 'story' | 'read' | 'prize' | 'rare';
export type Sticker = `${StickerKind}:${string}`;

/** A finished story's sticker: its cover. */
export const storySticker = (story: string): Sticker => `story:${story}`;

/** A sticker's kind, and what it shows: a story's id, or an emoji. */
export function stickerParts(sticker: Sticker): { kind: StickerKind; what: string } {
  const colon = sticker.indexOf(':');
  return { kind: sticker.slice(0, colon) as StickerKind, what: sticker.slice(colon + 1) };
}

/** Reading stickers, given in turn: one for every few pages read aloud. */
export const readingStickers = [
  '🦊',
  '🐰',
  '🌙',
  '🚀',
  '🐢',
  '🌈',
  '🦉',
  '🐳',
  '🍄',
  '🎈',
] as const;

/** Prizes in the galaxy claw machine. */
export const prizeStickers = ['🪐', '🌟', '☄️', '🌙', '🛸', '🌍', '🌈', '🍪'] as const;

/** Rare stickers: now and then the claw machine holds one. */
export const rareStickers = ['🦄', '🐉', '🌠', '🪐', '👑', '🧚'] as const;

/** Pages read aloud for each reading sticker. */
const pagesPerSticker = 3;

/**
 * What a child has earned: stickers for finished books and claw-machine
 * prizes, and magic stars, which come only from reading aloud. Never bought.
 */
export class Treasure extends Entity {
  readonly id = 'treasure';
  readonly stickers: readonly Sticker[] = [];
  /** Magic stars: one for each page read aloud. */
  readonly stars: number = 0;
  /** Pages read aloud so far, counting toward the next reading sticker. */
  readonly pagesRead: number = 0;

  static override key = 'Treasure';

  static override process(input: Partial<Treasure>): Partial<Treasure> {
    const { stickers, stars, pagesRead } = input;
    const count = (n: unknown) => (Number.isInteger(n) && (n as number) >= 0 ? (n as number) : 0);
    return {
      id: 'treasure',
      stickers:
        Array.isArray(stickers) &&
        stickers.every((s) => typeof s === 'string' && /^(story|read|prize|rare):./u.test(s))
          ? stickers
          : [],
      stars: count(stars),
      pagesRead: count(pagesRead),
    };
  }
}

type TreasureValues = Pick<Treasure, 'stickers' | 'stars' | 'pagesRead'>;

const treasureName = 'treasure';

function saved(): TreasureValues {
  const { stickers, stars, pagesRead } = Treasure.process({
    ...loadSaved<Partial<Treasure>>(treasureName),
  });
  return { stickers: stickers!, stars: stars!, pagesRead: pagesRead! };
}

function keep(values: TreasureValues) {
  save(treasureName, values);
  return { id: 'treasure', ...values };
}

export const getTreasure = new Endpoint(async () => ({ id: 'treasure', ...saved() }), {
  schema: Treasure,
  name: 'getTreasure',
});

/** A finished Day story sticks its cover in the book; each story does so once. */
export const finishDayStory = new Endpoint(
  async ({ story }: { story: string }) => {
    const now = saved();
    const sticker = storySticker(story);
    return keep(
      now.stickers.includes(sticker) ? now : { ...now, stickers: [...now.stickers, sticker] },
    );
  },
  { schema: Treasure, name: 'finishDayStory', sideEffect: true },
);

/**
 * One more page read aloud: it earns a magic star, and every few pages a shiny
 * reading sticker too.
 */
export const readPageAloud = new Endpoint(
  async () => {
    const now = saved();
    const pagesRead = now.pagesRead + 1;
    const stars = now.stars + 1;
    if (pagesRead % pagesPerSticker !== 0) return keep({ ...now, pagesRead, stars });
    const earned = now.stickers.filter((s) => s.startsWith('read:')).length;
    const sticker: Sticker = `read:${readingStickers[earned % readingStickers.length]}`;
    return keep({ ...now, pagesRead, stars, stickers: [...now.stickers, sticker] });
  },
  { schema: Treasure, name: 'readPageAloud', sideEffect: true },
);

/**
 * The prizes in the claw machine after a finished book. Every grab wins one:
 * a galaxy sticker, and now and then one prize is a rare sticker instead.
 * `random` is Math.random unless a test gives its own.
 */
export function clawPrizes(count: number, random: () => number = Math.random): Sticker[] {
  const pick = <T>(list: readonly T[]) => list[Math.floor(random() * list.length)]!;
  const prizes = Array.from({ length: count }, (): Sticker => `prize:${pick(prizeStickers)}`);
  if (random() < 0.3) prizes[Math.floor(random() * count)] = `rare:${pick(rareStickers)}`;
  return prizes;
}

/** Sticks the claw machine's prize in the sticker book. */
export const grabPrize = new Endpoint(
  async ({ prize }: { prize: Sticker }) => {
    const now = saved();
    return keep({ ...now, stickers: [...now.stickers, prize] });
  },
  { schema: Treasure, name: 'grabPrize', sideEffect: true },
);
