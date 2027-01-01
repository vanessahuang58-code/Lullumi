import { Endpoint, Entity } from '@data-client/endpoint';

import { currentPlan, type Plan } from '@/account/plan';
import { loadSaved, save } from '@/storage/device';

/** A toy as drawn: only this is kept, never the photo it came from. */
export interface ToyValues {
  /** What the child calls it, or empty. */
  readonly name: string;
  /** The drawn toy as a data address. */
  readonly picture: string;
  readonly width: number;
  readonly height: number;
  /** Where a hand holds it, as parts of its width and height. */
  readonly hold: readonly [number, number];
}

/** How many of their own toys a child can have. */
export const toysAllowed: Readonly<Record<Plan, number>> = { free: 1, paid: 4 };

/**
 * The child's favorite toys; their character carries one at a time. They stay
 * on this device and show only on the child's own character: a toy is often
 * somebody else's famous character, so it is never printed, sold or shown to
 * others.
 */
export class ToyBox extends Entity {
  readonly id = 'toys';
  readonly toys: readonly ToyValues[] = [];
  /** Which of them the character carries when it carries a toy. */
  readonly held: number = 0;

  static override key = 'ToyBox';
}

const savedAs = 'favorite-toys';

const load = () => {
  const saved = loadSaved<Partial<ToyBox>>(savedAs);
  const toys = Array.isArray(saved?.toys) ? saved.toys.filter(isToy) : [];
  const held = Number.isInteger(saved?.held) && toys[saved!.held!] ? saved!.held! : 0;
  return { id: 'toys', toys, held };
};
const keep = (toys: readonly ToyValues[], held: number) => {
  save(savedAs, { toys, held });
  return { id: 'toys', toys, held };
};

export const getToyBox = new Endpoint(async () => load(), { schema: ToyBox, name: 'getToyBox' });

/** Adds a toy and hands it to the character. In a full box, it takes the place of the one carried. */
export const addToy = new Endpoint(
  async (toy: ToyValues) => {
    const { toys, held } = load();
    return isFull(toys)
      ? keep(
          toys.map((old, i) => (i === held ? toy : old)),
          held,
        )
      : keep([...toys, toy], toys.length);
  },
  { schema: ToyBox, name: 'addToy', sideEffect: true },
);

export const holdToy = new Endpoint(async (index: number) => keep(load().toys, index), {
  schema: ToyBox,
  name: 'holdToy',
  sideEffect: true,
});

/** Takes the carried toy away for good. */
export const removeToy = new Endpoint(
  async () => {
    const { toys, held } = load();
    return keep(
      toys.filter((_, i) => i !== held),
      0,
    );
  },
  { schema: ToyBox, name: 'removeToy', sideEffect: true },
);

export const isFull = (toys: readonly ToyValues[]) => toys.length >= toysAllowed[currentPlan()];

/** What to call a toy, also when the child gave it no name. */
export const nameOf = (toy: ToyValues) => toy.name || 'My favorite toy';

function isToy(saved: ToyValues): boolean {
  return (
    typeof saved?.name === 'string' &&
    typeof saved.picture === 'string' &&
    saved.picture.startsWith('data:image/') &&
    saved.width > 0 &&
    saved.height > 0 &&
    Array.isArray(saved.hold) &&
    saved.hold.length === 2 &&
    saved.hold.every(Number.isFinite)
  );
}
