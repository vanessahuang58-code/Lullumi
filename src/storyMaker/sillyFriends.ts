/**
 * Characters from children's internet trends ("Tung Tung Tung Sahur"), for a
 * child who asks for one by name or asks for "brain rot creatures". The words
 * use the trend's name; the drawing (scripts/covers/silly.mjs) is always our own.
 *
 * To keep up with trends: add a character here and its drawing there, then run
 * `node scripts/covers/silly.mjs`. Before adding one, check the name's meaning
 * and its videos. One that is unkind, frightening or for grown-ups stays out,
 * or gets a gentle name of ours. So does one that a company sells (Labubu).
 */
interface SillyFriendInfo {
  /** The word for what it is, with no "a": "shark". */
  readonly kind: string;
  /** Its whole name, said when the story first meets it. */
  readonly name: string;
  /** What the story calls it after that. */
  readonly short: string;
  /** Something gentle and silly about it, in story words: "who wore big blue sneakers". */
  readonly about: string;
  /** What children call it; a spelling close to one of these counts too. */
  readonly says: readonly string[];
  /** Left out when a child asks for any trend character: only comes when named. */
  readonly onlyByName?: true;
}

export const sillyFriends = {
  drum: {
    kind: 'wooden drum',
    name: 'Tung Tung Tung Sahur',
    short: 'Tung Tung',
    about: 'who drummed a wake-up song for breakfast',
    says: [
      'tung tung sahur',
      'tung tung',
      'ta ta sahur',
      'tik tak sahur',
      'te te sahur',
      'udin din din dun',
    ],
  },
  shark: {
    kind: 'shark',
    name: 'Tralalero Tralala',
    short: 'Tralalero',
    about: 'who wore big blue sneakers',
    says: ['tralalero tralala', 'tralalero', 'tralaleros', 'tra la la la', 'los tralaleritos'],
  },
  teacup: {
    kind: 'little teacup',
    name: 'Ballerina Cappuccina',
    short: 'Cappuccina',
    about: 'who loved to dance on tiptoe',
    says: ['ballerina cappuccina'],
  },
  elephant: {
    kind: 'elephant',
    name: 'Lirili Larila',
    short: 'Lirili',
    about: 'who wore flowers on a sun hat',
    says: ['lirili larila', 'lirili'],
  },
  patapim: {
    kind: 'monkey',
    name: 'Brr Brr Patapim',
    short: 'Patapim',
    about: 'who had leaves for hair',
    says: ['brr brr patapim', 'patapim'],
  },
  monkey: {
    kind: 'monkey',
    name: 'Chimpanzini Bananini',
    short: 'Bananini',
    about: 'who slept in a banana bed',
    says: ['chimpanzini bananini', 'bananini'],
  },
  frog: {
    kind: 'frog',
    name: 'Boneca Ambalabu',
    short: 'Ambalabu',
    about: 'who rolled everywhere like a wheel',
    says: ['boneca ambalabu', 'ambalabu'],
  },
  cat: {
    kind: 'cat',
    name: 'Trippi Troppi',
    short: 'Trippi',
    about: 'who loved to swim',
    says: ['trippi troppi'],
  },
  cow: {
    kind: 'cow',
    name: 'La Vaca Saturno Saturnita',
    short: 'Saturnita',
    about: 'who dreamed of dancing in space',
    says: ['la vaca saturno saturnita', 'vaca saturno'],
  },
  camel: {
    kind: 'camel',
    name: 'Frigo Camelo',
    short: 'Frigo',
    about: 'who wore a snowy winter hat',
    says: ['frigo camelo', 'frigo cammello'],
  },
  beaver: {
    kind: 'beaver',
    name: 'Burbaloni Luliloli',
    short: 'Burbaloni',
    about: 'who napped in a coconut',
    says: ['burbaloni luliloli', 'burbaloni'],
  },
  rhino: {
    kind: 'rhino',
    name: 'Rhino Toasterino',
    short: 'Toasterino',
    about: 'who made toast for everyone',
    says: ['rhino toasterino'],
  },
  giraffe: {
    kind: 'giraffe',
    name: 'Girafa Celestre',
    short: 'Celestre',
    about: 'who counted the stars every night',
    says: ['girafa celestre', 'giraffa celeste'],
  },
  melonCroc: {
    kind: 'baby crocodile',
    name: 'Glorbo Fruttodrillo',
    short: 'Glorbo',
    about: 'who smelled just like watermelon',
    says: ['glorbo fruttodrillo', 'glorbo'],
  },
  owl: {
    kind: 'owl',
    name: 'Meowl',
    short: 'Meowl',
    about: 'who said meow instead of hoo',
    says: ['meowl'],
  },
  crocodile: {
    kind: 'crocodile',
    name: 'Crocodilo',
    short: 'Crocodilo',
    about: 'who wore a bright red scarf',
    says: ['bombardiro crocodilo', 'bombardino crocodilo', 'bombardino'],
    onlyByName: true,
  },
  monster: {
    kind: 'fluffy monster',
    name: 'Grinnie',
    short: 'Grinnie',
    about: 'who had the biggest smile in town',
    says: ['labubu', 'lafufu'],
    onlyByName: true,
  },
  bubbles: {
    kind: 'robot',
    name: 'Bubble-Bop',
    short: 'Bubble-Bop',
    about: 'who sang silly songs in the bath',
    says: ['skibidi toilet', 'skibidi'],
    onlyByName: true,
  },
} as const satisfies Readonly<Record<string, SillyFriendInfo>>;

export type SillyFriendId = keyof typeof sillyFriends;

/** What a character is, by its id. */
export const sillyFriend = (id: SillyFriendId): SillyFriendInfo => sillyFriends[id];

/** The characters a child gets who asks for any of them. */
export const trendingFriends: readonly SillyFriendId[] = (
  Object.keys(sillyFriends) as SillyFriendId[]
).filter((id) => !sillyFriend(id).onlyByName);

/** Where an idea names a trend's character, and the words that name it. */
export interface SillyFriendMatch {
  readonly id: SillyFriendId;
  /** The first and last of the words that name it, as indexes. */
  readonly start: number;
  readonly end: number;
}

/**
 * A name as it sounds: only its letters, with accents, doubled letters and
 * repeated beats gone, so "Tung tung TUNG sahur" and "tungtung sahur" are one
 * name, and so are "Tralalero Tralala" and "tra la la lero tra la la la".
 */
function sound(words: string): string {
  return letters(words)
    .replace(/(.)\1+/g, '$1')
    .replace(/(.{2,5}?)\1+/g, '$1');
}

/** Text without its accents ("Lirilì": "Lirili"). */
export function withoutAccents(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '');
}

/** Letters only, as typed. */
const letters = (words: string) =>
  withoutAccents(words)
    .toLowerCase()
    .replace(/[^a-z]/g, '');

/** Every name by its sound, longest first, so "Tralalero Tralala" wins over "Tralalero". */
const names = (Object.keys(sillyFriends) as SillyFriendId[])
  .flatMap((id) =>
    sillyFriend(id).says.map((said) => {
      const heard = sound(said);
      // A short name must be typed in full: "Tung" or "tra la" alone could be anything.
      return { id, sound: heard, leastTyped: heard.length < 8 ? letters(said).length : 0 };
    }),
  )
  .sort((a, b) => b.sound.length - a.sound.length);

/** The most words one name is typed in ("tra la la lero tra la la la"). */
const mostWords = 14;

/** How many letters may be wrong in a name this long: children spell what they hear. */
const slips = (length: number) => (length >= 12 ? 2 : length >= 8 ? 1 : 0);

/** A song, not a name: "a bird who sings tra la la la". */
const singing = /^(?:sing|sings|singing|sang|song|songs|hums?|humming)$/;

/** Every trend character an idea names, in the idea's order. */
export function findSillyFriends(words: readonly string[]): readonly SillyFriendMatch[] {
  const taken = new Set<number>();
  const matches: SillyFriendMatch[] = [];
  for (const name of names) {
    // One character comes once, however often it is named.
    if (matches.some((match) => match.id === name.id)) continue;
    const match = closest(name, words, taken);
    if (!match) continue;
    matches.push(match);
    for (let i = match.start; i <= match.end; i++) taken.add(i);
  }
  return matches.sort((a, b) => a.start - b.start);
}

/** The words not yet `taken` that sound most like a name, if any come close. */
function closest(
  name: (typeof names)[number],
  words: readonly string[],
  taken: ReadonlySet<number>,
): SillyFriendMatch | undefined {
  const most = slips(name.sound.length);
  let best: SillyFriendMatch | undefined;
  let bestWrong = most + 1;
  for (let start = 0; start < words.length; start++) {
    if (name.leastTyped && singing.test(words[start - 1]?.toLowerCase() ?? '')) continue;
    for (let end = start; end < Math.min(start + mostWords, words.length); end++) {
      if (taken.has(end)) break;
      const run = words.slice(start, end + 1).join('');
      if (letters(run).length < name.leastTyped) continue;
      const wrong = lettersWrong(sound(run), name.sound, most);
      // As close with more words: "tung tung tung sahur" takes in every "tung".
      const longer = best !== undefined && end - start > best.end - best.start;
      if (wrong < bestWrong || (wrong === bestWrong && wrong <= most && longer)) {
        best = { id: name.id, start, end };
        bestWrong = wrong;
      }
    }
  }
  return best;
}

/** How many letters must change, come or go to turn `a` into `b`; more than `most` when far apart. */
function lettersWrong(a: string, b: string, most: number): number {
  if (a === b) return 0;
  if (most === 0 || Math.abs(a.length - b.length) > most) return most + 1;
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(
        next[j - 1]! + 1,
        row[j]! + 1,
        row[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    row = next;
  }
  return row[b.length]!;
}

/** Where an idea asks for trend characters without naming one: "brain rot creatures". */
export function asksForTrend(words: readonly string[]): readonly number[] {
  return words.flatMap((word, i) => {
    const lower = word.toLowerCase();
    if (/^brainrots?$/.test(lower)) return [i];
    return lower === 'brain' && /^rots?$/.test(words[i + 1]?.toLowerCase() ?? '') ? [i, i + 1] : [];
  });
}
