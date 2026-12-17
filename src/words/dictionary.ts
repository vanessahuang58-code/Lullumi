import type { WordGrade } from './grades';

/**
 * What kind of word a dictionary word mostly is, from WordNet: an animal, a
 * food, a plant, a made thing, a place, a natural thing (moon, river), a
 * person, weather, a feeling, another noun, a doing word, a describing word or
 * a how word.
 */
export type WordKind =
  | 'animal'
  | 'food'
  | 'plant'
  | 'thing'
  | 'place'
  | 'nature'
  | 'person'
  | 'weather'
  | 'feeling'
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'adverb';

const kindLetters: Readonly<Record<string, WordKind>> = {
  a: 'animal',
  f: 'food',
  p: 'plant',
  t: 'thing',
  l: 'place',
  o: 'nature',
  h: 'person',
  w: 'weather',
  e: 'feeling',
  n: 'noun',
  v: 'verb',
  j: 'adjective',
  r: 'adverb',
};

/** A word the app knows. */
export interface KnownWord {
  /** The school grade where a child first meets it, or `stretch` for rare 5th grade words; none for grown-up words. */
  readonly grade?: WordGrade | 'stretch';
  readonly kind?: WordKind;
}

/** The kid-safe English words the app knows: about 165,000, every one checked against the blocked words. */
export interface Dictionary {
  readonly size: number;
  lookup(word: string): KnownWord | undefined;
}

/** Reads the `word|grade|kind` lines that `scripts/words/build_dictionary.py` writes. */
export function readDictionary(lines: string): Dictionary {
  const words = new Map<string, string>();
  for (const line of lines.split('\n')) {
    const bar = line.indexOf('|');
    words.set(bar < 0 ? line : line.slice(0, bar), bar < 0 ? '' : line.slice(bar + 1));
  }
  return {
    size: words.size,
    lookup(word) {
      const entry = words.get(word.toLowerCase().replace(/’/g, "'"));
      if (entry === undefined) return undefined;
      const [grade, kind] = entry.split('|');
      return {
        ...(grade && { grade: grade === 's' ? 'stretch' : (grade as WordGrade) }),
        ...(kind && kindLetters[kind] && { kind: kindLetters[kind] }),
      };
    },
  };
}

let loading: Promise<Dictionary> | undefined;

/**
 * The dictionary, loaded the first time a story needs it: the word list is
 * big (about 2 MB), so it stays out of the app until then.
 */
export function loadDictionary(): Promise<Dictionary> {
  loading ??= import('./dictionaryData').then(
    (data) => readDictionary(data.default),
    (error: unknown) => {
      // Try again next time: the network may be back.
      loading = undefined;
      throw error;
    },
  );
  return loading;
}
