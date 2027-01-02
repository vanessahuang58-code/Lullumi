import { Endpoint, Entity } from '@data-client/endpoint';

import type { LookValues } from '@/avatar/look';
import { toggleAccessory, wearOutfit } from '@/avatar/look';
import {
  accessories,
  accessoriesFor,
  freeHairColors,
  freeOutfits,
  freeShoes,
  hairColors,
  kidLayers,
  type Kid,
} from '@/avatar/options';
import { prizeHair, prizeOutfits, prizeThemes, type PrizeTheme } from '@/avatar/prizeItems';
import { loadSaved, save } from '@/storage/device';

import { themeOf } from './themes';

/** Finished books for each mystery prize (Vanessa, 12-26: "every like 10 or 15 books"). */
export const booksPerPrize = 10;

/**
 * Books without a prize after which the next themed book gives one of its theme's
 * (Vanessa, 01-01: a book gives one "if he didn't get a prize for a while").
 */
export const booksBeforeThemed = 7;

/** Boxes to choose from. Every one holds a prize. */
export const boxCount = 3;

/** Why a mystery prize was given: a book's theme, enough books of any kind, a goal reached, or a sky of reading stars. */
export type Reason = PrizeTheme | 'books' | 'goal' | 'streak';

/** Something for the child's character, won or from the shop (only there are shoes), by name. */
export interface Prize {
  readonly kind: 'accessory' | 'hair' | 'outfit' | 'shoes';
  readonly name: string;
  readonly theme?: PrizeTheme | undefined;
}

/** How something won, or bought in the Lumi shop, is saved: "accessory:Witch hat". */
export const prizeKey = ({ kind, name }: { readonly kind: string; readonly name: string }) =>
  `${kind}:${name}`;

const allPrizes: readonly Prize[] = [
  ...accessories.flatMap((a): Prize[] =>
    a.of && !a.price ? [{ kind: 'accessory', name: a.name, theme: a.theme }] : [],
  ),
  ...prizeHair.map(({ name, theme }): Prize => ({ kind: 'hair', name, theme })),
  ...prizeOutfits.map(({ name, theme }): Prize => ({ kind: 'outfit', name, theme })),
];

/**
 * The child's mystery prizes. No book has a prize of its own: once a child has gone
 * a while without one, the next themed book they finish gives a prize of its theme,
 * and any book does when none came along by then. Prizes only come from
 * reading: none of them is ever sold, runs out or is lost. What the Lumi shop has is
 * never a prize (src/shop).
 */
export class Prizes extends Entity {
  readonly id = 'prizes';
  /** Books finished so far. */
  readonly books: number = 0;
  /** Books finished since the last prize was earned, from a book or a goal. */
  readonly since: number = 0;
  /** Themes the child has read a book of. */
  readonly themes: readonly PrizeTheme[] = [];
  /** Prizes earned and not opened yet, first come first. */
  readonly waiting: readonly Reason[] = [];
  /** Prizes won, by `prizeKey`. */
  readonly won: readonly string[] = [];

  static override key = 'Prizes';

  static override process(input: Partial<Prizes>): Partial<Prizes> {
    const list = (value: unknown): readonly unknown[] => (Array.isArray(value) ? value : []);
    const isTheme = (value: unknown): value is PrizeTheme =>
      prizeThemes.some((theme) => theme === value);
    const count = (value: unknown) =>
      Number.isInteger(value) && (value as number) > 0 ? (value as number) : 0;
    const books = count(input.books);
    return {
      id: 'prizes',
      books,
      // Saved before this was counted: a prize came every ten books then.
      since: input.since === undefined ? books % booksPerPrize : count(input.since),
      themes: list(input.themes).filter(isTheme),
      waiting: list(input.waiting).filter(
        (r): r is Reason => r === 'books' || r === 'goal' || r === 'streak' || isTheme(r),
      ),
      won: list(input.won).filter((key): key is string => typeof key === 'string'),
    };
  }
}

type PrizeValues = Pick<Prizes, 'books' | 'since' | 'themes' | 'waiting' | 'won'>;

/** What finishing a book adds: one more book, and any prize it earns. */
export function afterBook(now: PrizeValues, story: string): PrizeValues {
  const since = now.since + 1;
  const theme = themeOf(story);
  const earned: Reason | undefined =
    theme && since > booksBeforeThemed ? theme : since >= booksPerPrize ? 'books' : undefined;
  return {
    ...now,
    books: now.books + 1,
    since: earned ? 0 : since,
    themes: theme && !now.themes.includes(theme) ? [...now.themes, theme] : now.themes,
    waiting: earned ? [...now.waiting, earned] : now.waiting,
  };
}

/** An outfit's index among the kid's own, or -1 when it was only painted for the other kid. */
const outfitNamed = (kid: Kid, name: string) =>
  kidLayers[kid].outfits.findIndex((o) => o.name === name);

/** Whether a prize can be worn by this child's character as it is now. */
function fits(prize: Prize, look: LookValues): boolean {
  // A child with no hair is never handed a hair colour.
  if (prize.kind === 'hair') return kidLayers[look.kid].hair[look.hairStyle] !== 'Bald';
  if (prize.kind === 'outfit') return outfitNamed(look.kid, prize.name) >= 0;
  return accessoriesFor(look.kid).some((a) => accessories[a]!.name === prize.name);
}

/**
 * What this child can still win for a reason, none won before: the theme's own
 * prizes when it is for one. Otherwise any prize, but a theme's only once a
 * book of that theme has been read.
 */
export function prizesLeft(
  reason: Reason,
  { themes, won }: Pick<PrizeValues, 'themes' | 'won'>,
  look: LookValues,
): readonly Prize[] {
  const left = allPrizes.filter((prize) => !won.includes(prizeKey(prize)) && fits(prize, look));
  const themed = left.filter((prize) => prize.theme === reason);
  return themed.length > 0
    ? themed
    : left.filter((prize) => !prize.theme || themes.includes(prize.theme));
}

/** A prize for each box, all different. Fewer when that many aren't left. */
export function fillBoxes(
  reason: Reason,
  prizes: Pick<PrizeValues, 'themes' | 'won'>,
  look: LookValues,
  random: () => number = Math.random,
): readonly Prize[] {
  const from = [...prizesLeft(reason, prizes, look)];
  const boxes: Prize[] = [];
  while (boxes.length < boxCount && from.length > 0)
    boxes.push(...from.splice(Math.floor(random() * from.length), 1));
  return boxes;
}

/** Why the next box waits, or undefined when none does or this child has won everything. */
export function nextToOpen(
  prizes: Pick<PrizeValues, 'themes' | 'waiting' | 'won'>,
  look: LookValues,
): Reason | undefined {
  const [reason] = prizes.waiting;
  return reason && prizesLeft(reason, prizes, look).length > 0 ? reason : undefined;
}

/** The look with a prize put on. */
export function wearPrize(look: LookValues, { kind, name }: Prize): LookValues {
  if (kind === 'hair') return { ...look, hairColor: hairColors.findIndex(([n]) => n === name) };
  if (kind === 'outfit') {
    const outfit = outfitNamed(look.kid, name);
    return outfit === look.outfit ? look : wearOutfit(look, outfit);
  }
  if (kind === 'shoes') {
    const { outfits, shoeStyles } = kidLayers[look.kid];
    // A costume with its own boots would hide them.
    const clothes = outfits[look.outfit]!.shod ? wearOutfit(look, 0) : look;
    return { ...clothes, shoeStyle: shoeStyles.findIndex((s) => s.name === name) };
  }
  const index = accessories.findIndex((a) => a.name === name);
  if (look.accessories.includes(index)) return look;
  return { ...look, accessories: toggleAccessory(look.accessories, index) };
}

/**
 * The accessories the builder offers a kid: those the child has won or got from the
 * shop, by `prizeKey`, then the free ones.
 */
export function ownAccessories(kid: Kid, own: readonly string[]): readonly number[] {
  const all = accessoriesFor(kid);
  const locked = all.filter((a) =>
    own.includes(prizeKey({ kind: 'accessory', name: accessories[a]!.name })),
  );
  return [...locked, ...all.filter((a) => !accessories[a]!.of && !accessories[a]!.price)];
}

/** The hair colours the builder offers, in the same order: the child's own, then the free ones. */
export function ownHairColors(own: readonly string[]): readonly number[] {
  const all = hairColors.map((_, i) => i);
  return [
    ...all.filter((i) => own.includes(prizeKey({ kind: 'hair', name: hairColors[i]![0] }))),
    ...all.slice(0, freeHairColors),
  ];
}

/**
 * The outfits the builder offers a kid, in the same order: the child's own, then free.
 * One `worn` already always stays among them.
 */
export function ownOutfits(kid: Kid, own: readonly string[], worn?: number): readonly number[] {
  const { outfits } = kidLayers[kid];
  const mine = outfits.flatMap(({ from, name }, i) =>
    from && (i === worn || own.includes(prizeKey({ kind: 'outfit', name }))) ? [i] : [],
  );
  return [...mine, ...freeOutfits(kid)];
}

/** The shoes the builder offers a kid, in the same order. A pair `worn` already always stays among them. */
export function ownShoes(kid: Kid, own: readonly string[], worn: number): readonly number[] {
  const mine = kidLayers[kid].shoeStyles.flatMap(({ sold, name }, i) =>
    sold && (i === worn || own.includes(prizeKey({ kind: 'shoes', name }))) ? [i] : [],
  );
  return [...mine, ...freeShoes(kid)];
}

const savedName = 'prizes';

/** Changes the prizes as last saved, so two quick changes both stick. */
export function changePrizes(next: (now: PrizeValues) => PrizeValues) {
  const { books, since, themes, waiting, won } = Prizes.process({
    ...loadSaved<Partial<Prizes>>(savedName),
  }) as PrizeValues;
  const values = next({ books, since, themes, waiting, won });
  save(savedName, values);
  return { id: 'prizes', ...values };
}

export const getPrizes = new Endpoint(
  async () => ({ id: 'prizes', ...loadSaved<Partial<Prizes>>(savedName) }),
  { schema: Prizes, name: 'getPrizes' },
);

/** Opens the first box waiting: its prize joins the child's choices in the builder. */
export const winPrize = new Endpoint(
  async (prize: Prize) =>
    changePrizes((now) => ({
      ...now,
      waiting: now.waiting.slice(1),
      won: [...new Set([...now.won, prizeKey(prize)])],
    })),
  { schema: Prizes, name: 'winPrize', sideEffect: true },
);
