import { isBlockedWord, removeBlocked } from '@/safety/blockedWords';
import { isNeverCast, namesNeverUsed } from '@/safety/neverCast';
import type { Dictionary } from '@/words/dictionary';

import { decks, type DeckName, type Ingredient, type Setting } from './ingredients';
import givenNamesData from './givenNamesData';
import { lookBefore } from './looks';
import { places } from './places';
import { friendNames } from './recipes/shared';
import { capitalize } from './template';
import type { StoryKind } from './types';

/** A new friend the idea asked for: "a dragon named Sparkle who loves pancakes". */
export interface IdeaFriend {
  /** What the friend is: "dragon"; none when the idea only gave a name. */
  readonly kind?: string;
  /** The animal group or creature list it came from, when it is in our lists. */
  readonly ingredient?: Ingredient;
  /** The name the child gave it. */
  readonly name?: string;
  /** How it looks: "tiny". */
  readonly look?: string;
  /** What the child said about it, in story words: "who loved pancakes". */
  readonly about?: string;
}

/** What the mixer understood from a child's idea. */
export interface Idea {
  readonly friend?: IdeaFriend;
  /** Another animal, creature or gentle person it named: the snail in "a bear and a snail". */
  readonly secondFriend?: IdeaFriend;
  readonly foods: readonly string[];
  readonly things: readonly string[];
  readonly toys: readonly string[];
  readonly rides: readonly string[];
  readonly instruments: readonly string[];
  readonly helpers: readonly string[];
  readonly plants: readonly string[];
  readonly place?: Setting;
  /** Every word of the idea the mixer knows, lowercase, to match plots. */
  readonly words: ReadonlySet<string>;
  /** The kind of story the idea sounds like, if any. */
  readonly kindHint?: StoryKind;
  /** The idea's words the story will use, for the "I heard" line. */
  readonly heard: readonly string[];
  /** Words taken out because they are blocked. */
  readonly removed: readonly string[];
}

/** Words that point to a kind of story. */
const kindWords: Readonly<Record<StoryKind, readonly string[]>> = {
  bedtime: [
    'sleep',
    'sleepy',
    'bed',
    'bedtime',
    'night',
    'dream',
    'dreams',
    'tired',
    'yawn',
    'pillow',
    'goodnight',
    'lullaby',
    'cozy',
  ],
  mystery: [
    'mystery',
    'missing',
    'lost',
    'clue',
    'clues',
    'secret',
    'hidden',
    'detective',
    'strange',
    'disappeared',
    'vanished',
  ],
  galaxy: [
    'space',
    'planet',
    'planets',
    'rocket',
    'star',
    'stars',
    'galaxy',
    'moon',
    'comet',
    'alien',
    'aliens',
    'astronaut',
    'universe',
  ],
  teamwork: [
    'together',
    'team',
    'friends',
    'help',
    'helping',
    'build',
    'race',
    'share',
    'sharing',
    'rescue',
  ],
  silly: [
    'silly',
    'funny',
    'giggle',
    'laugh',
    'crazy',
    'weird',
    'wacky',
    'goofy',
    'joke',
    'upside',
  ],
};

/** People the stories don't cast as new friends yet (family comes with the premium plan). */
const notFriends = new Set(
  'mom mommy mum mummy dad daddy mother father sister brother baby grandma grandpa granny nana papa aunt uncle cousin family parent parents kid kids child children boy girl man woman person people friend friends someone somebody everyone'.split(
    ' ',
  ),
);

/**
 * People and storybook folk no list of ours has that may become a story friend:
 * kind helpers, storybook folk, and the animals filed with people ("bunny").
 */
const gentlePeople = new Set(
  `angel astronaut baker bunny canary captain chameleon chef clown cowboy cowgirl dalmatian dancer
  detective dragon dreamer drummer elf explorer fairy farmer firefighter gardener genie gibbon gnome
  gopher griffin hero heroine heron hiker inventor jester king knight librarian lifeguard magician
  mailman mermaid musician ninja nurse ostrich painter pianist pilot pirate pixie plumber poet
  postman prince princess queen ranger sailor santa scientist shepherd singer skater skunk sorcerer
  sprite storyteller superhero surfer swimmer teacher tiger unicorn whale wizard wren yeti`.split(
    /\s+/,
  ),
);

/**
 * Words after which comes what a friend does: "who eats", "can sing", "to dive".
 * After "that", only a word ending in one "s" ("that eats"), so "that mermaid" stays a friend.
 */
const clauseStarts = new Set(['who', 'which', 'can', 'could', 'to']);

/** Small words that never pick an ingredient. */
const skipWords = new Set(
  'a an the and or but of to in on at by for with from about story stories who that which can could loves love likes like wants want is was has had named called very really big little small tiny one two some lots it its they them he she his her my me we our you your i this there when then so not no yes go goes went make makes made day'.split(
    ' ',
  ),
);

/** A Map, so a typed word such as "constructor" finds nothing. */
const pastTense: ReadonlyMap<string, string> = new Map([
  ['can', 'could'],
  ['loves', 'loved'],
  ['love', 'loved'],
  ['likes', 'liked'],
  ['like', 'liked'],
  ['wants', 'wanted'],
  ['want', 'wanted'],
  ['is', 'was'],
  ['are', 'were'],
  ['has', 'had'],
  ['have', 'had'],
  ['lives', 'lived'],
  ['eats', 'ate'],
  ['plays', 'played'],
  ['sings', 'sang'],
  ['dances', 'danced'],
  ['flies', 'flew'],
  ['swims', 'swam'],
  ['runs', 'ran'],
  ['needs', 'needed'],
  ['hates', 'didn’t like'],
  ['knows', 'knew'],
  ['says', 'said'],
  ['makes', 'made'],
]);

/** Ingredient lists the idea can name, and which kind of idea slot each fills. */
const lexiconDecks: readonly DeckName[] = [
  'animals',
  'creatures',
  'foods',
  'objects',
  'play',
  'travel',
  'music',
  'jobs',
  'plants',
];

let lexicon: ReadonlyMap<string, Ingredient> | undefined;

/** Words for a sort of animal or creature that our lists only have kinds of ("bear": "black bear"). */
const sortWords = [
  'bear',
  'monster',
  'fish',
  'bird',
  'snake',
  'frog',
  'lizard',
  'whale',
  'shark',
  'spider',
  'beetle',
  'butterfly',
  'dragon',
  'turtle',
  'owl',
  'mouse',
  'deer',
  'monkey',
  'penguin',
  'seal',
];

/** Other words children say for something on our lists. */
const sameAs: Readonly<Record<string, string>> = {
  plane: 'airplane',
  firetruck: 'fire truck',
  hamburger: 'burgers',
  sandwich: 'sandwiches',
};

/** Every ingredient by its lowercase name (and without a final "s"), built once. */
function ingredientLexicon(): ReadonlyMap<string, Ingredient> {
  if (lexicon) return lexicon;
  const map = new Map<string, Ingredient>();
  for (const deck of lexiconDecks) {
    for (const item of decks[deck].filter(isNamedThing)) {
      const key = item.text.toLowerCase();
      if (!map.has(key)) map.set(key, item);
    }
  }
  // A plain "bear" or "monster" finds the first animal or creature of that sort ("black bear").
  // Only these words: the last word of a name is often an everyday word ("sea star").
  for (const head of sortWords) {
    if (map.has(head)) continue;
    const item = [...decks.creatures, ...decks.animals].find(
      (i) => i.text.toLowerCase().endsWith(` ${head}`) && !isNeverCast(i.text),
    );
    if (item) map.set(head, item);
  }
  // Foods are listed as a plateful ("cookies"), and a child may say just one.
  for (const item of decks.foods) {
    const one = item.text.toLowerCase().replace(/s$/, '');
    if (!map.has(one)) map.set(one, item);
  }
  for (const [word, name] of Object.entries(sameAs)) {
    const item = map.get(name);
    if (item && !map.has(word)) map.set(word, item);
  }
  lexicon = map;
  return map;
}

/** Whether an ingredient is a thing a story can hold, not a game or a way of moving ("tag", "hopping"). */
export function isNamedThing(item: Ingredient): boolean {
  if (item.deck === 'play') return item.group === 'Classic toys';
  if (item.deck === 'music') return item.group === 'Instruments';
  if (item.deck === 'travel') return !item.text.endsWith('ing');
  return true;
}

/** The words a plural may have come from ("ponies": "pony", "boxes": "box", "cats": "cat"). */
function singulars(word: string): string[] {
  return (
    [
      ['ies', 'y'],
      ['es', ''],
      ['s', ''],
    ] as const
  )
    .filter(([ending]) => word.endsWith(ending) && word.length > ending.length + 2)
    .map(([ending, swap]) => word.slice(0, -ending.length) + swap);
}

/** The ingredient a run of words names, trying the plural's singular too. */
function findIngredient(words: string): Ingredient | undefined {
  const map = ingredientLexicon();
  return [words, ...singulars(words)].map((w) => map.get(w)).find(Boolean);
}

/**
 * How a story says what it found: the list's own words, but a plain "bear" stays a bear,
 * though it finds the "black bear".
 */
function sayAs(words: string, item: Ingredient): string {
  const sort = [words, ...singulars(words)].find((w) => sortWords.includes(w));
  return sort ?? item.text;
}

/** The singular of a plural the dictionary knows ("dragons": "dragon"), or the word itself. */
function singular(word: string, dictionary: Dictionary): string {
  return singulars(word).find((base) => dictionary.lookup(base)) ?? word;
}

/**
 * Everyday words a child may give as a pet-style name ("a dragon named
 * Sparkle"), checked by hand, besides our own friend names. Other words are not used as names: the
 * dictionary has "Poison" and "Blood" too.
 */
const wordNames = new Set(
  `ace acorn apple berry blossom blue bolt boots breeze bubbles bun bunny buttercup
  button buttons cinnamon cloud cocoa coco comet cookie cupcake dash dot dumpling
  fizz flash fluffy freckles fudge fuzzy giggles glitter goldie gumdrop jellybean jelly jingle kiwi
  lemon lollipop mango maple marshmallow meadow mittens moonbeam muffin nibbles nugget nutmeg
  patches peaches peanut pebble pippin poppy pudding pumpkin puddles rainbow
  river rocket rosie scout shadow shimmer skip skipper sky snowball snowflake snuggles socks sparkle
  sprinkles sprout squiggle starlight stripes sugar sunbeam sunshine taffy tiny toffee twinkle
  waffles whiskers wiggles willow zippy zoom`.split(/\s+/),
);

let givenNames: ReadonlySet<string> | undefined;

/**
 * Whether a name the child gave a friend may go in the story: one of our
 * friend names, a first name from the name lists ("Emma"), or one of the
 * everyday words above ("Sparkle"). Never a blocked or never-cast word, and
 * never a word or spelling we haven't checked ("Fuk", "Poison").
 */
export function isFriendlyName(given: string): boolean {
  const word = given.toLowerCase();
  if (isBlockedWord(word) || isNeverCast(word) || namesNeverUsed.has(word)) return false;
  if (wordNames.has(word) || friendNames.some((n) => n.toLowerCase() === word)) return true;
  givenNames ??= new Set(givenNamesData.split('\n'));
  return givenNames.has(word);
}

/** Lists of things a child may say the look of: "a tiny red bus". A friend's look is read apart. */
const decksWithLooks: ReadonlySet<DeckName> = new Set([
  'objects',
  'play',
  'travel',
  'music',
  'foods',
  'plants',
] as const);

/** Someone an idea names, and where: the words from `start` to `end`. */
interface Being {
  readonly said: string;
  readonly start: number;
  readonly end: number;
}

/** Words after which an animal is no friend of its own: "eats fish", "is a pirate", "like a lion". */
const notComingAlong = new Set(
  'eat eats eating ate is was are were be become becomes like as'.split(' '),
);

/**
 * Whether someone an idea names besides its friend can come along: not what a friend eats or is,
 * and not part of another word ("a pirate cat", "fish sandwiches").
 */
function comesAlong(
  { start, end }: Being,
  words: readonly string[],
  followsOn: (at: number) => boolean,
  isBeingOrThing: (at: number) => boolean,
): boolean {
  if (
    (followsOn(start) && isBeingOrThing(start - 1)) ||
    (followsOn(end + 1) && isBeingOrThing(end + 1))
  )
    return false;
  const from = Math.max(words.lastIndexOf('and', start), words.lastIndexOf('with', start)) + 1;
  return !words.slice(from, start).some((word) => notComingAlong.has(word));
}

/**
 * What a child's idea asks for. Blocked words are dropped first. Then the
 * idea's words are matched to the ingredient lists ("baby dragon", "pancakes"),
 * the place lists and a short list of gentle people ("a mermaid"). Words on
 * none of these lists are left out of the story: every list was checked by hand.
 */
export function readIdea(text: string, dictionary: Dictionary): Idea {
  const { text: clean, removed } = removeBlocked(text);
  const original = clean.replace(/[’]/g, "'");
  const matches = [...original.matchAll(/[A-Za-z]+(?:'[a-z]+)?/g)];
  const tokens = matches.map(([token]) => token);
  /** Whether only a space parts the word at `i` from the one before it. */
  const followsOn = (i: number) =>
    i > 0 &&
    i < matches.length &&
    original.slice(matches[i - 1]!.index + tokens[i - 1]!.length, matches[i]!.index).trim() === '';
  const lower = tokens.map((t) => t.toLowerCase());

  const heard: string[] = [];
  const words = new Set<string>();
  const found: (Being & { deck: DeckName; group: string; text: string })[] = [];
  const people: Being[] = [];
  const names: { name: string; at: number }[] = [];
  let place: Setting | undefined;

  for (let i = 0; i < lower.length; i++) {
    const word = lower[i]!;
    if ((word === 'named' || word === 'called') && tokens[i + 1]) {
      const given = tokens[i + 1]!;
      if (/^[A-Za-z]{2,14}$/.test(given) && !skipWords.has(given.toLowerCase())) {
        // A name we can't vouch for ("Fuk") is skipped, and the friend gets one of ours.
        if (isFriendlyName(given)) {
          const name = capitalize(given);
          names.push({ name, at: i });
          heard.push(name);
        }
        i++;
      }
      continue;
    }
    if (skipWords.has(word)) continue;
    words.add(word);
    words.add(singular(word, dictionary));
    // The longest run of words that names an ingredient: "ice cream truck" before "ice".
    let matched = false;
    for (let length = 3; length >= 1 && !matched; length--) {
      if (i + length > lower.length) continue;
      const run = lower.slice(i, i + length).join(' ');
      const item = findIngredient(run);
      if (item) {
        const last = found.at(-1);
        let said = sayAs(run, item);
        if (
          item.deck === 'foods' &&
          last?.deck === 'foods' &&
          last.end === i - 1 &&
          last.said !== item.text &&
          followsOn(i)
        ) {
          // "blueberry pancakes" are one food; "blueberry, pancakes" are two.
          said = `${last.said} ${item.text}`;
          found.pop();
          heard.pop();
        } else if (decksWithLooks.has(item.deck)) {
          said = [lookBefore(lower, i), item.text].filter(Boolean).join(' ');
        }
        found.push({
          deck: item.deck,
          group: item.group,
          text: item.text,
          said,
          start: i,
          end: i + length - 1,
        });
        heard.push(said);
        i += length - 1;
        matched = true;
      }
    }
    if (matched) continue;
    const placeMatch = place ? undefined : places.find((p) => p.words.includes(word));
    if (placeMatch) {
      place = placeMatch;
      heard.push(word);
      continue;
    }
    // Everything a story casts comes from lists we checked by hand: the ingredient and place
    // lists above, and the short list of gentle people ("a mermaid"). The dictionary has
    // tombstones, sherry and tapeworms too, so a word only it knows stays out.
    const before = lower[i - 1];
    const doing =
      before !== undefined &&
      (clauseStarts.has(before) || (before === 'that' && /[^s]s$/.test(word)));
    // As it is first: "princess" is no plural of "princes".
    const person = [word, singular(word, dictionary)].find((w) => gentlePeople.has(w));
    if (!doing && person && !notFriends.has(word)) {
      people.push({ said: person, start: i, end: i });
    }
  }

  const ofDeck = (...deckNames: DeckName[]) =>
    found.filter((f) => deckNames.includes(f.deck)).map((f) => f.said);

  // The friend: the first animal or creature from our lists, else someone from our jobs list
  // ("a firefighter named Sam"), else an animal or gentle person the dictionary knows
  // ("a kinkajou", "a mermaid"). A job that is the friend is not also a helper.
  const animals = found.filter((f) => f.deck === 'animals' || f.deck === 'creatures');
  const listed = animals[0] ?? found.find((f) => f.deck === 'jobs');
  const main = listed ?? people[0];
  // Someone with a job counts once the child names them ("a firefighter named Sam").
  const namedJobs = found.filter(
    (f) => f.deck === 'jobs' && names.some(({ at }) => at === f.end + 1),
  );
  const beings = [...animals, ...people, ...namedJobs].sort((a, b) => a.start - b.start);
  /** The name given right after someone, before the next one is named. */
  const nameOf = (being: Being) => {
    const next = beings.find((other) => other.start > being.end)?.start ?? Infinity;
    return names.find(({ at }) => at > being.end && at < next)?.name;
  };
  /** Someone the idea names, with their name and what they do: "a polar bear who...". */
  const friendFrom = (being: Being): IdeaFriend => {
    const name = nameOf(being);
    const look = lookBefore(lower, being.start);
    const about = clauseAfter(lower, being.end);
    return {
      kind: being.said,
      ...(name && { name }),
      ...(look && { look }),
      ...(about && { about }),
    };
  };
  const isBeingOrThing = (at: number) =>
    [...found, ...people].some((b) => b.start <= at && at <= b.end);
  // The friend's own clause may name an animal too: "a cat who loves bees".
  const inClause = (being: Being) =>
    main &&
    ` ${clauseAfter(lower, main.end)} `.includes(
      ` ${lower.slice(being.start, being.end + 1).join(' ')} `,
    );
  const second = beings.find(
    (being) =>
      main &&
      being !== main &&
      being.said !== main.said &&
      !inClause(being) &&
      comesAlong(being, lower, followsOn, isBeingOrThing),
  );
  let friend: IdeaFriend | undefined;
  if (main) {
    // A name given anywhere else is the friend's, unless it is the second one's.
    const name = nameOf(main) ?? names.find((n) => !second || n.name !== nameOf(second))?.name;
    friend = {
      ...friendFrom(main),
      ...(name && { name }),
      ...(listed && {
        ingredient: { deck: listed.deck, group: listed.group, text: listed.text },
      }),
    };
    if (!listed) heard.push(main.said);
  } else if (names[0]) {
    friend = { name: names[0].name };
  }
  const secondFriend = second && friendFrom(second);
  if (secondFriend?.kind) heard.push(secondFriend.kind);

  return {
    ...(friend && { friend }),
    ...(secondFriend && { secondFriend }),
    foods: ofDeck('foods'),
    things: ofDeck('objects'),
    toys: ofDeck('play'),
    rides: ofDeck('travel'),
    instruments: ofDeck('music'),
    helpers: ofDeck('jobs').filter((job) => job !== listed?.said && job !== second?.said),
    plants: ofDeck('plants'),
    ...(place && { place }),
    words,
    ...(kindFrom(words) && { kindHint: kindFrom(words) }),
    heard: [...new Set(heard)],
    removed,
  };
}

/**
 * What a sentence of its own says a friend does: "loves pancakes" becomes
 * "who loved pancakes". Only gentle words, like `clauseAfter`.
 */
export function saidAbout(doing: string): string | undefined {
  return clauseAfter(['', 'who', ...(doing.toLowerCase().match(/[a-z]+/g) ?? [])], 0);
}

/** The kind of story an idea's words point to most, if any. */
function kindFrom(words: ReadonlySet<string>): StoryKind | undefined {
  let best: StoryKind | undefined;
  let bestCount = 0;
  for (const [kind, hints] of Object.entries(kindWords) as [StoryKind, readonly string[]][]) {
    const count = hints.filter((w) => words.has(w)).length;
    if (count > bestCount) {
      best = kind;
      bestCount = count;
    }
  }
  return best;
}

/**
 * Doing words a friend may do in a "who ..." clause: "who wants to fly to the
 * moon". Any other doing word leaves the clause out, so nothing unkind or
 * frightening the child typed ("who wants to hurt...") reaches the book.
 */
const gentleDoings = new Set(
  'fly swim dance sing play see find help bake read sleep nap visit explore paint draw build ride climb jump hop skip twirl splash hug share learn grow cook eat dream laugh smile giggle wiggle float sail fish garden knit write count'.split(
    ' ',
  ),
);

/** Describing words a friend may have in a clause: "who is brave". */
const gentleLooks = new Set(
  'brave kind shy sleepy silly curious happy tiny big little small fast slow sparkly fluffy funny clever gentle quiet loud hungry cozy cheerful red orange yellow green blue purple pink brown black white gold silver rainbow spotty stripy'.split(
    ' ',
  ),
);

/** Places and sky things a clause may name, besides our own ingredient lists. */
const gentlePlaces = new Set(
  'moon sun stars star sky clouds cloud rainbow sea ocean beach shore waves river lake pond stream forest woods jungle meadow garden park hill hills mountain mountains island space planet planets castle library school home house farm zoo city town village snow rain puddles puddle'.split(
    ' ',
  ),
);

const clauseEnds = new Set(['and', 'but', 'named', 'called']);
const eating = new Set(['eat', 'eats']);

/**
 * What the child said about the friend, after "who" or "that": "who can fly"
 * becomes "who could fly". Only gentle words, and only a whole clause that
 * ends on a word that means something, so it always reads well and kindly.
 */
function clauseAfter(lower: readonly string[], at: number): string | undefined {
  let i = at + 1;
  // Skip "named Sparkle".
  if (lower[i] === 'named' || lower[i] === 'called') i += 2;
  if (lower[i] !== 'who' && lower[i] !== 'that') return undefined;
  const verb = lower[i + 1];
  const past = verb && pastTense.get(verb);
  if (!past) return undefined;
  let end = i + 2;
  while (end < lower.length && !clauseEnds.has(lower[end]!)) end++;
  const rest = lower.slice(i + 2, end);
  // A clause too long to say back whole is left out, never cut short.
  if (rest.length > 6) return undefined;
  // Whatever a friend eats must be food, wherever "eat" comes in the clause.
  const onlyFood = eating.has(verb) || rest.some((w) => eating.has(w));
  // Things come only from our own hand-checked lists, never people (jobs).
  const gentle = (w: string) => {
    if (skipWords.has(w) || gentleDoings.has(w) || gentleLooks.has(w)) return true;
    if (gentlePlaces.has(w)) return !onlyFood;
    const item = findIngredient(w);
    if (!item || item.deck === 'jobs') return false;
    return !onlyFood || item.deck === 'foods';
  };
  if (!rest.every(gentle)) return undefined;
  const last = rest.at(-1);
  // Only "can" stands alone ("who can"); no clause ends on a little word like
  // "the", though a size word ends one fine ("who was tiny").
  if (last === undefined && verb !== 'can') return undefined;
  const endsOnFiller =
    last !== undefined && skipWords.has(last) && !gentleDoings.has(last) && !gentleLooks.has(last);
  if (endsOnFiller) return undefined;
  return ['who', past, ...rest].join(' ');
}
