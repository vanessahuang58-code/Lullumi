import { Endpoint, Entity } from '@data-client/endpoint';

import type { LookValues } from '@/avatar/look';
import { accessories, accessoriesFor, kidLayers } from '@/avatar/options';
import { anotherColor, shopHair, shopOutfits, shopSets } from '@/avatar/shopItems';
import { savedGoals, starsEarned } from '@/goals/goals';
import { prizeKey } from '@/prizes/prizes';
import { savedBook } from '@/stickers/stickers';
import { loadSaved, save } from '@/storage/device';

/** Something the Lumi shop sells for the child's character. */
export interface ShopItem {
  readonly kind: 'accessory' | 'hair' | 'outfit' | 'shoes';
  readonly name: string;
  /** In stars, which only come from reading and goals: never from money. */
  readonly price: number;
  /** What it is one colour of, when there are a few: "beret" for a pink beret. */
  readonly design?: string;
}

const byPrice = (a: ShopItem, b: ShopItem) => a.price - b.price;

/** Everything in the shop, the least stars first. */
export const shopItems: readonly ShopItem[] = [
  ...accessories.flatMap(({ name, price, design }): ShopItem[] =>
    price ? [{ kind: 'accessory', name, price, ...(design ? { design } : {}) }] : [],
  ),
  ...shopHair.map(({ name, price }): ShopItem => ({ kind: 'hair', name, price })),
  ...Object.entries(shopSets).map(([name, price]): ShopItem => ({ kind: 'outfit', name, price })),
  ...shopOutfits.map(({ name, price }): ShopItem => ({ kind: 'outfit', name, price })),
  // Both kids have the same ones.
  ...kidLayers.girl.shoeStyles.flatMap(({ name, sold }): ShopItem[] =>
    sold ? [{ kind: 'shoes', name, price: sold.price, design: sold.design }] : [],
  ),
].sort(byPrice);

/** What this child's character can wear: a child with no hair is never offered a hair colour. */
export function itemsFor(look: LookValues): readonly ShopItem[] {
  const { hair, outfits, shoeStyles } = kidLayers[look.kid];
  const worn = accessoriesFor(look.kid).map((a) => accessories[a]!.name);
  return shopItems.filter(({ kind, name }) =>
    kind === 'accessory'
      ? worn.includes(name)
      : kind === 'hair'
        ? hair[look.hairStyle] !== 'Bald'
        : (kind === 'shoes' ? shoeStyles : outfits).some((one) => one.name === name),
  );
}

/** Things as they stand on a shelf: all colours of one design together. */
export function byDesign(items: readonly ShopItem[]): readonly (readonly ShopItem[])[] {
  const stands = new Map<string, ShopItem[]>();
  for (const item of items) {
    const stand = item.design ?? prizeKey(item);
    stands.set(stand, [...(stands.get(stand) ?? []), item]);
  }
  return [...stands.values()];
}

/** What the child got from the shop, with the stars each cost then. Nothing bought is ever lost. */
export class Shop extends Entity {
  readonly id = 'shop';
  /** Stars paid for each thing, by `prizeKey`. */
  readonly bought: Readonly<Record<string, number>> = {};

  static override key = 'Shop';

  static override process(input: Partial<Shop>): Partial<Shop> {
    return {
      id: 'shop',
      bought: Object.fromEntries(
        Object.entries(input.bought ?? {}).filter(([, paid]) => Number.isInteger(paid) && paid > 0),
      ),
    };
  }
}

/** Stars spent in the shop so far. */
export const spent = (bought: Shop['bought']) =>
  Object.values(bought).reduce((sum, paid) => sum + paid, 0);

/** What something costs this child: just another colour of what they have is cheap. For theirs, what they paid. */
export function priceNow(item: ShopItem, bought: Shop['bought']): number {
  const paid = bought[prizeKey(item)];
  if (paid !== undefined) return paid;
  const has = shopItems.some(
    (other) => item.design && other.design === item.design && prizeKey(other) in bought,
  );
  return has ? Math.min(anotherColor, item.price) : item.price;
}

/** The shop after buying something, or as it was when it is owned already or costs too much. */
export function buy(bought: Shop['bought'], item: ShopItem, earned: number): Shop['bought'] {
  const key = prizeKey(item);
  const price = priceNow(item, bought);
  return key in bought || price > earned - spent(bought) ? bought : { ...bought, [key]: price };
}

const savedName = 'shop';

const savedShop = () =>
  Shop.process({ ...loadSaved<Partial<Shop>>(savedName) }) as Pick<Shop, 'bought'>;

export const getShop = new Endpoint(async () => ({ id: 'shop', ...savedShop() }), {
  schema: Shop,
  name: 'getShop',
});

/** Trades stars for something in the shop. It joins the child's choices in the builder. */
export const buyItem = new Endpoint(
  async (item: ShopItem) => {
    // Everything is read and saved in one go, so two quick taps never pay twice.
    const earned = starsEarned(savedBook(), savedGoals());
    const bought = buy(savedShop().bought, item, earned);
    save(savedName, { bought });
    return { id: 'shop', bought };
  },
  { schema: Shop, name: 'buyItem', sideEffect: true },
);
