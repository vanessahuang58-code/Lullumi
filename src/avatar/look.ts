import { Endpoint, Entity } from '@data-client/endpoint';

import { loadSaved, save } from '@/storage/device';

import {
  accessories,
  accessoriesFor,
  bottomWith,
  clothColors,
  clothPatterns,
  companions,
  eyeColors,
  faceShapes,
  freckles,
  freeHairColors,
  freeOutfits,
  freeShoes,
  hairColors,
  heights,
  kidLayers,
  kids,
  looseBottoms,
  markingsFor,
  petEyeColors,
  petFurColors,
  petSexes,
  thingsFor,
  shoePatterns,
  shoesWith,
  skinTones,
  smiles,
  type Kid,
  type Place,
} from './options';

/** Every pick in the character builder, as an index into its list of options. */
export interface LookValues {
  readonly kid: Kid;
  readonly skin: number;
  readonly eye: number;
  readonly freckles: number;
  readonly smile: number;
  readonly faceShape: number;
  readonly height: number;
  /** An index into the kid's own hairstyles, `kidLayers[kid].hair`. */
  readonly hairStyle: number;
  readonly hairColor: number;
  /** An index into the kid's own outfits, `kidLayers[kid].outfits`. */
  readonly outfit: number;
  /** The bottom worn with a top, an index into `kidLayers[kid].bottoms`. A set brings its own. */
  readonly pants: number;
  /** Patterns and colours; colour 0 is the one the outfit was painted in. */
  readonly top: number;
  readonly topColor: number;
  readonly bottom: number;
  readonly bottomColor: number;
  /** An index into the kid's own shoes, `kidLayers[kid].shoeStyles`. */
  readonly shoeStyle: number;
  readonly shoes: number;
  readonly shoeColor: number;
  /** Worn accessories, at most one in each place (`AvatarLook.process` keeps it so). */
  readonly accessories: readonly number[];
  readonly companion: number;
  /** The companion's dress-up: girl (0) or boy (1), fur, markings, eyes and worn things. */
  readonly petSex: number;
  readonly petFur: number;
  /** An index into `markingsFor(companion)`: each friend has its own. */
  readonly petMarkings: number;
  readonly petEye: number;
  readonly petHead: number;
  readonly petBody: number;
}

/** The companion as it is in the books: their own girl or boy, nothing changed. */
function friendStart(companion: number) {
  return {
    companion,
    petSex: companions[companion]?.girl === false ? 1 : 0,
    petFur: 0,
    petMarkings: 0,
    petEye: 0,
    petHead: 0,
    petBody: 0,
  };
}

/**
 * Swaps in another companion: girl or boy and markings start as that friend's
 * own, while fur, eyes and any worn thing the new friend also has carry over.
 */
export function switchCompanion(look: LookValues, companion: number): LookValues {
  const start = friendStart(companion);
  const carry = (kind: 'head' | 'body', worn: number) =>
    Math.max(0, thingsFor(companion, kind).indexOf(thingsFor(look.companion, kind)[worn] ?? ''));
  return {
    ...look,
    companion,
    petSex: start.petSex,
    petMarkings: 0,
    petHead: carry('head', look.petHead),
    petBody: carry('body', look.petBody),
  };
}

/** How each kid is painted, before anything is picked. */
const painted: Readonly<
  Record<Kid, Pick<LookValues, 'skin' | 'eye' | 'freckles' | 'hairColor' | 'accessories'>>
> = {
  girl: {
    skin: 5,
    eye: 0,
    freckles: 2,
    hairColor: 2,
    accessories: [accessories.findIndex((a) => a.name === 'Star clip')],
  },
  boy: { skin: 4, eye: 1, freckles: 0, hairColor: 1, accessories: [] },
};

/** How a kid looks before anything is picked. */
export function startingLook(kid: Kid, companion = 0): LookValues {
  return {
    kid,
    ...painted[kid],
    smile: 0,
    faceShape: 0,
    height: 1,
    hairStyle: 0,
    outfit: 0,
    pants: bottomWith(kid, 0),
    top: 0,
    topColor: 0,
    bottom: 0,
    bottomColor: 0,
    shoeStyle: shoesWith(kid, 0),
    shoes: 0,
    shoeColor: 0,
    ...friendStart(companion),
  };
}

/** The loose bottom that goes with an outfit; a set leaves the first top's, for when it comes off. */
function matchFor(kid: Kid, outfit: number): number {
  const own = bottomWith(kid, outfit);
  return looseBottoms(kid).includes(own) ? own : bottomWith(kid, 0);
}

/**
 * Puts on another top or set, with the shoes that go with it. A top brings its
 * matching bottom and colours too, unless the child picked another bottom
 * before: then theirs stays.
 */
export function wearOutfit(look: LookValues, outfit: number): LookValues {
  const { outfits } = kidLayers[look.kid];
  const matched = outfits[look.outfit]?.set || look.pants === matchFor(look.kid, look.outfit);
  return {
    ...look,
    outfit,
    pants: matched ? matchFor(look.kid, outfit) : look.pants,
    shoeStyle:
      look.shoeStyle === shoesWith(look.kid, look.outfit)
        ? shoesWith(look.kid, outfit)
        : look.shoeStyle,
  };
}

const girlStart = startingLook('girl');

/** The child's character: saved on the device, shown in the builder and, later, in stories. */
export class AvatarLook extends Entity implements LookValues {
  readonly id = 'avatar';
  /** Whether the child has made a character yet; until then this is the painted girl. */
  readonly made: boolean = false;
  readonly kid: Kid = girlStart.kid;
  readonly skin: number = girlStart.skin;
  readonly eye: number = girlStart.eye;
  readonly freckles: number = girlStart.freckles;
  readonly smile: number = girlStart.smile;
  readonly faceShape: number = girlStart.faceShape;
  readonly height: number = girlStart.height;
  readonly hairStyle: number = girlStart.hairStyle;
  readonly hairColor: number = girlStart.hairColor;
  readonly outfit: number = 0;
  readonly pants: number = girlStart.pants;
  readonly top: number = 0;
  readonly topColor: number = 0;
  readonly bottom: number = 0;
  readonly bottomColor: number = 0;
  readonly shoeStyle: number = girlStart.shoeStyle;
  readonly shoes: number = 0;
  readonly shoeColor: number = 0;
  readonly accessories: readonly number[] = [];
  readonly companion: number = 0;
  readonly petSex: number = girlStart.petSex;
  readonly petFur: number = 0;
  readonly petMarkings: number = 0;
  readonly petEye: number = 0;
  readonly petHead: number = 0;
  readonly petBody: number = 0;

  static override key = 'AvatarLook';

  /** Keeps saved picks that still name an option; anything else starts as the kid's painting. */
  static override process(input: Partial<AvatarLook>): Partial<AvatarLook> {
    const kid = input.kid && kids.includes(input.kid) ? input.kid : 'girl';
    const start = startingLook(kid);
    const pick = (value: unknown, count: number, fallback: number) =>
      Number.isInteger(value) && (value as number) >= 0 && (value as number) < count
        ? (value as number)
        : fallback;
    const worn = Array.isArray(input.accessories)
      ? input.accessories.filter((a) => accessoriesFor(kid).includes(a))
      : start.accessories;
    const outfit = pick(input.outfit, kidLayers[kid].outfits.length, 0);
    const companion = pick(input.companion, companions.length, 0);
    return {
      id: 'avatar',
      made: input.made === true,
      kid,
      skin: pick(input.skin, skinTones.length, start.skin),
      eye: pick(input.eye, eyeColors.length, start.eye),
      freckles: pick(input.freckles, freckles.length, start.freckles),
      smile: pick(input.smile, smiles.length, start.smile),
      faceShape: pick(input.faceShape, faceShapes.length, start.faceShape),
      height: pick(input.height, heights.length, start.height),
      hairStyle: pick(input.hairStyle, kidLayers[kid].hair.length, 0),
      hairColor: pick(input.hairColor, hairColors.length, start.hairColor),
      outfit,
      pants: looseBottoms(kid).includes(input.pants!) ? input.pants! : matchFor(kid, outfit),
      top: pick(input.top, clothPatterns.length, 0),
      topColor: pick(input.topColor, clothColors.length, 0),
      bottom: pick(input.bottom, clothPatterns.length, 0),
      bottomColor: pick(input.bottomColor, clothColors.length, 0),
      shoeStyle: pick(input.shoeStyle, kidLayers[kid].shoeStyles.length, shoesWith(kid, outfit)),
      shoes: pick(input.shoes, shoePatterns.length, 0),
      shoeColor: pick(input.shoeColor, clothColors.length, 0),
      accessories: wearOnePerPlace(worn),
      companion,
      petSex: pick(input.petSex, petSexes.length, friendStart(companion).petSex),
      petFur: pick(input.petFur, petFurColors.length, 0),
      petMarkings: pick(input.petMarkings, markingsFor(companion).length, 0),
      petEye: pick(input.petEye, petEyeColors.length, 0),
      petHead: pick(input.petHead, thingsFor(companion, 'head').length, 0),
      petBody: pick(input.petBody, thingsFor(companion, 'body').length, 0),
    };
  }
}

/** The friend part of a look: who it is and its dress-up. */
export function friendOf(look: LookValues) {
  const { companion, petSex, petFur, petMarkings, petEye, petHead, petBody } = look;
  return { companion, petSex, petFur, petMarkings, petEye, petHead, petBody };
}

/**
 * The look another kid starts with: their own hair and clothes, with the skin
 * tone, smile, height and friend already picked.
 */
export function startAs(kid: Kid, look: LookValues): LookValues {
  return {
    ...startingLook(kid),
    ...friendOf(look),
    skin: look.skin,
    smile: look.smile,
    height: look.height,
  };
}

/** A surprise for one page of the builder: new hair and eyes, or a new outfit. Skin and accessories stay. */
export function surprise(
  look: LookValues,
  page: 'features' | 'outfit',
  random: () => number = Math.random,
): LookValues {
  const any = (count: number) => Math.floor(random() * count);
  /** Another choice than the one picked now. */
  const other = (count: number, now: number) => (now + 1 + any(count - 1)) % count;
  const { hair } = kidLayers[look.kid];
  if (page === 'features')
    return {
      ...look,
      hairStyle: other(hair.length, look.hairStyle),
      hairColor: other(freeHairColors, look.hairColor),
      eye: other(eyeColors.length, look.eye),
    };
  // Mostly plain cloth, so a pattern is a treat.
  const pattern = (count: number) => (random() < 0.35 ? any(count) : 0);
  const free = freeOutfits(look.kid);
  const outfit = free[other(free.length, free.indexOf(look.outfit))]!;
  const loose = looseBottoms(look.kid);
  const shoes = freeShoes(look.kid);
  return {
    ...look,
    outfit,
    pants: random() < 0.6 ? matchFor(look.kid, outfit) : loose[any(loose.length)]!,
    shoeStyle: shoes[any(shoes.length)]!,
    topColor: any(clothColors.length),
    top: pattern(clothPatterns.length),
    bottomColor: any(clothColors.length),
    bottom: pattern(clothPatterns.length),
    shoeColor: any(clothColors.length),
    shoes: pattern(shoePatterns.length),
  };
}

/** The look with bare legs, so no hem hides the tops of boots. */
export function bareLegged(look: LookValues): LookValues {
  const { outfits, bottoms } = kidLayers[look.kid];
  const outfit = outfits.findIndex((o) => bottoms.some((b) => b.bare && b.name === o.bottom));
  return { ...look, outfit, pants: bottoms.findIndex((b) => b.name === outfits[outfit]?.bottom) };
}

/** Every place an accessory takes. */
const placesOf = (a: number): readonly Place[] => {
  const { place, onBack } = accessories[a]!;
  return onBack ? [place, 'back'] : [place];
};

/** Keeps the last accessory picked in each place. */
export function wearOnePerPlace(worn: readonly number[]): number[] {
  return worn.reduce<number[]>(
    (kept, a) => [
      ...kept.filter((k) => !placesOf(k).some((place) => placesOf(a).includes(place))),
      a,
    ],
    [],
  );
}

/** Puts an accessory on, swapping out the one in its place, or takes it off if worn. */
export function toggleAccessory(worn: readonly number[], a: number): number[] {
  if (worn.includes(a)) return worn.filter((w) => w !== a);
  return wearOnePerPlace([...worn, a]);
}

/** Each single pick's choices by name: what the device saves, so new or moved options keep a look. */
const choiceNames: Readonly<
  Record<
    Exclude<
      keyof LookValues,
      | 'kid'
      | 'hairStyle'
      | 'outfit'
      | 'pants'
      | 'shoeStyle'
      | 'accessories'
      | 'petMarkings'
      | 'petHead'
      | 'petBody'
    >,
    readonly string[]
  >
> = {
  skin: skinTones.map(([name]) => name),
  eye: eyeColors.map(([name]) => name),
  freckles,
  smile: smiles,
  faceShape: faceShapes,
  height: heights.map(([name]) => name),
  hairColor: hairColors.map(([name]) => name),
  top: clothPatterns,
  topColor: clothColors.map(([name]) => name),
  bottom: clothPatterns,
  bottomColor: clothColors.map(([name]) => name),
  shoes: shoePatterns,
  shoeColor: clothColors.map(([name]) => name),
  companion: companions.map((c) => c.name),
  petSex: petSexes,
  petFur: petFurColors.map(([name]) => name),
  petEye: petEyeColors.map(([name]) => name),
};
const accessoryNames: readonly string[] = accessories.map((a) => a.name);
const choiceKeys = Object.keys(choiceNames) as (keyof typeof choiceNames)[];

/** A look as the device keeps it: the kid, and every pick by its option's name. */
type SavedLook = {
  readonly kid?: unknown;
  readonly hairStyle?: unknown;
  readonly outfit?: unknown;
  readonly pants?: unknown;
  readonly shoeStyle?: unknown;
  readonly accessories?: unknown;
  readonly petMarkings?: unknown;
  readonly petHead?: unknown;
  readonly petBody?: unknown;
} & {
  readonly [key in keyof typeof choiceNames]?: unknown;
};

/** The look to save on the device. */
export function lookToSaved(look: LookValues): SavedLook {
  const saved: Record<string, unknown> = { kid: look.kid };
  for (const key of choiceKeys) saved[key] = choiceNames[key][look[key]];
  saved.hairStyle = kidLayers[look.kid].hair[look.hairStyle];
  saved.outfit = kidLayers[look.kid].outfits[look.outfit]?.name;
  saved.pants = kidLayers[look.kid].bottoms[look.pants]?.name;
  saved.shoeStyle = kidLayers[look.kid].shoeStyles[look.shoeStyle]?.name;
  saved.accessories = look.accessories.map((a) => accessoryNames[a]);
  saved.petMarkings = markingsFor(look.companion)[look.petMarkings];
  saved.petHead = thingsFor(look.companion, 'head')[look.petHead];
  saved.petBody = thingsFor(look.companion, 'body')[look.petBody];
  return saved;
}

/** Hairstyles no longer offered, and the closest one each kid has now. */
const oldHair: Readonly<Record<Kid, Readonly<Record<string, string>>>> = {
  girl: {
    Curly: 'Spiral curls',
    'Low buns': 'Space buns',
    'Wavy bob': 'Short bob',
    'Bun and curls': 'Low bun',
    'Top bun': 'High ponytail',
    'Half up': 'Half-up ponytail',
    'Bob and bun': 'Short bob',
    'Tucked back': 'Low ponytail',
    'Long pigtails': 'Curly pigtails',
    'Long with bangs': 'Long waves',
  },
  boy: {
    Shaggy: 'Messy',
    Wavy: 'Fluffy curtains',
    'Little ponytail': 'Low ponytail',
    'Middle part': 'Fluffy curtains',
    'Soft fringe': 'Bowl cut',
    'Top knot': 'Low ponytail',
    'Loose waves': 'Fluffy curtains',
    'Wolf cut': 'Fluffy curtains',
    'Curtain hair': 'Fluffy curtains',
    'Swept back': 'Slick back',
    'Faux hawk': 'Spiky top',
    'Locs ponytail': 'Dread ponytail',
  },
};

/** Outfits from before tops and bottoms came apart (12-26), and the closest one now. */
const oldOutfits: Readonly<Record<Kid, Readonly<Record<string, string>>>> = {
  girl: {
    'Cozy knit and jeans': 'Cable knit sweater',
    'Moon hoodie and jeans': 'Moon hoodie',
    'Yoga set': 'Soft long sleeve',
    'Wrap yoga set': 'Soft long sleeve',
    'Tee and denim skirt': 'Star tee',
    'Pom-pom knit set': 'Chunky cardigan',
    'Star jacket': 'Bomber jacket',
    'Layered tee': 'Star tee',
    'Star sweater and jeans': 'Star sweater',
    'Hoodie and joggers': 'Zip hoodie',
    'Blouse and wide pants': 'Flutter top',
    'Jacket and cargo pants': 'Denim jacket',
  },
  boy: {
    'Star hoodie': 'Zip hoodie',
    'Gym set': 'Sporty tee',
    'Fluffy denim jacket': 'Fleece denim jacket',
    'Plaid suit': 'Suit jacket',
    'Grid shirt and jeans': 'Flannel shirt',
    'Karate gi': 'Karate uniform',
    'Patch jacket': 'Varsity jacket',
    'Pocket hoodie': 'Zip hoodie',
    'Open jacket': 'Varsity jacket',
    'Star sweater': 'Star sweatshirt',
    'Button jacket': 'Suit jacket',
  },
};
/** Bottoms no longer offered, and the closest one now. */
const oldBottoms: Readonly<Record<Kid, Readonly<Record<string, string>>>> = {
  girl: {},
  boy: { 'Skinny jeans': 'Straight jeans' },
};
const oldShoes: Readonly<Record<Kid, Readonly<Record<string, string>>>> = {
  girl: {
    Classic: 'Star sneakers',
    Trainers: 'Chunky sneakers',
    'Black strap shoes': 'Bow flats',
    'Cream strap shoes': 'Bow flats',
    'Bow boots': 'Fluffy boots',
  },
  boy: {
    Classic: 'White sneakers',
    Trainers: 'Running shoes',
    'Dress shoes': 'Loafers',
    'Fluffy boots': 'Adventure boots',
    'Space boots': 'Adventure boots',
  },
};

/** What accessories saved under another name are now called. */
const oldAccessories: Readonly<Record<string, string>> = { 'Pink flowers': 'Hibiscus' };
/** Eye colours no longer offered, and the nearest one that is. */
const oldEyes: Readonly<Record<string, string>> = { Emerald: 'Dark green' };
/** Face shapes no longer offered, and the one that takes their place. */
const oldFaces: Readonly<Record<string, string>> = {
  'Wide cheeks': 'Round cheeks',
  Angular: 'Slim',
};
/** Cloth patterns no longer offered, and the nearest one that is. */
const oldPatterns: Readonly<Record<string, string>> = {
  Pinstripes: 'Stripes',
  Zigzag: 'Stripes',
  'Big dots': 'Polka dots',
  Gingham: 'Plaid',
  Clouds: 'Moons',
};

const renamedChoices: Partial<
  Record<(typeof choiceKeys)[number], Readonly<Record<string, string>>>
> = { top: oldPatterns, bottom: oldPatterns, eye: oldEyes, faceShape: oldFaces };

/**
 * Brings a look saved before outfits (it has none) up to date. The girl's star
 * clip was part of her painting, so it wasn't saved; nor was the star cap of
 * the second boy, who is now the boy in that cap and patched jacket.
 */
function fromOldLook(saved: SavedLook): SavedLook {
  if (saved.outfit !== undefined || typeof saved.kid !== 'string') return saved;
  const worn = Array.isArray(saved.accessories) ? saved.accessories : [];
  if (saved.kid === 'boy2')
    return {
      ...saved,
      kid: 'boy',
      outfit: 'Patch jacket',
      accessories: [...worn, 'Star cap'],
    };
  return {
    ...saved,
    // First, so a clip picked since then takes its place.
    accessories: saved.kid === 'girl' ? ['Star clip', ...worn] : worn,
  };
}

/** Reads a saved look back; a name no longer offered is left out, so it starts as the painting. */
export function lookFromSaved(stored: SavedLook | null | undefined): Partial<LookValues> {
  if (typeof stored !== 'object' || stored === null) return {};
  const saved = fromOldLook(stored);
  const look: Record<string, unknown> = {};
  if (typeof saved.kid === 'string') look.kid = saved.kid;
  for (const key of choiceKeys) {
    const name = saved[key];
    const renamed = renamedChoices[key] ?? {};
    const i = typeof name === 'string' ? choiceNames[key].indexOf(renamed[name] ?? name) : -1;
    if (i >= 0) look[key] = i;
  }
  if (Array.isArray(saved.accessories))
    look.accessories = saved.accessories
      .map((name: unknown) =>
        typeof name === 'string' ? accessoryNames.indexOf(oldAccessories[name] ?? name) : -1,
      )
      .filter((i) => i >= 0);
  // Hair and outfits are named among the saved kid's own, markings and worn things among the friend's.
  const own = (
    key: keyof LookValues & keyof SavedLook,
    names: readonly string[],
    renamed: Readonly<Record<string, string>> = {},
  ) => {
    const value = saved[key];
    const i = typeof value === 'string' ? names.indexOf(renamed[value] ?? value) : -1;
    if (i >= 0) look[key] = i;
  };
  const kid = kids.find((k) => k === saved.kid);
  if (kid) {
    own('hairStyle', kidLayers[kid].hair, oldHair[kid]);
    own(
      'outfit',
      kidLayers[kid].outfits.map((o) => o.name),
      oldOutfits[kid],
    );
    own(
      'pants',
      kidLayers[kid].bottoms.map((b) => b.name),
      oldBottoms[kid],
    );
    own(
      'shoeStyle',
      kidLayers[kid].shoeStyles.map((s) => s.name),
      oldShoes[kid],
    );
  }
  if (typeof look.companion === 'number') {
    own('petMarkings', markingsFor(look.companion));
    own('petHead', thingsFor(look.companion, 'head'));
    own('petBody', thingsFor(look.companion, 'body'));
  }
  return look as Partial<LookValues>;
}

const lookName = 'avatar';

export const getAvatarLook = new Endpoint(
  async () => {
    const saved = loadSaved<SavedLook>(lookName);
    return { id: 'avatar', made: saved !== undefined, ...lookFromSaved(saved) };
  },
  { schema: AvatarLook, name: 'getAvatarLook' },
);

export const saveAvatarLook = new Endpoint(
  async (look: LookValues) => {
    save(lookName, lookToSaved(look));
    return { id: 'avatar', made: true, ...look };
  },
  { schema: AvatarLook, name: 'saveAvatarLook', sideEffect: true },
);
