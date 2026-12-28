import { removeBlocked } from '@/safety/blockedWords';

import { isFriendlyName, saidAbout } from './ideas';
import { capitalize, readsAsMany, withArticle } from './template';

/** What a family said about how the story's friend looks: "The unicorn is blue and has a red horn." */
export interface FriendDetails {
  /** Before what the friend is: "fluffy blue". */
  readonly look?: string;
  /** What it has or wears: "a red horn", "big wings". */
  readonly features: readonly string[];
  /** What it does, in a sentence of its own: "It loves pancakes" is "who loved pancakes". */
  readonly about?: string;
  /** A name given in a sentence of its own: "Her name is Rosie". */
  readonly name?: string;
  /** The words it was read from, for the "I heard" line. */
  readonly heard: readonly string[];
  /** The text without what was read here, so a "horn" is not cast as an instrument too. */
  readonly rest: string;
}

const sizes = 'big little small tiny huge giant tall short long'.split(' ');
const textures =
  'fluffy fuzzy furry soft sparkly shiny glittery glowing spotted spotty striped stripy silly sleepy brave shy curly pointy round floppy wiggly magic'.split(
    ' ',
  );
const colors =
  'red orange yellow green blue purple pink violet teal turquoise gold golden silver brown black white gray grey rainbow'.split(
    ' ',
  );
/** Words that say how a friend looks, in the order they are said: "tiny fluffy blue". */
export const lookWords: readonly string[] = [...sizes, ...textures, ...colors];

/** What a friend can have or wear. */
export const featureWords: readonly string[] =
  `horn horns tail tails wing wings ear ears nose eyes feet paws hooves mane fur hair feathers scales
  beak trunk spots stripes freckles whiskers eyebrows eyelashes toes claws teeth tooth tummy
  hat hats cap crown scarf boots shoes socks slippers cape bow bowtie glasses sunglasses mittens
  gloves sweater dress skirt pants shorts shirt jacket coat pajamas necklace bracelet backpack
  apron helmet tutu ribbon ribbons mustache beard`.split(/\s+/);

const anyOf = (words: readonly string[]) => `(?:${words.join('|')})`;
const look = anyOf(lookWords);
const very = '(?:(?:very|really|super|so|all|bright|also)\\s+)*';
const looks = `${very}${look}(?:\\s+(?:and\\s+)?${very}${look})*`;
const feature = `(?:(a|an|the|two|three|four|some)\\s+)?((?:${looks}\\s+)?)(${anyOf(featureWords)})\\b`;
/** Where a clause may stop, so "is blue sky" is not a blue friend. */
const clauseEnd = '(?=\\s*(?:$|\\.|(?:and|but|with|who|that|because|named|called)\\b))';

/** Keeps the look words of a phrase, sizes first and colors joined: "tiny fluffy blue and pink". */
function inOrder(phrase: string): string {
  const said = new Set(phrase.split(/\s+/));
  const plain = [...sizes, ...textures].filter((w) => said.has(w));
  const colored = colors.filter((w) => said.has(w));
  return [...plain.slice(0, 2), colored.slice(0, 2).join(' and ')].filter(Boolean).join(' ');
}

const isMany = (word: string) =>
  readsAsMany(word) || ['feet', 'teeth', 'fur', 'hair'].includes(word);

/** What a friend is without its list's own color or size, so a blue "black bear" is a blue bear. */
export function withoutLook(kind: string): string {
  const [first, ...others] = kind.split(' ');
  return others.length && lookWords.includes(first!.toLowerCase()) ? others.join(' ') : kind;
}

/** How many things a friend has or wears, so its first sentence still reads well. */
const mostFeatures = 3;

/** How the text says what the friend is: "black bear", or only "bear". */
function kindIn(text: string, kind: string | undefined): string | undefined {
  const whole = kind?.toLowerCase().replace(/[^a-z -]/g, '');
  return whole && text.toLowerCase().includes(whole) ? whole : whole?.split(' ').pop();
}

/**
 * Reads what the text says about how the friend looks. `about` is what the
 * friend is and is named; pronouns ("it", "she") count as the friend. Only
 * words on the lists above are said back.
 */
export function readDetails(
  text: string,
  about: { readonly kind?: string | undefined; readonly name?: string | undefined },
): FriendDetails {
  let rest = removeBlocked(text)
    .text.replace(/’/g, "'")
    .replace(/[!?;\n]/g, '.')
    .replace(/,(?!\s*(?:who|that|which)\b)/g, ' and ')
    .replace(/\band\s+and\b/g, 'and')
    .replace(/\s+/g, ' ')
    .replace(/\s*\./g, ' .');
  const said: string[] = [];
  const features: string[] = [];
  const heard: string[] = [];
  let name: string | undefined;

  /** Takes every match out of the text, handing its groups on. */
  const take = (pattern: string, read: (...groups: (string | undefined)[]) => string) => {
    rest = rest.replace(new RegExp(pattern, 'gi'), (...args) => {
      const groups = args.slice(
        1,
        args.findIndex((a) => typeof a === 'number'),
      );
      return read(...(groups as (string | undefined)[]));
    });
  };
  const addFeature = (how: string, what: string, count?: string) => {
    const words = [inOrder(how.toLowerCase()), what.toLowerCase()].filter(Boolean).join(' ');
    const counted = count && /two|three|four/i.test(count) ? `${count.toLowerCase()} ` : '';
    if (features.length === mostFeatures || features.some((f) => f.endsWith(what.toLowerCase())))
      return;
    features.push(
      counted ? counted + words : isMany(what.toLowerCase()) ? words : withArticle(words),
    );
    heard.push(...words.split(' ').filter((w) => w !== 'and'));
  };

  const givenName = about.name?.toLowerCase().replace(/[^a-z]/g, '');
  const kind = kindIn(rest, about.kind);
  const subject = `(?:${['it|he|she|they', kind && `(?:the|a|an|our|my)\\s+${kind}`, givenName]
    .filter(Boolean)
    .join('|')})`;

  take(`\\b(?:(?:his|her|its|their|the)\\s+name\\s+is|name's)\\s+([a-z]{2,14})\\b`, (given) => {
    if (given && isFriendlyName(given)) {
      name = capitalize(given.toLowerCase());
      heard.push(name);
    }
    return '';
  });
  // "Her horn is red."
  take(
    `\\b(?:his|her|its|their|the)\\s+(${anyOf(featureWords)})\\s+(?:is|are)\\s+(${looks})${clauseEnd}`,
    (what, how) => {
      addFeature(how!, what!);
      return '';
    },
  );
  // "has a red horn and big wings", "with a red horn".
  take(
    `(?:${subject}\\s+)?\\b(?:has|have|had|with|wears|wearing|is\\s+wearing|got)\\s+(${feature}(?:\\s+and\\s+(?:has\\s+)?${feature})*)`,
    (list) => {
      for (const [, count, how, what] of list!.matchAll(new RegExp(feature, 'gi')))
        addFeature(how ?? '', what!, count);
      return '';
    },
  );
  // "The unicorn is blue and fluffy", and "is blue" on its own.
  take(
    `(?:\\b${subject}|(?:^|\\.|\\band)\\s*)\\s*\\b(?:is|are|was)\\s+(${looks})${clauseEnd}`,
    (how) => {
      said.push(how!.toLowerCase());
      return '';
    },
  );
  // "a blue unicorn".
  if (kind)
    take(`\\b(${looks})\\s+(?=${kind}\\b)`, (how) => {
      said.push(how!.toLowerCase());
      return '';
    });
  // "It loves pancakes".
  let does: string | undefined;
  take(
    `(?:\\b${subject}\\s+|(?:^|\\.|\\band\\b)\\s*)((?:loves|likes|can|wants|eats|plays|sings|dances|hates|knows)\\b[^.]*?)(?=\\s*(?:$|\\.|\\band\\b))`,
    (doing) => {
      const clause = does ? undefined : saidAbout(doing!);
      if (!clause) return doing!;
      does = clause;
      heard.push(...clause.split(' ').slice(2));
      return '';
    },
  );
  // Only the look: "blue and fluffy".
  if (new RegExp(`^\\s*${looks}\\s*\\.?\\s*$`, 'i').test(rest)) {
    said.push(rest.toLowerCase().replace('.', ''));
    rest = '';
  }

  const lookSaid = inOrder(said.join(' '));
  heard.push(...lookSaid.split(' ').filter((w) => w && w !== 'and'));
  return {
    ...(lookSaid && { look: lookSaid }),
    features,
    ...(does && { about: does }),
    ...(name && { name }),
    heard,
    rest: rest.replace(/\s+/g, ' ').trim(),
  };
}
