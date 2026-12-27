import { Endpoint, Entity } from '@data-client/endpoint';

import { wearOutfit, type LookValues } from '@/avatar/look';
import { accessories, accessoriesFor, kidLayers, type Kid } from '@/avatar/options';
import { shopHair, shopOutfits, shopSets } from '@/avatar/shopItems';
import { savedGoals, starsEarned } from '@/goals/goals';
import { prizeKey, wearPrize } from '@/prizes/prizes';
import { savedBook } from '@/stickers/stickers';
import { loadSaved, save } from '@/storage/device';

/** Something the Lumi shop sells for the child's character. */
export interface ShopItem {
  readonly kind: 'accessory' | 'hair' | 'outfit';
  readonly name: string;
  /** In stars, which only come from reading and goals: never from money. */
  readonly price: number;
}

const byPrice = (a: ShopItem, b: ShopItem) => a.price - b.price;

/** Everything in the shop, the least stars first. */
export const shopItems: readonly ShopItem[] = [
  ...accessories.flatMap(({ name, price }): ShopItem[] =>
    price ? [{ kind: 'accessory', name, price }] : [],
  ),
  ...shopHair.map(({ name, price }): ShopItem => ({ kind: 'hair', name, price })),
  ...Object.entries(shopSets).map(([name, price]): ShopItem => ({ kind: 'outfit', name, price })),
  ...shopOutfits.map(({ name, price }): ShopItem => ({ kind: 'outfit', name, price })),
].sort(byPrice);

/** What this child's character can wear: a child with no hair is never offered a hair colour. */
export function itemsFor(look: LookValues): readonly ShopItem[] {
  const { hair, outfits } = kidLayers[look.kid];
  const worn = accessoriesFor(look.kid).map((a) => accessories[a]!.name);
  return shopItems.filter(({ kind, name }) =>
    kind === 'accessory'
      ? worn.includes(name)
      : kind === 'hair'
        ? hair[look.hairStyle] !== 'Bald'
        : outfits.some((outfit) => outfit.name === name),
  );
}

/** The look with something from the shop put on. */
export function wearItem(look: LookValues, { kind, name }: ShopItem): LookValues {
  if (kind !== 'outfit') return wearPrize(look, { kind, name });
  const outfit = kidLayers[look.kid].outfits.findIndex((o) => o.name === name);
  return outfit === look.outfit ? look : wearOutfit(look, outfit);
}

/**
 * The outfits the builder offers a kid: those bought or won, then the free ones.
 * One worn already always stays among them.
 */
export function ownOutfits(kid: Kid, own: readonly string[], worn?: number): readonly number[] {
  const all = kidLayers[kid].outfits.map((outfit, i) => ({ ...outfit, i }));
  return [
    ...all.filter(
      ({ name, from, i }) =>
        from && (i === worn || own.includes(prizeKey({ kind: 'outfit', name }))),
    ),
    ...all.filter(({ from }) => !from),
  ].map(({ i }) => i);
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

/** The shop after buying something, or as it was when it is owned already or costs too much. */
export function buy(bought: Shop['bought'], item: ShopItem, earned: number): Shop['bought'] {
  const key = prizeKey(item);
  return key in bought || item.price > earned - spent(bought)
    ? bought
    : { ...bought, [key]: item.price };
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
