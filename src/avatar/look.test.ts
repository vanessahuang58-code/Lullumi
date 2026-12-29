import { describe, expect, it } from '@jest/globals';

import { heldThing, strapOver, topHolding } from './holding';
import { kidSheets } from './kid-sheets';
import { shopShoeArt } from './shopShoes';
import {
  AvatarLook,
  lookFromSaved,
  lookToSaved,
  startAs,
  startingLook,
  surprise,
  switchCompanion,
  toggleAccessory,
  wearOnePerPlace,
  wearOutfit,
  type LookValues,
} from './look';
import { fitted, petLayerSheets } from './art';
import {
  accessories,
  accessoriesFor,
  bottomWith,
  clothPatterns,
  companions,
  cutOf,
  faceShapes,
  freeShoes,
  kidLayers,
  kids,
  markingsFor,
  styleUnderHat,
  thingsFor,
  type Accessory,
} from './options';
import { bagFor, pieceFor } from './pieces';

const named = (name: string) => accessories.findIndex((a) => a.name === name);
const outfitOf = (kid: 'girl' | 'boy', name: string) =>
  kidLayers[kid].outfits.findIndex((o) => o.name === name);
const crown = named('Princess crown');
const tiara = named('Sparkly tiara');
const star = named('Star earrings');
const hoop = named('Hoop earrings');
const starClip = named('Star clip');

describe('accessories', () => {
  it('wears one in each place, keeping the last picked', () => {
    expect(wearOnePerPlace([crown, star, tiara])).toEqual([star, tiara]);
  });

  it('swaps out the one already in that place', () => {
    expect(toggleAccessory([crown, star], hoop)).toEqual([crown, hoop]);
  });

  it('swaps a hat for a clip, since both go on the head', () => {
    expect(toggleAccessory([crown, star], starClip)).toEqual([star, starClip]);
  });

  it('leaves a hand free under wings, but not under a guitar, which is on the back too', () => {
    const [wings, balloon, guitar] = [
      'Ember red dragon wings',
      'Sky blue happy balloon',
      'Guitar',
    ].map((name) => accessories.findIndex((a) => a.name === name)) as [number, number, number];
    expect(wearOnePerPlace([wings, balloon])).toEqual([wings, balloon]);
    expect(wearOnePerPlace([wings, balloon, guitar])).toEqual([guitar]);
    expect(wearOnePerPlace([guitar, wings])).toEqual([wings]);
  });

  it('takes one off when picked again', () => {
    expect(toggleAccessory([crown, star], crown)).toEqual([star]);
  });
});

describe('AvatarLook.process', () => {
  it('starts a look saved before smiles and heights with the painted ones', () => {
    expect(AvatarLook.process({ kid: 'girl' })).toMatchObject({
      smile: startingLook('girl').smile,
      height: startingLook('girl').height,
    });
  });

  it('keeps picks that name an option', () => {
    const look = { ...startingLook('boy', 3), topColor: 4, accessories: [star] };
    expect(AvatarLook.process(look)).toEqual({ id: 'avatar', made: false, ...look });
  });

  it('starts anything unknown as the kid was painted', () => {
    const start = startingLook('boy');
    expect(
      AvatarLook.process({
        kid: 'boy',
        skin: 999,
        hairStyle: 99,
        outfit: 99,
        hairColor: -1,
        top: 1.5,
        accessories: [999, crown],
        companion: 42,
      }),
    ).toMatchObject({
      kid: 'boy',
      skin: start.skin,
      hairStyle: 0,
      outfit: 0,
      hairColor: start.hairColor,
      top: 0,
      accessories: [crown],
      companion: 0,
    });
  });

  it('wears one accessory in each place', () => {
    const bow = named('Bow');
    expect(AvatarLook.process({ kid: 'girl', accessories: [starClip, bow] }).accessories).toEqual([
      bow,
    ]);
  });

  it('falls back to the girl for an unknown kid', () => {
    expect(AvatarLook.process({ kid: 'robot' as never }).kid).toBe('girl');
  });
});

describe('startAs', () => {
  it('starts the other kid in their own hair and clothes, keeping skin and friend', () => {
    const look = { ...startingLook('girl', 3), skin: 9, hairStyle: 7, outfit: 7, petFur: 2 };
    expect(startAs('boy', look)).toEqual({ ...startingLook('boy', 3), skin: 9, petFur: 2 });
  });
});

describe('kid layers', () => {
  it('have a painted sheet for every hairstyle and outfit named', () => {
    for (const kid of kids) {
      expect(kidSheets[kid].hair).toHaveLength(kidLayers[kid].hair.length);
      expect(kidSheets[kid].hairUnderHat).toHaveLength(kidLayers[kid].hair.length);
      expect(kidSheets[kid].tops).toHaveLength(
        kidLayers[kid].outfits.filter(({ like }) => !like).length,
      );
      expect(kidSheets[kid].bottoms).toHaveLength(kidLayers[kid].bottoms.length);
    }
  });
});

describe('hair under a hat', () => {
  it('shows sides from another style where a style has none', () => {
    const { hair } = kidLayers.boy;
    expect(hair[styleUnderHat('boy', hair.indexOf('Afro'))]).toBe('Curly top');
    expect(hair[styleUnderHat('boy', hair.indexOf('Messy'))]).toBe('Messy');
    for (const kid of kids)
      for (const style of kidLayers[kid].hair.keys())
        expect(kidLayers[kid].hair[styleUnderHat(kid, style)]).toBeDefined();
  });

  it('is all inside a bonnet or durag', () => {
    for (const kid of kids) {
      const { hair } = kidLayers[kid];
      expect(hair[styleUnderHat(kid, hair.indexOf('Afro'), true)]).toBe('Bald');
    }
  });
});

describe('accessories saved under an old name', () => {
  it('come back as what they are now', () => {
    const { accessories: worn } = lookFromSaved({
      kid: 'girl',
      outfit: kidLayers.girl.outfits[0]!.name,
      accessories: ['Pink flowers'],
    });
    expect(worn).toEqual([named('Hibiscus')]);
  });
});

describe('outfits', () => {
  it('bring a matching bottom, unless the child picked their own', () => {
    const wear = (look: LookValues, name: string) => wearOutfit(look, outfitOf('girl', name));
    const bottom = (look: LookValues) => kidLayers.girl.bottoms[look.pants]!.name;
    const knit = wear(startingLook('girl'), 'Cable knit sweater');
    expect(knit.pants).toBe(bottomWith('girl', knit.outfit));
    const shorts = kidLayers.girl.bottoms.findIndex((b) => b.name === 'Shorts');
    expect(bottom(wear({ ...knit, pants: shorts }, 'Moon hoodie'))).toBe('Shorts');
  });

  it('come from the closest one when saved before tops and bottoms came apart', () => {
    const outfit = (kid: 'girl' | 'boy', name: string) =>
      kidLayers[kid].outfits[lookFromSaved({ kid, outfit: name }).outfit!]!.name;
    for (const name of ['Cozy knit and jeans', 'Jacket and cargo pants', 'Yoga set'])
      expect(outfit('girl', name)).toBeDefined();
    expect(outfit('girl', 'Moon hoodie and jeans')).toBe('Moon hoodie');
    expect(outfit('boy', 'Plaid suit')).toBe('Suit jacket');
  });
});

it('dresses a boy saved in the ripped jeans in his plain ones', () => {
  const { pants } = AvatarLook.process(
    lookFromSaved({ kid: 'boy', outfit: 'Polo shirt', pants: 'Skinny jeans' }),
  );
  expect(kidLayers.boy.bottoms[pants!]?.name).toBe('Straight jeans');
});

describe('worn accessories', () => {
  it('have a drawing for every worn piece', () => {
    for (const { sheet, frame, back } of accessories as readonly Accessory[])
      if (sheet === 'worn')
        for (const name of back === undefined ? [frame] : [back, frame])
          expect(fitted.worn.names).toContain(name);
  });
});

describe('surprise', () => {
  it('always changes the hair or the outfit, to one the kid has', () => {
    for (const kid of kids)
      for (const roll of [0, 0.34, 0.5, 0.999]) {
        const look = startingLook(kid);
        const features = surprise(look, 'features', () => roll);
        expect(features.hairStyle).not.toBe(look.hairStyle);
        expect(kidLayers[kid].hair[features.hairStyle]).toBeDefined();
        expect(features.skin).toBe(look.skin);
        const outfit = surprise(look, 'outfit', () => roll);
        expect(outfit.outfit).not.toBe(look.outfit);
        expect(outfit.accessories).toEqual(look.accessories);
        expect(AvatarLook.process(outfit)).toMatchObject(outfit);
      }
  });

  it('never gives away a shop or prize outfit', () => {
    for (const kid of kids)
      kidLayers[kid].outfits.forEach((_, outfit) => {
        const got = surprise({ ...startingLook(kid), outfit }, 'outfit', () => 0.999).outfit;
        expect(kidLayers[kid].outfits[got]!.from).toBeUndefined();
      });
  });
});

describe('saved looks', () => {
  it('are kept by option name and read back the same', () => {
    const look = {
      ...startingLook('boy', 7),
      skin: 3,
      hairStyle: kidLayers.boy.hair.indexOf('Buzz cut'),
      outfit: outfitOf('boy', 'Star jacket'),
      topColor: 5,
      shoeStyle: 0,
      shoes: 2,
      smile: 2,
      height: 0,
      accessories: [crown, hoop],
    };
    const saved = lookToSaved(look);
    expect(saved).toMatchObject({
      kid: 'boy',
      hairStyle: 'Buzz cut',
      outfit: 'Star jacket',
      accessories: ['Princess crown', 'Hoop earrings'],
    });
    expect(lookFromSaved(saved)).toEqual(look);
  });

  it('turn the old boy in the star cap into the boy wearing it, with the hair he picked', () => {
    const old = {
      kid: 'boy2',
      skin: 'Honey',
      hairStyle: 'Middle part',
      accessories: ['Headphones'],
    };
    const look = AvatarLook.process(lookFromSaved(old));
    expect(look).toMatchObject({
      kid: 'boy',
      skin: 5,
      hairStyle: kidLayers.boy.hair.indexOf('Fluffy curtains'),
      outfit: kidLayers.boy.outfits.findIndex((o) => o.name === 'Varsity jacket'),
      accessories: [named('Star cap')],
    });
  });

  it.each([
    ['Wide cheeks', 'Round cheeks'],
    ['Angular', 'Slim'],
  ] as const)('turn the %s face, no longer offered, into %s', (old, now) => {
    expect(lookFromSaved({ kid: 'girl', outfit: 'Star dress', faceShape: old })).toMatchObject({
      faceShape: faceShapes.indexOf(now),
    });
  });

  it('keep the star clip the girl used to be painted with, unless another clip was picked', () => {
    const old = { kid: 'girl', hairStyle: 'Low buns' };
    expect(lookFromSaved({ ...old, accessories: [] })).toEqual({
      kid: 'girl',
      hairStyle: kidLayers.girl.hair.indexOf('Space buns'),
      accessories: [starClip],
    });
    const bow = lookFromSaved({ ...old, accessories: ['Bow'] });
    expect(AvatarLook.process(bow).accessories).toEqual([named('Bow')]);
  });

  it('respect a star clip taken off since', () => {
    const look = { ...startingLook('girl'), accessories: [] };
    expect(lookFromSaved(lookToSaved(look))).toEqual(look);
  });

  it("leave out hair that isn't the kid's own", () => {
    const saved = { kid: 'boy', outfit: 'Zip hoodie', hairStyle: 'Space buns' };
    expect(lookFromSaved(saved)).toEqual({
      kid: 'boy',
      outfit: outfitOf('boy', 'Zip hoodie'),
    });
  });

  it('turn a hairstyle no longer offered into the closest one, for each kid', () => {
    const hair = (kid: 'girl' | 'boy', hairStyle: string) => {
      const look = lookFromSaved({ kid, outfit: 'Star sweater', hairStyle });
      return kidLayers[kid].hair[look.hairStyle!];
    };
    expect(hair('girl', 'Long pigtails')).toBe('Curly pigtails');
    expect(hair('girl', 'Curly')).toBe('Spiral curls');
    expect(hair('boy', 'Top knot')).toBe('Low ponytail');
  });

  it('start over from anything unreadable', () => {
    expect(lookFromSaved(null)).toEqual({});
    expect(lookFromSaved({ kid: 'boy', skin: 3, accessories: [2] })).toEqual({
      kid: 'boy',
      accessories: [],
    });
  });

  it('swap a cloth pattern no longer offered for the nearest one', () => {
    const { top, bottom } = lookFromSaved({ kid: 'girl', top: 'Gingham', bottom: 'Big dots' });
    expect([clothPatterns[top!], clothPatterns[bottom!]]).toEqual(['Plaid', 'Polka dots']);
  });

  it('leave out names no longer offered', () => {
    expect(
      lookFromSaved({
        kid: 'girl',
        outfit: 'Overalls',
        skin: 'Moon dust',
        accessories: ['Cape', 'Bow'],
      }),
    ).toEqual({
      kid: 'girl',
      outfit: outfitOf('girl', 'Overalls'),
      accessories: [named('Bow')],
    });
  });
});

describe('a closed hand', () => {
  it('has every top to go with it', () => {
    for (const kid of kids)
      for (const outfit of kidLayers[kid].outfits.keys())
        for (const raised of [false, true])
          expect(topHolding(kid, outfit, raised)).toMatchObject({
            sheet: expect.anything(),
            pattern: expect.anything(),
            box: expect.any(Array),
          });
  });

  it('goes up to the shoulder in every top, drawn for it', () => {
    for (const kid of kids)
      for (const outfit of kidLayers[kid].outfits.keys())
        expect(topHolding(kid, outfit, true).box).not.toEqual(topHolding(kid, outfit).box);
  });

  it('holds one thing at a time', () => {
    const accessories = [named('Little purse'), named('Ice cream')];
    expect(AvatarLook.process({ kid: 'girl', accessories }).accessories).toEqual([
      named('Ice cream'),
    ]);
  });
});

describe('painted accessories', () => {
  it('stay off the other, and keep their place free', () => {
    const purse = named('Little purse');
    const worn = (kid: 'girl' | 'boy') =>
      AvatarLook.process({ kid, accessories: [purse, named('Backpack')] }).accessories;
    expect(worn('girl')).toEqual([purse]);
    expect(worn('boy')).toEqual([named('Backpack')]);
  });

  it('have a picture for every kid who can wear them', () => {
    for (const kid of kids)
      for (const a of accessoriesFor(kid)) {
        const { sheet, frame, back }: Accessory = accessories[a]!;
        if (sheet === 'held') expect(bagFor(frame)).toBeDefined();
        if (sheet === 'hand') expect(heldThing(kid, frame)).toBeDefined();
        // A bag in the boy's fist has a sheet with his hand in it, which hers has not.
        if (sheet === 'held' && kid === 'boy')
          expect(heldThing('boy', frame)!.source).not.toBe(bagFor(frame)!.source);
        if (sheet === 'strap') {
          expect(pieceFor(frame, kid)).toBeDefined();
          for (const outfit of kidLayers[kid].outfits.keys()) {
            const { source, box } = strapOver(kid, outfit);
            expect(source).toBeDefined();
            expect(box).toHaveLength(4);
          }
        }
        if (sheet !== 'piece') continue;
        for (const name of back ? [frame, back] : [frame])
          expect(pieceFor(name, kid)).toBeDefined();
      }
  });

  it('name real outfits and hairstyles they are worn another way with, and real hairstyles as lifting them', () => {
    const worn = kids.flatMap((k) => [
      ...kidLayers[k].outfits.map((o) => o.name),
      ...kidLayers[k].hair,
    ]);
    for (const { frame } of accessories)
      for (const kid of kids) {
        const { under = [], lift = {} } = pieceFor(frame, kid) ?? {};
        // Both kids' sheets have the same frames, so a name may be the other kid's.
        for (const name of under) expect(worn).toContain(name);
        for (const name of Object.keys(lift)) expect(kidLayers[kid].hair).toContain(name);
      }
  });

  it('have a picture on each kid for every piece and colour', () => {
    for (const { sheet, frame, only } of accessories as readonly Accessory[])
      for (const kid of kids)
        if (sheet === 'piece' && (only ?? kid) === kid)
          expect([frame, kid, pieceFor(frame, kid)?.source]).toEqual([
            frame,
            kid,
            expect.anything(),
          ]);
  });

  it('hang the star necklace its own way on every top, with its light on the star', () => {
    for (const kid of kids) {
      const { under = [], glint = [] } = pieceFor('shiningStar:Gold', kid)!;
      // The first top wears the plain frame.
      expect(kidLayers[kid].outfits.slice(1).map(({ name }) => name)).toEqual(
        expect.arrayContaining([...under]),
      );
      expect(glint).toHaveLength(under.length + 1);
      for (const [x, y] of glint) {
        expect(x).toBeGreaterThan(0);
        expect(x).toBeLessThan(1);
        expect(y).toBeGreaterThan(0);
        expect(y).toBeLessThan(1);
      }
    }
  });

  it('put a clip on a soft band when there is no hair to hold it', () => {
    for (const kid of kids) {
      expect(pieceFor('slim', kid)).toBeDefined();
      expect(kidLayers[kid].hair).toContain('Bald');
    }
  });
});

describe('shoes', () => {
  it('come with each outfit, and stay when another pair was picked', () => {
    const { shoeStyles } = kidLayers.girl;
    const own = (outfit: string) =>
      shoeStyles[AvatarLook.process(lookFromSaved({ kid: 'girl', outfit })).shoeStyle!]!.name;
    expect(own('Star blouse')).toBe('Star sneakers');
    expect(own('Pirate outfit')).toBe('Lace-up boots');
    const saved = { kid: 'girl', outfit: 'Star blouse', shoeStyle: 'Lace-up boots' };
    expect(shoeStyles[lookFromSaved(saved).shoeStyle!]!.name).toBe('Lace-up boots');
  });

  it('have a sheet for each style, and every outfit names one of them', () => {
    for (const kid of kids) {
      const { shoeStyles, outfits } = kidLayers[kid];
      expect(kidSheets[kid].shoes).toHaveLength(freeShoes(kid).length);
      for (const { sold } of shoeStyles)
        if (sold) expect(shopShoeArt[sold.art]?.[kid]).toBeDefined();
      for (const { shoes } of outfits)
        if (shoes) expect(shoeStyles.map((s) => s.name)).toContain(shoes);
    }
  });
});

describe('companion dress-up', () => {
  const fox = companions.findIndex((c) => c.pet === 'fox');
  const cat = companions.findIndex((c) => c.pet === 'cat');
  const wolf = companions.findIndex((c) => c.pet === 'wolf');

  it('starts each friend as their own girl or boy', () => {
    expect(startingLook('girl', fox).petSex).toBe(1);
    expect(startingLook('girl', cat).petSex).toBe(0);
  });

  it('keeps an outfit the new friend also has, and starts its markings plain', () => {
    const wizard = thingsFor(fox, 'head').indexOf('Little wizard');
    const flowers = thingsFor(fox, 'head').indexOf('Flower crown');
    const dressed = { ...startingLook('girl', fox), petHead: flowers, petMarkings: 1 };
    const switched = switchCompanion(dressed, wolf);
    expect(thingsFor(wolf, 'head')[switched.petHead]).toBe('Flower crown');
    expect(switched.petMarkings).toBe(0);
    expect(switched.petSex).toBe(0);
    // Luna has no wizard outfit, so it comes off.
    expect(switchCompanion({ ...dressed, petHead: wizard }, wolf).petHead).toBe(0);
  });

  it('dresses painted friends in whole outfits, with no separate body things', () => {
    expect(thingsFor(fox, 'body')).toEqual(['None']);
    expect(thingsFor(fox, 'head')).toContain('Cozy beanie');
  });

  it('has markings, eye colours and lashes painted for each friend in every outfit', () => {
    for (const [i] of companions.entries()) {
      const cut = cutOf(i);
      if (!cut) continue;
      expect(petLayerSheets[cut]).toHaveLength(thingsFor(i, 'head').length);
      expect(markingsFor(i).length).toBeGreaterThan(1);
    }
  });

  it("saves markings and worn things by name, among that friend's own", () => {
    const look = { ...startingLook('boy', wolf), petMarkings: 1, petHead: 2, petFur: 4 };
    const saved = lookToSaved(look);
    expect(saved.petMarkings).toBe(markingsFor(wolf)[1]);
    expect(lookFromSaved(saved)).toMatchObject({
      companion: wolf,
      petMarkings: 1,
      petHead: 2,
      petFur: 4,
    });
  });
});
