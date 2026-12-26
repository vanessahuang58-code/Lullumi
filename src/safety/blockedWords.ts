import {
  blockedParts,
  blockedPhrases,
  blockedStarts,
  blockedWords,
  safeStarts,
} from './blockedWordsData';

const blocked = new Set(blockedWords);
/** Blocked phrases by their first word, so each word checks only the phrases it can start. */
const phrasesByFirst = new Map<string, string[][]>();
for (const phrase of blockedPhrases) {
  const parts = phrase.split(' ');
  phrasesByFirst.set(parts[0]!, [...(phrasesByFirst.get(parts[0]!) ?? []), parts]);
}
/** Glued words longer than this are never one blocked word. */
const longestBlocked = Math.max(...blockedWords.map((w) => w.length));

/**
 * Words in a piece of text, with apostrophes kept (don't). Hyphens and commas
 * split words, and so do digits, so "gun2" is still "gun"; words glued
 * together ("2g1c") are also checked as one.
 */
const wordPattern = /[A-Za-z]+(?:['’][A-Za-z]+)*|[0-9]+/g;

const normalize = (word: string) => word.toLowerCase().replace(/’/g, "'");

/**
 * Whether a single word must never appear in a Lullumi story: a blocked word
 * (the list holds every form the dictionary knows: kill, kills, killing), or a
 * word that starts with or contains a rude part.
 */
export function isBlockedWord(word: string): boolean {
  const w = normalize(word);
  if (blocked.has(w)) return true;
  if (blockedParts.some((part) => w.includes(part))) return true;
  return (
    blockedStarts.some((start) => w.startsWith(start)) && !safeStarts.some((s) => w.startsWith(s))
  );
}

/**
 * First names on the name lists (data/words/names/) that are also blocked
 * words. A child's own name is never taken out of the name box.
 */
const namesOnTheList: ReadonlySet<string> = new Set(
  'brandy dick dickie dicky fanny gun gunner gypsy hymie lolita mick virginia'.split(' '),
);

/** The rudest starts of a word ("Shitface", "Fuckwit"). */
const rudeNameStarts = [
  'fuck',
  'shit',
  'cunt',
  'bitch',
  'whore',
  'cocksuck',
  'dickhead',
  'nigg',
  'slut',
  'pussy',
  'porn',
  'asshole',
  'wank',
  'twat',
];

/**
 * What follows a rude start in a made-up rude name ("shit" + "face"), or
 * nothing at all. Real names that begin the same way go on
 * with something else (Shital, Porntip).
 */
const rudeNameEnds: ReadonlySet<string> = new Set([
  '',
  ...(
    's es y ie ies ty er ers ed ing in a ah as o off u you ya yu yourself head heads face faces faced bag bags ' +
    'hole holes wit wits stain stains star stars stick sticks lord nut nuts ' +
    'pants brain brains breath eater kicker load hat cake show storm tard ' +
    'bucket ball balls bird boy girl man men kid lick licker monster muncher'
  ).split(' '),
]);

/**
 * Whether a word in a name must go: a whole blocked word that isn't also a
 * first name, or one of the rudest words with a made-up ending. Rude parts
 * inside a word are not looked for, so names such as Harshit or Analise stay.
 */
function isBlockedInName(word: string): boolean {
  if (namesOnTheList.has(word)) return false;
  if (blocked.has(word)) return true;
  return rudeNameStarts.some(
    (start) =>
      word.startsWith(start) &&
      (rudeNameEnds.has(word.slice(start.length)) || blocked.has(word.slice(start.length))),
  );
}

interface Word {
  readonly text: string;
  readonly lower: string;
  readonly start: number;
  readonly end: number;
}

function wordsOf(text: string): Word[] {
  return [...text.matchAll(wordPattern)].map((m) => ({
    text: m[0],
    lower: normalize(m[0]),
    start: m.index,
    end: m.index + m[0].length,
  }));
}

/**
 * The blocked words and phrases in a list of words, as [first, last] word
 * indexes. A phrase is caught however its words are joined ("blue-waffle"), and
 * a word however its letters are spread out ("k i l l").
 */
function blockedRuns(
  words: readonly Word[],
  isBlocked: (word: string) => boolean = isBlockedWord,
): (readonly [number, number])[] {
  const runs: (readonly [number, number])[] = [];
  words.forEach((word, i) => {
    if (isBlocked(word.lower)) runs.push([i, i]);
    // Words with nothing between them, read as one ("2g1c").
    let glued = word.lower;
    for (
      let j = i + 1;
      words[j]?.start === words[j - 1]!.end && glued.length < longestBlocked;
      j++
    ) {
      glued += words[j]!.lower;
      if (isBlocked(glued)) runs.push([i, j]);
    }
    // A word spelled out with something between its letters ("k i l l", "k.i.l.l").
    let spelled = word.lower;
    for (
      let j = i + 1;
      spelled.length === j - i &&
      words[j]?.lower.length === 1 &&
      words[j]!.start > words[j - 1]!.end &&
      spelled.length < longestBlocked;
      j++
    ) {
      spelled += words[j]!.lower;
      if (spelled.length > 2 && isBlocked(spelled)) runs.push([i, j]);
    }
    for (const phrase of phrasesByFirst.get(word.lower) ?? []) {
      if (phrase.every((part, j) => words[i + j]?.lower === part)) {
        runs.push([i, i + phrase.length - 1]);
      }
    }
  });
  return runs;
}

/** Every blocked word and phrase in a piece of text, lowercase. */
export function findBlocked(text: string): readonly string[] {
  const words = wordsOf(text);
  return blockedRuns(words).map((run) => runText(text, words, run));
}

/** What a run says, as typed (lowercase). */
function runText(
  text: string,
  words: readonly Word[],
  [first, last]: readonly [number, number],
): string {
  return text.slice(words[first]!.start, words[last]!.end).toLowerCase();
}

/**
 * The text with every blocked word and phrase taken out, and what was taken.
 * Only whole words are checked, so a word still being typed (`ass` in
 * `assemble`) stays until it is finished: pass `finished: false` while the
 * child is typing.
 */
export function removeBlocked(
  text: string,
  {
    finished = true,
    name = false,
  }: {
    readonly finished?: boolean;
    /** The text is a name: see `isBlockedInName`; blocked phrases still go too. */
    readonly name?: boolean;
  } = {},
): { readonly text: string; readonly removed: readonly string[] } {
  const words = wordsOf(text);
  // The word under the cursor may still grow ("gu" becoming "gum").
  const typing = !finished && words.length > 0 && words[words.length - 1]!.end === text.length;
  const runs = blockedRuns(
    typing ? words.slice(0, -1) : words,
    name ? isBlockedInName : isBlockedWord,
  );
  if (runs.length === 0) return { text, removed: [] };
  // Join overlapping cuts (a blocked word inside a blocked phrase), then cut from the end.
  const cuts: [number, number][] = [];
  for (const [first, last] of [...runs].sort((a, b) => a[0] - b[0])) {
    const previous = cuts[cuts.length - 1];
    if (previous && first <= previous[1]) previous[1] = Math.max(previous[1], last);
    else cuts.push([first, last]);
  }
  let out = text;
  for (const [first, last] of cuts.reverse()) {
    out = out.slice(0, words[first]!.start) + out.slice(words[last]!.end);
  }
  const removed = runs.map((run) => runText(text, words, run));
  return { text: out.replace(/ {2,}/g, ' '), removed };
}
