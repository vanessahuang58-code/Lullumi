import { Endpoint, Entity } from '@data-client/endpoint';

import { loadSaved, save } from '@/storage/device';

import {
  accessories,
  clothColors,
  clothPatterns,
  companions,
  eyeColors,
  freckles,
  hairColors,
  hairStyles,
  heroes,
  kidHair,
  kidInfo,
  kids,
  paintedOn,
  shoePatterns,
  skinTones,
  type Kid,
} from './options';

/** Every pick in the character builder, as an index into its list of options. */
export interface LookValues {
  readonly kid: Kid;
  readonly skin: number;
  readonly eye: number;
  readonly freckles: number;
  readonly hairStyle: number;
  readonly hairColor: number;
  readonly top: number;
  readonly topColor: number;
  readonly bottom: number;
  readonly bottomColor: number;
  readonly shoes: number;
  readonly shoeColor: number;
  /**
   * Worn accessories, at most one in each place, never one the kid's painting
   * already wears (`AvatarLook.process` and `switchKid` keep it so).
   */
  readonly accessories: readonly number[];
  readonly companion: number;
}

/** How a kid looks before anything is picked: their painting as it is. */
export function startingLook(kid: Kid, companion = 0): LookValues {
  const { layers } = heroes[kid];
  return {
    kid,
    skin: layers.skin.default,
    eye: layers.eye.default,
    freckles: kidInfo(kid).freckles,
    hairStyle: kidHair[kid],
    hairColor: layers.hair.default,
    top: 0,
    topColor: 0,
    bottom: 0,
    bottomColor: 0,
    shoes: 0,
    shoeColor: 0,
    accessories: [],
    companion,
  };
}

const girlStart = startingLook('girl');

/** The child's character: saved on the device, shown in the builder and, later, in stories. */
export class AvatarLook extends Entity implements LookValues {
  readonly id = 'avatar';
  readonly kid: Kid = girlStart.kid;
  readonly skin: number = girlStart.skin;
  readonly eye: number = girlStart.eye;
  readonly freckles: number = girlStart.freckles;
  readonly hairStyle: number = girlStart.hairStyle;
  readonly hairColor: number = girlStart.hairColor;
  readonly top: number = 0;
  readonly topColor: number = 0;
  readonly bottom: number = 0;
  readonly bottomColor: number = 0;
  readonly shoes: number = 0;
  readonly shoeColor: number = 0;
  readonly accessories: readonly number[] = [];
  readonly companion: number = 0;
  /** Whether the child has built a character yet; before that the picks are only defaults. */
  readonly saved: boolean = false;

  static override key = 'AvatarLook';

  /** Keeps saved picks that still name an option; anything else starts as the kid's painting. */
  static override process(input: Partial<AvatarLook>): Partial<AvatarLook> {
    const kid = kids.some((k) => k.id === input.kid) ? input.kid! : 'girl';
    const start = startingLook(kid);
    const pick = (value: unknown, count: number, fallback: number) =>
      Number.isInteger(value) && (value as number) >= 0 && (value as number) < count
        ? (value as number)
        : fallback;
    const worn = Array.isArray(input.accessories)
      ? input.accessories.filter((a) => pick(a, accessories.length, -1) >= 0)
      : [];
    return {
      id: 'avatar',
      kid,
      skin: pick(input.skin, skinTones.length, start.skin),
      eye: pick(input.eye, eyeColors.length, start.eye),
      freckles: pick(input.freckles, freckles.length, start.freckles),
      hairStyle: pick(input.hairStyle, hairStyles.length, start.hairStyle),
      hairColor: pick(input.hairColor, hairColors.length, start.hairColor),
      top: pick(input.top, clothPatterns.length, 0),
      topColor: pick(input.topColor, clothColors.length, 0),
      bottom: pick(input.bottom, clothPatterns.length, 0),
      bottomColor: pick(input.bottomColor, clothColors.length, 0),
      shoes: pick(input.shoes, shoePatterns.length, 0),
      shoeColor: pick(input.shoeColor, clothColors.length, 0),
      accessories: wearOnePerPlace(wearable(kid, worn)),
      companion: pick(input.companion, companions.length, 0),
      saved: input.saved === true,
    };
  }
}

/** Leaves out an accessory the kid's painting already wears. */
function wearable(kid: Kid, worn: readonly number[]): number[] {
  return worn.filter((a) => accessories[a]?.name !== paintedOn[kid]);
}

/** The accessories offered to a kid, by index in `accessories`. */
export function offeredAccessories(kid: Kid): number[] {
  return wearable(
    kid,
    accessories.map((_, i) => i),
  );
}

/** Swaps in another kid, keeping every pick that still fits them. */
export function switchKid(look: LookValues, kid: Kid): LookValues {
  return {
    ...look,
    kid,
    hairStyle: kidHair[kid],
    accessories: wearable(kid, look.accessories),
  };
}

/** Keeps the last accessory picked in each place. */
export function wearOnePerPlace(worn: readonly number[]): number[] {
  const byPlace = new Map<string, number>();
  for (const a of worn) byPlace.set(accessories[a]!.place, a);
  return [...byPlace.values()];
}

/** Puts an accessory on, swapping out the one in its place, or takes it off if worn. */
export function toggleAccessory(worn: readonly number[], a: number): number[] {
  if (worn.includes(a)) return worn.filter((w) => w !== a);
  return wearOnePerPlace([...worn, a]);
}

/** Each single pick's choices by name: what the device saves, so new or moved options keep a look. */
const choiceNames: Readonly<
  Record<Exclude<keyof LookValues, 'kid' | 'accessories'>, readonly string[]>
> = {
  skin: skinTones.map(([name]) => name),
  eye: eyeColors.map(([name]) => name),
  freckles,
  hairStyle: hairStyles.map((h) => h.name),
  hairColor: hairColors.map(([name]) => name),
  top: clothPatterns,
  topColor: clothColors.map(([name]) => name),
  bottom: clothPatterns,
  bottomColor: clothColors.map(([name]) => name),
  shoes: shoePatterns,
  shoeColor: clothColors.map(([name]) => name),
  companion: companions.map((c) => c.name),
};
const accessoryNames: readonly string[] = accessories.map((a) => a.name);
const choiceKeys = Object.keys(choiceNames) as (keyof typeof choiceNames)[];

/** A look as the device keeps it: the kid, and every pick by its option's name. */
type SavedLook = { readonly kid?: unknown; readonly accessories?: unknown } & {
  readonly [key in keyof typeof choiceNames]?: unknown;
};

/** The look to save on the device. */
export function lookToSaved(look: LookValues): SavedLook {
  const saved: Record<string, unknown> = { kid: look.kid };
  for (const key of choiceKeys) saved[key] = choiceNames[key][look[key]];
  saved.accessories = look.accessories.map((a) => accessoryNames[a]);
  return saved;
}

/** Reads a saved look back; a name no longer offered is left out, so it starts as the painting. */
export function lookFromSaved(saved: SavedLook | null | undefined): Partial<LookValues> {
  if (typeof saved !== 'object' || saved === null) return {};
  const look: Record<string, unknown> = {};
  if (typeof saved.kid === 'string') look.kid = saved.kid;
  for (const key of choiceKeys) {
    const value = saved[key];
    const i = typeof value === 'string' ? choiceNames[key].indexOf(value) : -1;
    if (i >= 0) look[key] = i;
  }
  if (Array.isArray(saved.accessories))
    look.accessories = saved.accessories
      .map((name: unknown) => (typeof name === 'string' ? accessoryNames.indexOf(name) : -1))
      .filter((i) => i >= 0);
  return look as Partial<LookValues>;
}

const lookName = 'avatar';

export const getAvatarLook = new Endpoint(
  async () => {
    const saved = loadSaved<SavedLook>(lookName);
    return { id: 'avatar', ...lookFromSaved(saved), saved: saved !== undefined };
  },
  { schema: AvatarLook, name: 'getAvatarLook' },
);

export const saveAvatarLook = new Endpoint(
  async (look: LookValues) => {
    save(lookName, lookToSaved(look));
    return { id: 'avatar', ...look, saved: true };
  },
  { schema: AvatarLook, name: 'saveAvatarLook', sideEffect: true },
);
