import { spokenWord, tokens, type Token } from './words';

/** How much the storyteller reads before it is the child's turn to say it back. */
export const echoSizes = ['few', 'one'] as const;
export type EchoSize = (typeof echoSizes)[number];

/** How long the child has to say a bit before the storyteller goes on. */
export const echoWaits = ['normal', 'longer'] as const;
export type EchoWait = (typeof echoWaits)[number];

/** A bit of a page: read by the storyteller, then said back by the child. */
export interface EchoBit {
  /** What the voice says. `scripts/narration/lines.mjs` lists the same words to record. */
  readonly say: string;
  /** Its words on the page: from this one, up to but not including `to`. */
  readonly from: number;
  readonly to: number;
}

/** The most words a small child can keep in mind and say back. */
const mostWords = 5;

/** Where a sentence ends, and where a part of one does, before any closing quote. */
const sentenceEnd = /[.!?…][”’"')]*$/;
const partEnd = /[,;:—–][”’"')]*$/;

const set = (words: string) => new Set(words.split(' '));

/** Words that start a phrase, so a long part is best cut before one. */
const starters = set(
  'and but or so because when while if that who which with through across down up over under to into in on at by for from like than past along inside around behind until as is was were are can could will would',
);

/** Words that lean hard on the next one, so a part never ends with one. */
const leaning = set(
  "a an the and but or so because of to in on at by for from with into like as over under along through past inside around behind across her his its my your our this that every very too quite if when while who which not all didn't don't doesn't she he it they we i you",
);
const articles = set('a an the');
const verbs = set('is was were are be been can could will would');

/** Cuts a page into the bits it is read in: a few words that belong together, or word by word. */
export function echoBits(text: string, size: EchoSize): readonly EchoBit[] {
  const words = tokens(text);
  const bits: EchoBit[] = [];
  const add = (from: number, to: number) => {
    const printed = words.slice(from, to);
    // A mark alone, like "—", is nothing to say.
    if (printed.every(({ word }) => word === '')) return;
    const cut = size === 'one' ? (to - from > 1 ? 1 : undefined) : bestCut(printed);
    if (cut !== undefined) {
      add(from, from + cut);
      add(from + cut, to);
      return;
    }
    const said = printed.map((token) => token.text).join(' ');
    bits.push({ say: size === 'one' ? spokenWord(said) : said, from, to });
  };
  // A sentence is cut at its commas, unless the parts are short enough to say together.
  let from = 0;
  let comma = 0;
  words.forEach(({ text: printed }, at) => {
    const to = at + 1;
    const ends = to === words.length || sentenceEnd.test(printed);
    if (!ends && !partEnd.test(printed)) return;
    if (comma > from && to - from > mostWords) {
      add(from, comma);
      from = comma;
    }
    comma = to;
    if (!ends) return;
    add(from, to);
    from = to;
  });
  return bits;
}

/** Where to cut a part too long to say back: near its middle, where a new phrase starts. */
function bestCut(printed: readonly Token[]): number | undefined {
  if (printed.length <= mostWords) return undefined;
  // A name such as Will is no small word, or a page would be cut elsewhere than when it was recorded.
  const words = printed.map(({ text, word }) =>
    /^\W*\p{Lu}/u.test(text) && word !== 'i' ? '' : word,
  );
  const cost = (at: number) => {
    const [before, after] = [words[at - 1]!, words[at]!];
    return (
      Math.abs(at - words.length / 2) +
      (starters.has(after) ? 0 : articles.has(after) ? 0.5 : 1.5) +
      (leaning.has(before) ? 3 : verbs.has(before) ? 1 : 0)
    );
  };
  let best = 2;
  for (let at = 3; at <= words.length - 2; at++) if (cost(at) < cost(best)) best = at;
  // One word over is better said whole than cut in an odd place.
  return words.length === mostWords + 1 && cost(best) > 1 ? undefined : best;
}

/** How long the child's turn lasts, in milliseconds. */
export function echoTurnMs(bit: EchoBit, wait: EchoWait): number {
  return (1500 + 550 * (bit.to - bit.from)) * (wait === 'longer' ? 1.8 : 1);
}
