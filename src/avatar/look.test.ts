import { describe, expect, it } from '@jest/globals';

import { AvatarLook, startingLook, toggleAccessory, wearOnePerPlace } from './look';
import { accessories } from './options';

const named = (name: string) => accessories.findIndex((a) => a.name === name);
const crown = named('Princess crown');
const tiara = named('Sparkly tiara');
const star = named('Star earrings');
const hoop = named('Hoop earrings');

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
    const look = { ...startingLook('boy', 3), topColor: 4, accessories: [star], made: true };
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
      made: false,
    });
  });

  it('falls back to the girl for an unknown kid', () => {
    expect(AvatarLook.process({ kid: 'robot' as never }).kid).toBe('girl');
  });
});
