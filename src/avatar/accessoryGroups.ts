import type { Accessory } from './options';

/** The kinds of accessories, in the order the builder and the Lumi shop show them. */
export const accessoryGroups = [
  'In the hair',
  'Hats',
  'Crowns and ears',
  'Over the head',
  'On the face',
  'Earrings',
  'Around the neck',
  'In the hand',
  'Bags',
  'Wings and capes',
  'Around you',
] as const;
export type AccessoryGroup = (typeof accessoryGroups)[number];

/**
 * Which kind an accessory is, from where it is worn. A new one needs nothing more than its
 * place. All of one kind take the same place, so a child wears one of each kind at most.
 */
export function groupOf({ place, sheet, hat, clip, name }: Accessory): AccessoryGroup {
  switch (place) {
    case 'head':
      if (clip || sheet === 'hair' || / bow$/.test(name)) return 'In the hair';
      if (sheet === 'charm') return 'Over the head';
      // Some hats sit on the hair instead of tucking it in.
      return hat || / hat$/.test(name) ? 'Hats' : 'Crowns and ears';
    case 'face':
      return 'On the face';
    case 'ears':
      return 'Earrings';
    case 'neck':
      return 'Around the neck';
    case 'back':
      return 'Wings and capes';
    case 'around':
      return 'Around you';
    case 'bag':
      return sheet === 'hand' ? 'In the hand' : 'Bags';
  }
}
