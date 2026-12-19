import { describe, expect, it } from '@jest/globals';

import {
  AvatarLook,
  lookFromSaved,
  lookToSaved,
  startingLook,
  switchCompanion,
  switchKid,
  toggleAccessory,
  wearOnePerPlace,
} from './look';
import { accessories, companions, kidHair, markingsFor, thingsFor } from './options';

const named = (name: string) => accessories.findIndex((a) => a.name === name);
const crown = named('Princess crown');
const tiara = named('Sparkly tiara');
const star = named('Star earrings');
const hoop = named('Hoop earrings');
const starClip = named('Star clip');

describe('accessories', () => {
  it('wears one in each place, keeping the last picked', () => {
    expect(wearOnePerPlace([crown, star, tiara])).toEqual([tiara, star]);
  });

  it('swaps out the one already in that place', () => {
    expect(toggleAccessory([crown, star], hoop)).toEqual([crown, hoop]);
  });

  it('takes one off when picked again', () => {
    expect(toggleAccessory([crown, star], crown)).toEqual([star]);
  });
});

describe('AvatarLook.process', () => {
  it('keeps picks that name an option', () => {
    const look = { ...startingLook('boy', 3), topColor: 4, accessories: [star] };
    expect(AvatarLook.process(look)).toEqual({ id: 'avatar', ...look });
  });

  it('starts anything unknown as the kid painting', () => {
    const start = startingLook('boy2');
    expect(
      AvatarLook.process({
        kid: 'boy2',
        skin: 999,
        hairColor: -1,
        top: 1.5,
        accessories: [999, crown],
        companion: 42,
      }),
    ).toMatchObject({
      kid: 'boy2',
      skin: start.skin,
      hairColor: start.hairColor,
      top: 0,
      accessories: [crown],
      companion: 0,
    });
  });

  it('keeps a pick that shares a place with what the painting already wears', () => {
    const bow = named('Bow');
    expect(AvatarLook.process({ kid: 'girl', accessories: [bow, starClip] }).accessories).toEqual([
      bow,
    ]);
  });

  it('leaves out what the painting already wears', () => {
    expect(AvatarLook.process({ kid: 'girl', accessories: [starClip, star] }).accessories).toEqual([
      star,
    ]);
  });

  it('falls back to the girl for an unknown kid', () => {
    expect(AvatarLook.process({ kid: 'robot' as never }).kid).toBe('girl');
  });
});

describe('switchKid', () => {
  it('keeps colours and outfit, and takes the new kid hair and painted accessories into account', () => {
    const look = { ...startingLook('boy'), skin: 9, topColor: 4, accessories: [starClip, star] };
    expect(switchKid(look, 'girl')).toEqual({
      ...look,
      kid: 'girl',
      hairStyle: kidHair.girl,
      accessories: [star],
    });
  });
});

describe('saved looks', () => {
  it('are kept by option name and read back the same', () => {
    const look = {
      ...startingLook('boy2', 7),
      skin: 3,
      topColor: 5,
      shoes: 2,
      accessories: [crown, hoop],
    };
    const saved = lookToSaved(look);
    expect(saved).toMatchObject({ kid: 'boy2', accessories: ['Princess crown', 'Hoop earrings'] });
    expect(lookFromSaved(saved)).toEqual(look);
  });

  it('start over from anything unreadable', () => {
    expect(lookFromSaved(null)).toEqual({});
    expect(lookFromSaved({ kid: 'boy', skin: 3, accessories: [2] })).toEqual({
      kid: 'boy',
      accessories: [],
    });
  });

  it('leave out names no longer offered', () => {
    expect(lookFromSaved({ kid: 'girl', skin: 'Moon dust', accessories: ['Cape', 'Bow'] })).toEqual(
      {
        kid: 'girl',
        accessories: [named('Bow')],
      },
    );
  });
});

describe('companion dress-up', () => {
  const fox = companions.findIndex((c) => c.pet === 'fox');
  const cat = companions.findIndex((c) => c.pet === 'cat');

  it('starts each friend as their own girl or boy', () => {
    expect(startingLook('girl', fox).petSex).toBe(1);
    expect(startingLook('girl', cat).petSex).toBe(0);
  });

  it('keeps a worn thing the new friend also has, and starts its markings plain', () => {
    const goggles = thingsFor(fox, 'head').indexOf('Goggles');
    const crown = thingsFor(fox, 'head').indexOf('Crown');
    const dressed = { ...startingLook('girl', fox), petHead: crown, petMarkings: 1 };
    const switched = switchCompanion(dressed, cat);
    expect(thingsFor(cat, 'head')[switched.petHead]).toBe('Crown');
    expect(switched.petMarkings).toBe(0);
    expect(switched.petSex).toBe(0);
    // The cat has no goggles, so they come off.
    expect(switchCompanion({ ...dressed, petHead: goggles }, cat).petHead).toBe(0);
  });

  it("saves markings and worn things by name, among that friend's own", () => {
    const look = { ...startingLook('boy', cat), petMarkings: 1, petHead: 2, petBody: 3, petFur: 4 };
    const saved = lookToSaved(look);
    expect(saved.petMarkings).toBe(markingsFor(cat)[1]);
    expect(lookFromSaved(saved)).toMatchObject({
      companion: cat,
      petMarkings: 1,
      petHead: 2,
      petBody: 3,
      petFur: 4,
    });
  });
});
