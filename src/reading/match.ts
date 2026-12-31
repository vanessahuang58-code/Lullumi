import { plainWord } from './words';

/**
 * How close a child's reading must be to open the next page, as a grown-up
 * sets it: any real try, most of the words, or every word.
 */
export const passLevels = ['try', 'close', 'every'] as const;
export type PassLevel = (typeof passLevels)[number];

/** Share of a page's words a "close" read needs. */
export const closeShare = 0.7;

/**
 * Which of the words a child was asked to read the listener heard, in order.
 * Speech-to-text guesses at a child's words, so near misses ("aria" for
 * "Arya") count, and words may be skipped or repeated.
 */
export function heardWords(expected: readonly string[], transcript: string): readonly boolean[] {
  const said = transcript
    .split(/[\s-]+/)
    .map(plainWord)
    .filter(Boolean)
    .map((word) => numberWords.get(word) ?? word);
  let from = 0;
  return expected.map((word) => {
    // Look a few words ahead, so a repeated or extra word doesn't lose the place.
    for (let at = from; at < Math.min(said.length, from + 4); at++) {
      if (sameWord(word, said[at]!)) {
        from = at + 1;
        return true;
      }
      // "brand-new" on the page is often heard as "brand new".
      if (at + 1 < said.length && sameWord(word, said[at]! + said[at + 1]!)) {
        from = at + 2;
        return true;
      }
    }
    return false;
  });
}

/** Listeners often write small numbers as digits: "3" for "three". */
const numberWords: ReadonlyMap<string, string> = new Map(
  'zero one two three four five six seven eight nine ten eleven twelve'
    .split(' ')
    .map((word, at) => [String(at), word]),
);

/** Whether a read passes at this level: a real try, most words, or every word. */
export function passes(level: PassLevel, heard: readonly boolean[], transcript: string): boolean {
  const count = heard.filter(Boolean).length;
  switch (level) {
    case 'try':
      return count > 0 || transcript.trim().length > 0;
    case 'close':
      return count >= Math.ceil(heard.length * closeShare);
    case 'every':
      return count === heard.length;
  }
}

function sameWord(expected: string, said: string): boolean {
  const a = expected.replaceAll("'", '');
  const b = said.replaceAll("'", '');
  if (a === b || a === `${b}s` || b === `${a}s`) return true;
  const allowed = a.length >= 7 ? 2 : a.length >= 4 ? 1 : 0;
  return allowed > 0 && editDistance(a, b) <= allowed;
}

/** How many letters must change, be added or be removed to turn one word into the other. */
export function editDistance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(
        row[j]! + 1,
        next[j - 1]! + 1,
        row[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    row = next;
  }
  return row[b.length]!;
}
