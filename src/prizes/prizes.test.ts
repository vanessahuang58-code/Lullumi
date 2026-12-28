import { describe, expect, it } from '@jest/globals';

import { startingLook } from '@/avatar/look';
import { accessories, freeHairColors, hairColors, kidLayers, kids } from '@/avatar/options';
import { bagFor, pieceFor } from '@/avatar/pieces';
import { prizeHair, prizeOutfits, prizeThemes } from '@/avatar/prizeItems';
import { library } from '@/stories/library';

import {
  afterBook,
  booksPerPrize,
  boxCount,
  fillBoxes,
  nextToOpen,
  ownAccessories,
  ownHairColors,
  ownOutfits,
  Prizes,
  prizeKey,
  prizesLeft,
  wearPrize,
} from './prizes';
import { themedBooks, themeOf } from './themes';

const none = { books: 0, themes: [], waiting: [], won: [] } as const;
const girl = startingLook('girl');

describe('earning mystery prizes', () => {
  it('gives one every ten books of any kind', () => {
    let now: ReturnType<typeof afterBook> = none;
    for (let i = 1; i < booksPerPrize; i++) now = afterBook(now, 'any-book');
    expect(now.waiting).toEqual([]);
    now = afterBook(now, 'any-book');
    expect(now.waiting).toEqual(['books']);
  });

  it('gives a theme prize for the first book of a theme only', () => {
    const first = afterBook(none, 'haunted-house-pumpkin-street');
    expect(first.waiting).toEqual(['halloween']);
    expect(afterBook(first, 'halloween-costume-came-alive').waiting).toEqual(['halloween']);
    expect(afterBook(first, 'coral-reef-day').waiting).toEqual(['halloween', 'sea']);
  });
});

describe('the mystery boxes', () => {
  it('hold different prizes that fit the theme and the kid', () => {
    for (const kid of kids)
      for (const theme of prizeThemes) {
        const boxes = fillBoxes(theme, none, startingLook(kid));
        expect(new Set(boxes.map(prizeKey)).size).toBe(boxCount);
        for (const prize of boxes) expect(prize.theme).toBe(theme);
      }
  });

  it('never hold a prize already won, or one from a theme not read yet', () => {
    const won: string[] = [];
    for (;;) {
      const boxes = fillBoxes('books', { themes: ['sea'], won }, girl);
      if (boxes.length === 0) break;
      for (const prize of boxes) {
        expect(won).not.toContain(prizeKey(prize));
        expect([undefined, 'sea']).toContain(prize.theme);
      }
      won.push(prizeKey(boxes[0]!));
    }
    expect(won.length).toBeGreaterThan(50);
  });

  it('hold no hair colour for a child with no hair', () => {
    const bald = { ...girl, hairStyle: kidLayers.girl.hair.indexOf('Bald') };
    const won: string[] = [];
    for (let boxes; (boxes = fillBoxes('books', { themes: prizeThemes, won }, bald))[0];) {
      expect(boxes.some((prize) => prize.kind === 'hair')).toBe(false);
      won.push(prizeKey(boxes[0]));
    }
  });
});

describe('prizes', () => {
  it('have a picture for every kid who can wear them, and names of their own', () => {
    expect(new Set(accessories.map((a) => a.name)).size).toBe(accessories.length);
    expect(new Set(hairColors.map(([name]) => name)).size).toBe(hairColors.length);
    for (const { of, only, sheet, frame, back } of accessories) {
      // Fire hair has a picture for each hairstyle instead (shop.test.ts).
      if (!of || sheet === 'hair') continue;
      if (sheet === 'held') {
        expect(bagFor(frame)).toBeDefined();
        continue;
      }
      for (const kid of only ? [only] : kids)
        for (const name of back ? [frame, back] : [frame])
          expect(pieceFor(name, kid)).toBeDefined();
    }
  });

  it('stop offering boxes once a child has won everything', () => {
    const all = { ...none, themes: prizeThemes };
    const won = prizesLeft('books', all, girl).map(prizeKey);
    const waiting = ['books', 'sea'] as const;
    expect(nextToOpen({ ...all, waiting, won: won.slice(1) }, girl)).toBe('books');
    expect(nextToOpen({ ...all, waiting, won }, girl)).toBeUndefined();
    expect(nextToOpen(all, girl)).toBeUndefined();
  });

  it('show in the builder only once won', () => {
    const hat = accessories.findIndex((a) => a.name === 'Witch hat');
    expect(ownAccessories('girl', [])).not.toContain(hat);
    expect(ownAccessories('girl', ['accessory:Witch hat'])[0]).toBe(hat);
    const { name } = prizeHair[0]!;
    expect(ownHairColors([])).toHaveLength(freeHairColors);
    expect(ownHairColors([`hair:${name}`])[0]).toBe(freeHairColors);
  });

  it('can be put on, once', () => {
    const hat = { kind: 'accessory', name: 'Witch hat' } as const;
    const wearing = wearPrize(girl, hat);
    expect(wearing.accessories.map((a) => accessories[a]!.name)).toEqual(['Witch hat']);
    expect(wearPrize(wearing, hat)).toBe(wearing);
    const { name } = prizeHair[0]!;
    expect(wearPrize(girl, { kind: 'hair', name }).hairColor).toBe(freeHairColors);
  });

  it('can be a whole outfit, for the kid it was painted for', () => {
    const marked = kids.flatMap((kid) =>
      kidLayers[kid].outfits.flatMap(({ from, name }) => (from === 'prize' ? [name] : [])),
    );
    expect(new Set(prizeOutfits.map(({ name }) => name))).toEqual(new Set(marked));

    const gown = { kind: 'outfit', name: 'Ocean gown' } as const;
    const index = kidLayers.girl.outfits.findIndex(({ name }) => name === gown.name);
    expect(ownOutfits('girl', [])).not.toContain(index);
    expect(ownOutfits('girl', [prizeKey(gown)])[0]).toBe(index);
    expect(wearPrize(girl, gown).outfit).toBe(index);

    const offered = (kid: 'girl' | 'boy') =>
      prizesLeft('sea', none, startingLook(kid)).map(({ name }) => name);
    expect(offered('girl')).toContain(gown.name);
    expect(offered('boy')).not.toContain(gown.name);
  });

  it('keep only what makes sense from the device', () => {
    expect(
      Prizes.process({ books: -2, themes: ['x'], waiting: ['books', 'y'], won: 'no' } as never),
    ).toEqual({ id: 'prizes', books: 0, themes: [], waiting: ['books'], won: [] });
  });
});

describe('themes', () => {
  it('name real books', () => {
    const ids = new Set(library.map(({ id }) => id));
    expect(themedBooks.filter((id) => !ids.has(id))).toEqual([]);
    expect(themeOf('coral-reef-day')).toBe('sea');
    expect(themeOf('dinosaur-who-ate-the-homework')).toBeUndefined();
  });
});
