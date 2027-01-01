import { describe, expect, it } from '@jest/globals';

import { accessoryGroups, groupOf } from './accessoryGroups';
import { charmArt } from './charmArt';
import { beeWays, charmReach, onRing, placesFor, ringOn } from './charms';
import { startingLook, toggleAccessory } from './look';
import { accessories, kidLayers, type Kid } from './options';

const kids = ['girl', 'boy'] as const satisfies readonly Kid[];
const charms = accessories.filter((a) => a.sheet === 'charm');
const named = (name: string) => accessories.findIndex((a) => a.name === name);

describe('moving accessories', () => {
  it('fit every hairstyle, with a picture for each part', () => {
    for (const kid of kids)
      for (const hairStyle of kidLayers[kid].hair.keys()) {
        const look = { ...startingLook(kid), hairStyle };
        const { stars, beads, fly } = placesFor(look);
        expect(fly).toHaveLength(2);
        for (const [art] of stars) expect(charmArt[`star-${art}`]).toBeDefined();
        for (const [art] of beads) expect(charmArt[`string-${art}`]).toBeDefined();
        expect(Math.min(stars.length, beads.length)).toBeGreaterThan(0);
        for (const charm of charms) {
          const box = charmReach(charm, look);
          expect(box.every(Number.isFinite)).toBe(true);
          expect(box[2] * box[3]).toBeGreaterThan(0);
        }
      }
  });

  it('circle the head from left to right in front of the face', () => {
    const ring = ringOn('dizzy', startingLook('girl', 1));
    expect(onRing(ring, 0.1).x).toBeLessThan(onRing(ring, 0.4).x);
    expect(onRing(ring, 0.25).near).toBeCloseTo(1);
    expect(onRing(ring, 0.75).near).toBeCloseTo(-1);
  });

  it('let the bee fly at an even speed and end where it began', () => {
    for (const kid of kids) {
      const { at, length, front } = beeWays[kid];
      expect(at(0.9999).x).toBeCloseTo(at(0).x, 0);
      expect(at(0.9999).y).toBeCloseTo(at(0).y, 0);
      const [a, b] = [at(0.4), at(0.4005)];
      expect(Math.hypot(b.x - a.x, b.y - a.y)).toBeCloseTo(length * 0.0005, 0);
      for (const [from, to] of front) expect(at((from + to) / 2).near).toBeGreaterThan(0);
    }
  });

  it('let the bee fly along with a hat', () => {
    const [bee, hat] = [named('Buzzy bee'), named('Star cap')];
    expect(toggleAccessory([hat], bee)).toEqual([hat, bee]);
    expect(toggleAccessory([hat], named('Magic rainbow'))).toEqual([named('Magic rainbow')]);
  });
});

describe('kinds of accessories', () => {
  it('have something in each, and only one worn of each', () => {
    for (const group of accessoryGroups) {
      const inGroup = accessories.filter((a) => groupOf(a) === group);
      expect(inGroup.length).toBeGreaterThan(0);
      expect(new Set(inGroup.map(({ place }) => place)).size).toBe(1);
    }
  });

  it('sort by where a thing is worn', () => {
    const group = (name: string) => groupOf(accessories[named(name)]!);
    expect(group('Seaside beads and shells')).toBe('In the hair');
    expect(group('Fluffy raining cloud')).toBe('Over the head');
    expect(group('Buzzy bee')).toBe('Around you');
    expect(group('Kitty ears')).toBe('Crowns and ears');
    expect(group('Star cap')).toBe('Hats');
    expect(group('Black velvet bow')).toBe('In the hair');
  });
});
