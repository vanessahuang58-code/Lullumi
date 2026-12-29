import { meanings } from './meanings';

/** One word of a page as it is printed, and the plain word inside it. */
export interface Token {
  /** The word as printed, with any punctuation around it. */
  readonly text: string;
  /** The word in lower case, letters and apostrophes only; empty for a lone mark like "—". */
  readonly word: string;
  /** How many line breaks come right before it, if any: a poem's lines and verses. */
  readonly breaks?: number;
}

/** A page's words in order, each with the plain word a child taps or reads aloud. */
export function tokens(text: string): readonly Token[] {
  return Array.from(text.matchAll(/(\s*)(\S+)/g), ([, space, part], at) => {
    const breaks = at > 0 ? space!.split('\n').length - 1 : 0;
    return { text: part!, word: plainWord(part!), ...(breaks > 0 && { breaks }) };
  });
}

/**
 * The word in lower case with curly apostrophes made straight and punctuation
 * dropped. Letters of any language stay, so "Zoë" is "zoë"; a hyphenated word
 * like "brand-new" becomes "brandnew".
 */
export function plainWord(text: string): string {
  return text
    .toLowerCase()
    .replaceAll('’', "'")
    .replace(/[^\p{L}\p{N}']/gu, '')
    .replace(/^'+|'+$/g, '');
}

/** A printed word as the voice should say it, without the marks around it: "brand-new," says "brand-new". */
export function spokenWord(printed: string): string {
  return printed.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
}

/** Whether a plain word is the child's name or part of it ("Mary-Kate": mary, kate), possessive too. */
export function isNameWord(word: string, name: string): boolean {
  const parts = [plainWord(name), ...name.split(/[\s-]+/).map(plainWord)].filter(Boolean);
  return word !== '' && parts.includes(word.replace(/'s$/, ''));
}

/**
 * Words children meet so often they learn them by sight (the Dolch list and
 * common contractions). They have no meaning card and no dotted line.
 */
const sightWords = new Set(
  `a and away big blue can come down find for funny go help here i in is it jump little look make
  me my not one play red run said see the three to two up we where yellow you all am are at ate be
  black brown but came did do eat four get good have he into like must new no now on our out please
  pretty ran ride saw say she so soon that there they this too under want was well went what white
  who will with yes after again an any as ask by could every fly from give going had has her him his
  how just know let live may of old once open over put round some stop take thank them then think
  walk were when always around because been before best both buy call cold does don't fast first five
  found gave goes green its made many off or pull read right sing sit sleep tell their these those
  upon us use very wash which why wish work would write your about better bring carry clean cut done
  draw drink eight fall far full got grow hold hot hurt if keep kind laugh light long much myself
  never only own pick seven shall show six small start ten today together try warm oh it's i'm let's
  can't that's what's he's she's you're we're they're i'll you'll we'll`.split(/\s+/),
);

/** What the word card says about a word: its meaning, or that it is one to know by sight. */
export type WordNote =
  | { readonly kind: 'meaning'; readonly text: string }
  | { readonly kind: 'sight' }
  | { readonly kind: 'none' };

/** The meaning of a word, looking past endings like -s, -ing and -ed when only the base word is listed. */
export function noteFor(word: string): WordNote {
  if (sightWords.has(word)) return { kind: 'sight' };
  const meaning = meaningOf(word);
  return meaning === undefined ? { kind: 'none' } : { kind: 'meaning', text: meaning };
}

/** Answers so far, one per word in the books: pages re-render with every word heard. */
const newWords = new Map<string, boolean>();

/** Whether a word gets the soft dotted line that says "this one may be new". */
export function isNewWord(word: string): boolean {
  let fresh = newWords.get(word);
  if (fresh === undefined) {
    fresh = word.length > 3 && !sightWords.has(word) && meaningOf(word) !== undefined;
    newWords.set(word, fresh);
  }
  return fresh;
}

const endings: readonly (readonly [string, string])[] = [
  ["'s", ''],
  ['ies', 'y'],
  ['ied', 'y'],
  ['iest', 'y'],
  ['ier', 'y'],
  ['ily', 'y'],
  ['ing', ''],
  ['ing', 'e'],
  ['ed', ''],
  ['ed', 'e'],
  ['es', ''],
  ['s', ''],
  ['ly', ''],
  ['est', ''],
  ['est', 'e'],
  ['er', ''],
  ['er', 'e'],
  ['d', ''],
];

function meaningOf(word: string): string | undefined {
  const base = baseWord(word);
  return base === undefined ? undefined : meanings[base];
}

/**
 * The listed word a page's word comes from, looking past endings like -s,
 * -ing and -ed: "floating" is "float". Undefined when no meaning lists it.
 */
export function baseWord(word: string): string | undefined {
  if (Object.hasOwn(meanings, word)) return word;
  for (const [ending, putBack] of endings) {
    if (!word.endsWith(ending)) continue;
    const base = word.slice(0, -ending.length) + putBack;
    if (base.length < 3) continue;
    if (Object.hasOwn(meanings, base)) return base;
    // A doubled last letter, as in "hopping" or "bigger".
    if (putBack === '' && base.at(-1) === base.at(-2)) {
      const single = base.slice(0, -1);
      if (Object.hasOwn(meanings, single)) return single;
    }
  }
  return undefined;
}

/** Whether a word is one children learn by sight, with no meaning card. */
export function isSightWord(word: string): boolean {
  return sightWords.has(word);
}

const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
/** Vowel pairs that make one sound; any other pair splits, as in "li-on". */
const vowelTeams = new Set('ai ay ea ee ei ey ie oa oe oi oo ou ow oy ue ui au aw ew'.split(' '));
/** Letter pairs that start a syllable together, as in "mon-ster", "re-quest" and "na-tion". */
const blends = new Set(
  'bl br ch ci cl cr dr fl fr gl gr ph pl pr qu sc sh si sk sl sm sn sp st sw th ti tr tw wh wr'.split(
    ' ',
  ),
);
/** Consonant pairs that end a syllable together, as in "pick-le". */
const endPairs = new Set(['ck', 'ng']);

/**
 * A word split into the parts a child sounds out, like "win · dow". This
 * follows simple phonics rules, so a part may not match a dictionary's split,
 * but each part is easy to say.
 */
export function soundParts(word: string): readonly string[] {
  const letters = word.replace(/[^\p{L}]/gu, '');
  if (letters.length <= 3) return [word];

  // The "e" of "some" stays silent in "some-one" and "some-thing".
  if (/^some(?!r)\p{L}{2}/u.test(letters)) return ['some', ...soundParts(letters.slice(4))];

  // Common endings sound out on their own: "fall-ing", "twin-kle".
  if (letters.endsWith('ing') && letters.length > 5) {
    const stem = letters.slice(0, -3);
    // "sparkling" drops the "e" of "sparkle", so its "l" joins the ending: "spark-ling".
    if (/[bcdfgkptz]l$/.test(stem) && stem.length > 3) {
      return [...soundParts(stem.slice(0, -1)), 'ling'];
    }
    return [...soundParts(stem), 'ing'];
  }
  // "ap-ple", and "ap-ples" and "gig-gled" too.
  const [ending] = /[^aeiou]le$|[bcdfgkptz]le[sd]$/.exec(letters) ?? [];
  if (ending !== undefined && letters.length > 4) {
    return [...soundParts(letters.slice(0, -ending.length)), ending];
  }

  const isVowel = (at: number) => {
    const c = letters[at]!;
    // "u" after "q" is part of its sound, and "i" of the one in "na-tion" and "spe-cial".
    if (c === 'u' && letters[at - 1] === 'q' && /^[aeio](?!u)/.test(letters.slice(at + 1)))
      return false;
    if (c === 'i' && at > 1 && /^[cst]i(?:on|ous|al|an|ent)/.test(letters.slice(at - 1)))
      return false;
    if (vowels.has(c)) return true;
    // "y" is a vowel after the first letter when no vowel sits beside it: "ti-ny", "fly".
    return c === 'y' && at > 0 && !vowels.has(letters[at - 1]!);
  };
  // A silent "e" at the end, as in "smile", "dance", "smiles" or "jumped", is not its own sound.
  // It is one in "want-ed" and "wish-es".
  const silentE =
    /[aeiouy][^aeiouy]+e[sd]?$/.test(letters) && !/(?:[td]ed|(?:[cgsxz]|[cs]h)es)$/.test(letters)
      ? letters.lastIndexOf('e')
      : -1;

  // Each run of vowel sounds, as [start, end).
  const groups: [number, number][] = [];
  for (let at = 0; at < letters.length; at++) {
    if (!isVowel(at) || at === silentE) continue;
    const last = groups.at(-1);
    // Vowels side by side join when they make one sound ("ea") or the run is already longer.
    const joins =
      last?.[1] === at && (vowelTeams.has(letters.slice(at - 1, at + 1)) || last[1] - last[0] > 1);
    if (joins) last[1] = at + 1;
    else groups.push([at, at + 1]);
  }
  if (groups.length < 2) return [letters];

  const cuts: number[] = [];
  for (let g = 1; g < groups.length; g++) {
    const from = groups[g - 1]![1];
    const to = groups[g]![0];
    const between = letters.slice(from, to);
    if (between.length <= 1) cuts.push(from);
    else if (between.length === 2) {
      if (endPairs.has(between)) cuts.push(to);
      else if (blends.has(between) && between !== 'st') cuts.push(from);
      else cuts.push(from + 1);
    } else {
      const lastTwo = between.slice(-2);
      cuts.push(blends.has(lastTwo) ? to - 2 : to - 1);
    }
  }
  const parts: string[] = [];
  let start = 0;
  for (const cut of cuts) {
    parts.push(letters.slice(start, cut));
    start = cut;
  }
  parts.push(letters.slice(start));
  return parts.filter(Boolean);
}

/**
 * What a part of a word is recorded under, as "win[dow]": the same letters can
 * sound different in another word, as in "dow-ny".
 */
export function partInWord(parts: readonly string[], at: number): string {
  return parts.map((part, i) => (i === at ? `[${part}]` : part)).join('');
}
