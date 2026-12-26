/** A number from 0 (inclusive) to 1 (exclusive), like `Math.random`; tests pass their own. */
export type Random = () => number;

/** A new list with the same items in a random order. */
export function shuffle<T>(items: readonly T[], random: Random = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}
