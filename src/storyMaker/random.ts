/** A small seeded random number maker (mulberry32): the same seed gives the same story. */
export interface Random {
  /** A number from 0 up to (not including) 1. */
  next(): number;
  /** A whole number from 0 up to (not including) `count`. */
  below(count: number): number;
  /** One item, picked evenly. */
  pick<T>(items: readonly T[]): T;
  /** True about `chance` of the time (0 to 1). */
  chance(chance: number): boolean;
  /** The items in a random order. */
  shuffle<T>(items: readonly T[]): T[];
}

export function seededRandom(seed: number): Random {
  let state = seed >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const below = (count: number) => Math.floor(next() * count);
  return {
    next,
    below,
    pick: (items) => {
      if (items.length === 0) throw new Error('Nothing to pick from');
      return items[below(items.length)]!;
    },
    chance: (chance) => next() < chance,
    shuffle: (items) => {
      const out = [...items];
      for (let i = out.length - 1; i > 0; i--) {
        const j = below(i + 1);
        [out[i], out[j]] = [out[j]!, out[i]!];
      }
      return out;
    },
  };
}
