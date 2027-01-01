import { Endpoint, Entity } from '@data-client/endpoint';

import { isSignedIn } from '@/account/session';
import { loadSaved, save } from '@/storage/device';
import { skinTones } from '@/tryStory/tryHero';

/** The hairstyles a child can wear in a book that stars them, by the names of their drawings. */
export const heroHair = [
  'puffs',
  'curls',
  'short',
  'bob',
  'long',
  'big',
  'braids',
  'none',
] as const;
export type HeroHair = (typeof heroHair)[number];

/** What each hairstyle is called. */
export const hairNames: Readonly<Record<HeroHair, string>> = {
  puffs: 'Puffs',
  curls: 'Short curls',
  short: 'Short straight',
  bob: 'Bob',
  long: 'Long',
  big: 'Big curls',
  braids: 'Braids',
  none: 'No hair',
};

/** The hair colors, in the order of `hairColors`, by the names of their drawings. */
export const heroHairColors = ['black', 'dark', 'light', 'red', 'blonde'] as const;

/** How the child looks in the books that star them. Colors and outfits are places in their lists. */
export class HeroLook extends Entity {
  readonly id = 'hero';
  readonly hair: HeroHair = 'curls';
  readonly hairColor: number = 1;
  readonly skin: number = 2;
  readonly glasses: boolean = false;
  readonly outfit: number = 0;
  /** Kept on this device, which a free account does; without one the look lasts until the page closes. */
  readonly kept: boolean = false;
  /** Picked for the books. Until then a child with a character looks like it: see fromCharacter.ts. */
  readonly picked: boolean = false;

  static override key = 'HeroLook';

  /** Drops saved values this version of the app doesn't know. */
  static override process(input: Partial<HeroLook>): Partial<HeroLook> {
    const place = (value: unknown, most: number) =>
      Number.isInteger(value) && (value as number) >= 0 && (value as number) < most;
    return {
      id: 'hero',
      ...(heroHair.includes(input.hair!) && { hair: input.hair }),
      ...(place(input.hairColor, heroHairColors.length) && { hairColor: input.hairColor }),
      ...(place(input.skin, skinTones.length) && { skin: input.skin }),
      ...(typeof input.glasses === 'boolean' && { glasses: input.glasses }),
      ...(place(input.outfit, 2) && { outfit: input.outfit }),
      kept: input.kept === true,
      picked: input.picked === true,
    };
  }
}

export type HeroLookValues = Pick<HeroLook, 'hair' | 'hairColor' | 'skin' | 'glasses' | 'outfit'>;

const lookName = 'hero-look';

/** The look picked since the page opened, so the next book starts with it. */
let picked: HeroLookValues | undefined;

export const getHeroLook = new Endpoint(
  async () => {
    const saved = loadSaved<HeroLookValues>(lookName);
    const look = picked ?? saved;
    return { id: 'hero', ...look, kept: saved !== undefined, picked: look !== undefined };
  },
  { schema: HeroLook, name: 'getHeroLook' },
);

/** Remembers a look for the next book, and keeps it on the device for a family with an account. */
export const saveHeroLook = new Endpoint(
  async (look: HeroLookValues) => {
    picked = look;
    const kept = await isSignedIn();
    if (kept) save(lookName, look);
    return { id: 'hero', ...look, kept, picked: true };
  },
  { schema: HeroLook, name: 'saveHeroLook', sideEffect: true },
);
