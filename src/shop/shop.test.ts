import { describe, expect, it } from '@jest/globals';

import { AvatarLook, startingLook, wearOutfit } from '@/avatar/look';
import {
  accessories,
  freeHairColors,
  freeOutfits,
  freeShoes,
  hairColors,
  kidLayers,
  kids,
} from '@/avatar/options';
import { charmAlone } from '@/avatar/charms';
import { heldThing, strapOver, topHolding } from '@/avatar/holding';
import { glowHair } from '@/avatar/glowArt';
import { pieceFor } from '@/avatar/pieces';
import {
  fillBoxes,
  ownAccessories,
  ownHairColors,
  ownOutfits,
  ownShoes,
  prizeKey,
  wearPrize,
} from '@/prizes/prizes';

import { buy, byDesign, itemsFor, priceNow, Shop, type ShopItem, shopItems, spent } from './shop';
import { flight, flyingStars, leftToPay } from './spending';

const cheap = shopItems[0]!;
const dream = shopItems.at(-1)!;

describe('the shop', () => {
  it('costs from 5 to 200 stars, each thing under its own name', () => {
    expect(cheap.price).toBe(5);
    expect(dream.price).toBe(200);
    expect(new Set(shopItems.map(prizeKey)).size).toBe(shopItems.length);
  });

  it('has a picture of every accessory for each kid', () => {
    for (const kid of kids)
      for (const { price, sheet, frame, back, only, parts = [] } of accessories) {
        if (!price || sheet === 'held' || (only ?? kid) !== kid) continue;
        if (sheet === 'hand') expect(heldThing(kid, frame)).toBeDefined();
        else if (sheet === 'hair')
          expect(glowHair[frame]![kid]).toHaveLength(kidLayers[kid].hair.length);
        else if (sheet === 'charm') expect(charmAlone(frame)).toBeDefined();
        else for (const f of [frame, ...parts]) expect(pieceFor(f, kid)?.source).toBeDefined();
        if (back) expect(pieceFor(back, kid)?.source).toBeDefined();
      }
  });

  it('has a price for every outfit from the shop, and only for those', () => {
    for (const kid of kids)
      for (const { from, price } of kidLayers[kid].outfits)
        expect(Boolean(price)).toBe(from === 'shop');
  });

  it('puts everything on the child, and the look is still there after saving', () => {
    for (const kid of kids) {
      const look = startingLook(kid);
      for (const item of itemsFor(look)) {
        const wearing = wearPrize(look, item);
        expect(wearing).not.toEqual(look);
        expect(AvatarLook.process(wearing)).toMatchObject(wearing);
      }
    }
  });

  it('swaps a costume with boots of its own for clothes that show new shoes', () => {
    const pair = shopItems.find(({ kind }) => kind === 'shoes')!;
    for (const kid of kids) {
      const costume = kidLayers[kid].outfits.findIndex(({ shod }) => shod);
      const look = wearPrize(wearOutfit(startingLook(kid), costume), pair);
      expect(kidLayers[kid].outfits[look.outfit]!.shod).toBeFalsy();
      expect(kidLayers[kid].shoeStyles[look.shoeStyle]!.name).toBe(pair.name);
    }
  });

  it('draws a shop outfit from the painted one, also with full hands', () => {
    for (const kid of kids)
      for (const [i, { from }] of kidLayers[kid].outfits.entries()) {
        if (from !== 'shop') continue;
        expect(topHolding(kid, i).sheet).toBeDefined();
        expect(strapOver(kid, i).box).toBeDefined();
        expect(wearOutfit(startingLook(kid), i).outfit).toBe(i);
      }
  });
});

describe('buying', () => {
  it('spends stars, and never more than there are', () => {
    const bought = buy({}, cheap, 7);
    expect(spent(bought)).toBe(5);
    expect(buy(bought, shopItems[1]!, 7)).toBe(bought);
    expect(buy({}, dream, 199)).toEqual({});
    expect(buy({}, dream, 200)).toEqual({ [prizeKey(dream)]: 200 });
  });

  it('never charges twice for the same thing', () => {
    const bought = buy({}, cheap, 50);
    expect(buy(bought, cheap, 50)).toBe(bought);
  });

  it('sells another colour of something theirs for 5 stars', () => {
    const colors = byDesign(shopItems).find(([first]) => first!.design === 'hot dog hat')!;
    const [first, second] = colors as [ShopItem, ShopItem];
    expect(priceNow(second, {})).toBe(second.price);
    const bought = buy({}, first, first.price + 5);
    expect(priceNow(second, bought)).toBe(5);
    expect(priceNow(first, bought)).toBe(first.price);
    expect(spent(buy(bought, second, first.price + 5))).toBe(first.price + 5);
  });

  it('stands all colours of a design together, and all else alone', () => {
    const stands = byDesign(shopItems);
    expect(stands.flat()).toHaveLength(shopItems.length);
    for (const colors of stands)
      expect(new Set(colors.map(({ design, name }) => design ?? name)).size).toBe(1);
  });

  it('keeps only what makes sense from the device', () => {
    expect(Shop.process({ bought: { a: 5, b: -3, c: 'x' as never } }).bought).toEqual({ a: 5 });
  });
});

describe('stars flying to a price', () => {
  it('counts down to zero, a step with each star that lands', () => {
    for (const { price } of shopItems) {
      const landing = (star: number) => flight.time + flight.gap * star;
      const last = flyingStars(price) - 1;
      expect(leftToPay(price, 0)).toBe(price);
      expect(leftToPay(price, landing(0))).toBeLessThan(price);
      expect(leftToPay(price, landing(last) - 1)).toBeGreaterThan(0);
      expect(leftToPay(price, landing(last))).toBe(0);
    }
    expect(leftToPay(5, flight.time + flight.gap)).toBe(3);
  });
});

describe('what the builder offers', () => {
  it('shows a shop thing only once it is the child’s', () => {
    const cap = accessories.findIndex((a) => a.name === 'Galaxy cap');
    expect(ownAccessories('girl', [])).not.toContain(cap);
    expect(ownAccessories('girl', ['accessory:Galaxy cap'])[0]).toBe(cap);
    const boba = accessories.findIndex((a) => a.name === 'Strawberry boba tea');
    expect(ownAccessories('boy', [])).not.toContain(boba);
    expect(ownAccessories('boy', ['accessory:Strawberry boba tea'])[0]).toBe(boba);
    const pink = hairColors.findIndex(([name]) => name === 'Neon pink');
    expect(ownHairColors([])).toHaveLength(freeHairColors);
    expect(ownHairColors(['hair:Neon pink'])[0]).toBe(pink);
    for (const kid of kids) {
      const free = freeOutfits(kid);
      expect(ownOutfits(kid, [])).toEqual(free);
      expect(ownOutfits(kid, ['outfit:Sea captain outfit'])).toHaveLength(free.length + 1);
      const costume = kidLayers[kid].outfits.findIndex(({ name }) => name.endsWith('hero'));
      expect(ownOutfits(kid, [], costume)).toEqual([costume, ...free]);
      const boots = kidLayers[kid].shoeStyles.findIndex(({ name }) => name === 'Red Santa boots');
      expect(ownShoes(kid, [], 0)).toEqual(freeShoes(kid));
      expect(ownShoes(kid, ['shoes:Red Santa boots'], 0)).toEqual([boots, ...freeShoes(kid)]);
    }
  });

  it('never puts a shop thing in a mystery box', () => {
    const inShop = new Set(shopItems.map(prizeKey));
    const won: string[] = [];
    for (;;) {
      const [prize] = fillBoxes('books', { themes: [], won }, startingLook('girl'));
      if (!prize) break;
      expect(inShop).not.toContain(prizeKey(prize));
      won.push(prizeKey(prize));
    }
    expect(won.length).toBeGreaterThan(20);
  });
});
