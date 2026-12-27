/**
 * How alike two names sound, from their speech sounds, so the storyteller's
 * recording of a name can be found from the way a grown-up says it. Sounds are
 * written as ARPAbet without stress: Mia is M IY AH.
 */

/** Where each vowel is made in the mouth: from high to low, and from front to back. */
const vowels: Readonly<Record<string, readonly [low: number, back: number]>> = {
  IY: [0, 0],
  IH: [1, 0.5],
  EY: [1.5, 0.3],
  EH: [2, 0.5],
  AE: [3, 0.5],
  AA: [3, 2],
  AO: [2.4, 2.6],
  AH: [2, 1.5],
  UH: [1, 2.2],
  UW: [0, 2.6],
  OW: [1.5, 2.6],
  ER: [1.7, 1.6],
  AY: [2.6, 1],
  AW: [2.8, 1.8],
  OY: [2, 2],
};

/** Consonants made in nearly the same way. */
const closeConsonants = [
  'P B',
  'T D DH TH',
  'K G',
  'F V TH DH',
  'S Z',
  'SH ZH CH JH',
  'M N NG',
  'L R W Y',
].map((group) => group.split(' '));
const hissing = 'S Z SH ZH CH JH TH F'.split(' ');

/** A consonant and a vowel that are nearly one sound. */
const halfVowels = ['R ER', 'Y IY', 'W UW'];

/** What swapping one sound for another costs: 0 for the same, about 1 for unlike ones. */
function swap(a: string, b: string): number {
  if (a === b) return 0;
  const [va, vb] = [vowels[a], vowels[b]];
  if (va && vb) return Math.min(1, 0.15 + 0.28 * Math.hypot(va[0] - vb[0], va[1] - vb[1]));
  if (va || vb)
    return halfVowels.some((pair) => pair === `${a} ${b}` || pair === `${b} ${a}`) ? 0.35 : 1.3;
  if (closeConsonants.some((group) => group.includes(a) && group.includes(b))) return 0.35;
  return hissing.includes(a) && hissing.includes(b) ? 0.7 : 1;
}

/** Sounds that are easily missed, or heard where there are none. */
const faint = ['AH', 'HH', 'T', 'D', 'R', 'Y'];
const skip = (sound: string) => (faint.includes(sound) ? 0.5 : 0.8);

/** How far apart two names sound: 0 for the same, more for less alike. */
export function soundDistance(a: readonly string[], b: readonly string[]): number {
  let row = [0];
  for (const sound of b) row.push(row.at(-1)! + skip(sound));
  for (const x of a) {
    const next = [row[0]! + skip(x)];
    b.forEach((y, j) => {
      next.push(Math.min(row[j]! + swap(x, y), row[j + 1]! + skip(x), next[j]! + skip(y)));
    });
    row = next;
  }
  return row.at(-1)! / Math.sqrt(Math.max(a.length, b.length, 1));
}

/** How far apart two names are spelled, from 0 for the same to 1. */
function spellingDistance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1];
      next.push(Math.min(row[j - 1]! + (same ? 0 : 1), row[j]! + 1, next[j - 1]! + 1));
    }
    row = next;
  }
  return row.at(-1)! / Math.max(a.length, b.length, 1);
}

/** How much a name's spelling counts beside the way it was said. */
const spellingWeight = 0.45;

/**
 * The recorded names that best fit what was heard, best first, one for each
 * way of saying it. `typed` is how the family spells the name, which settles
 * it between names that sound nearly alike. Both spellings are plain letters.
 */
export function closestNames(
  heard: readonly string[],
  typed: string,
  recorded: Readonly<Record<string, string>>,
  count: number,
): string[] {
  const found = Object.entries(recorded)
    .map(([name, sounds]) => ({
      name,
      sounds,
      far: soundDistance(heard, sounds.split(' ')) + spellingWeight * spellingDistance(typed, name),
    }))
    .sort((a, b) => a.far - b.far);
  const seen = new Set<string>();
  const best: string[] = [];
  for (const { name, sounds } of found) {
    if (seen.has(sounds)) continue;
    seen.add(sounds);
    if (best.push(name) === count) break;
  }
  return best;
}
