/** A small seeded random number maker (mulberry32): the same seed gives the same story. */
export interface Random {
  /** A number from 0 up to (not including) 1. */
  next(): number;
  /** One item, picked evenly. */
  pick<T>(items: readonly T[]): T;
  /** True about `chance` of the time (0 to 1). */
  chance(chance: number): boolean;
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
  return {
    next,
    pick: (items) => {
      if (items.length === 0) throw new Error('Nothing to pick from');
      return items[Math.floor(next() * items.length)]!;
    },
    chance: (chance) => next() < chance,
  };
}

/** A seed that differs each time. */
export const newSeed = (): number => Math.floor(Math.random() * 2 ** 32);

/** A number for some words, the same every time (FNV-1a). */
export function numberFrom(text: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193);
  }
  return hash >>> 0;
}
