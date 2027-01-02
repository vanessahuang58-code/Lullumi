import { existsSync } from 'node:fs';

import { describe, expect, it } from '@jest/globals';

import { startingLook } from './look';
import { accessories, kidLayers, kids, patternsFor } from './options';
import { canPose, nextPose, poseArt, poseNames } from './poses';
import { webpSize } from './webpSize.testing';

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

  // A sheet of another shape is stretched into its box, and its pattern hangs beside the clothes.
  it.each(kids)('fits every picture of the %s’s clothes in its place', (kid) => {
    const { layers } = poseArt(pose, kid);
    const pieces = [
      ...layers.tops.map((piece) => ({
        ...piece,
        part: 'top',
        frames: 3,
        patterns: patternsFor.top,
      })),
      ...layers.bottoms.map((piece) => ({
        ...piece,
        part: 'bottom',
        frames: 2,
        patterns: patternsFor.bottom,
      })),
      ...layers.shoes.map((piece, i) => ({
        ...piece,
        part: 'shoes',
        // Boots once more, cut to stay under a hem.
        frames: kidLayers[kid].shoeStyles[i]!.boots ? 6 : 3,
        patterns: patternsFor.shoes,
      })),
    ];
    for (const { name, box, part, frames, patterns } of pieces) {
      const slug = name.toLowerCase().replaceAll(/[^a-z]+/g, '-');
      const file = `assets/avatar/poses/${pose}/${kid}/${part}-${slug}`;
      const across = (sheet: string, count: number) => {
        const { width, height } = webpSize(sheet);
        return height / count / width;
      };
      expect([file, across(`${file}.webp`, frames)]).toEqual([
        file,
        expect.closeTo(box[3] / box[2], 1),
      ]);
      if (!existsSync(`${file}-pattern.webp`)) continue;
      expect([file, across(`${file}-pattern.webp`, patterns.length - 1)]).toEqual([
        file,
        expect.closeTo(box[3] / box[2], 1),
      ]);
    }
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
