import { describe, expect, it } from '@jest/globals';

import { startingLook } from './look';
import { accessories, kidLayers, kids } from './options';
import { canPose, nextPose, poseArt, poseNames } from './poses';

describe.each(poseNames)('the %s pose', (pose) => {
  // A new top, bottom or shoe in the builder needs its painting in every pose.
  it.each(kids)('has every top, bottom and shoe of the %s, in the builder’s order', (kid) => {
    const { sheets, layers } = poseArt(pose, kid);
    const { bottoms } = kidLayers[kid];
    // A shop outfit is a painted one in other colours, and nobody poses in shop shoes.
    const outfits = kidLayers[kid].outfits.filter(({ like }) => !like);
    const shoeStyles = kidLayers[kid].shoeStyles.filter(({ sold }) => !sold);
    const names = (all: readonly { readonly name: string }[]) => all.map(({ name }) => name);
    expect(names(layers.tops)).toEqual(names(outfits));
    expect(names(layers.bottoms)).toEqual(names(bottoms));
    expect(names(layers.shoes)).toEqual(names(shoeStyles));
    expect(sheets.tops).toHaveLength(outfits.length);
    expect(sheets.bottoms).toHaveLength(bottoms.length);
    expect(sheets.shoes).toHaveLength(shoeStyles.length);
  });

  it.each(kids)('has a place for each part the %s draws', (kid) => {
    const { sheets, layers } = poseArt(pose, kid);
    layers.tops.forEach((top, i) => {
      expect(Boolean(top.arm)).toBe(Boolean(sheets.arms?.[i]));
      expect(Boolean(top.under)).toBe(Boolean(sheets.topUnders?.[i]));
    });
    layers.bottoms.forEach((bottom, i) =>
      expect(Boolean(bottom.under)).toBe(Boolean(sheets.bottomUnders?.[i])),
    );
    expect(Boolean(layers.hands)).toBe(sheets.hands !== undefined);
  });
});

it('never strikes the same pose twice in a row', () => {
  let before = nextPose();
  for (let i = 0; i < 40; i++) {
    const pose = nextPose();
    expect(pose).not.toBe(before);
    before = pose;
  }
});

it.each(kids)('leaves a %s standing in shoes and wings that no pose has', (kid) => {
  const look = startingLook(kid);
  expect(canPose(look)).toBe(true);
  const shoeStyle = kidLayers[kid].shoeStyles.findIndex(({ sold }) => sold);
  expect(canPose({ ...look, shoeStyle })).toBe(false);
  const wings = accessories.findIndex(({ place }) => place === 'back');
  expect(canPose({ ...look, accessories: [wings] })).toBe(false);
});
