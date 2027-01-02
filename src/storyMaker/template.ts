/**
 * Story sentences with slots: `{friend}`, `{place}`, `{food}`. The mixer fills
 * the slots from the cast it picked. `{name}` stays as it is: the reader puts
 * the child's name in when the book opens.
 */

/** One sentence (or a few) of a story: a very short one for 2 to 3 year olds, and the full one. */
export interface Line {
  readonly tiny: string;
  readonly core: string;
}

/** A line with its short form for the youngest readers first. */
export function line(tiny: string, core: string): Line {
  return { tiny, core };
}

/**
 * Someone or something that the story names fully the first time ("a narwhal
 * named Pip", "a golden key") and briefly after that ("Pip", "the golden key").
 */
export interface Mention {
  readonly first: string;
  readonly later: string;
  /** The word for what it is, without "a" or "the": "narwhal", "golden key". */
  readonly kind: string;
  /** What a picture of a new friend shows: "a shy bear with big wings". */
  readonly look?: string;
  /**
   * True when it is one item that reads as many ("mittens", "building
   * blocks"), so it takes "were" and "are". Set only for our own list words:
   * a child's "lens" or "tennis" is not guessed at.
   */
  readonly many?: boolean;
}

/** A place, said as where the story is ("at a coral reef"), and what is there. */
export interface Place {
  readonly at: string;
  readonly see: string;
  readonly hear: string;
  readonly smell: string;
  readonly food: string;
}

/** Everything that fills a story's slots. */
export interface Cast {
  /** The mascot who comes along: Lumi by day, Luna by night ("Lumi the fox", then "Lumi"). */
  readonly buddy: Mention;
  /** A second mascot met along the way. */
  readonly pal: Mention;
  readonly friend: Mention;
  readonly thing: Mention;
  readonly toy: Mention;
  readonly helper: Mention;
  readonly ride: Mention;
  readonly instrument: Mention;
  readonly food: string;
  readonly place: Place;
  readonly sound: string;
  readonly game: string;
  readonly plant: string;
  /** A short sentence about the weather or time of day. */
  readonly weather: string;
  /** A happy feeling word and a worried one. */
  readonly feeling: string;
  readonly worry: string;
  /** The story's trouble, what must happen to fix it, and how things are once it is fixed. */
  readonly problem: string;
  readonly goal: string;
  readonly fixed: string;
}

const mentions = [
  'buddy',
  'pal',
  'friend',
  'thing',
  'toy',
  'helper',
  'ride',
  'instrument',
] as const;
type MentionSlot = (typeof mentions)[number];

function isMention(slot: string): slot is MentionSlot {
  return (mentions as readonly string[]).includes(slot);
}

/** "a" or "an", by how the word sounds. */
export function article(word: string): 'a' | 'an' {
  const w = word.toLowerCase();
  if (/^(uni|use|usu|eu|one|once|ur)/.test(w)) return 'a';
  if (/^(hour|honest|honou?r|heir)/.test(w)) return 'an';
  return /^[aeiou]/.test(w) ? 'an' : 'a';
}

/** "a golden key", or the words as they are when they already start with "a", "an", "the" or a number. */
export function withArticle(words: string): string {
  if (/^(a|an|the|some|two|three|\d)\s/i.test(words)) return words;
  return `${article(words)} ${words}`;
}

/** List things that end in "s" yet are one thing. */
const oneThingInS = new Set(['atlas', 'thermos']);

/** Whether a list thing is many at once ("maracas"), by its head word: "jar of fireflies" is one jar. */
export function readsAsMany(text: string): boolean {
  const head = text.split(' of ')[0]!;
  const last = head.split(' ').pop() ?? head;
  return /[^su]s$/.test(last) && !oneThingInS.has(last);
}

/** Whether a food reads as many ("pancakes") or one ("pizza"), for "was" or "were". */
export function soundsPlural(words: string): boolean {
  const last = words.split(' ').pop() ?? words;
  return /[^su]s$/.test(last) || /(ies|oes)$/.test(last);
}

/** Capital letters at the start of the text and of each sentence. */
export function capitalize(text: string): string {
  // Not after a closing quote (“Look!” said Lumi) or inside a sentence (“Hi,” said Lumi, “there”).
  return text.replace(
    /(^|[.!?…]\s+)(“?)([a-z])/g,
    (_, before: string, quote: string, ch: string) => {
      return before + quote + ch.toUpperCase();
    },
  );
}

/**
 * Tracks who and what a story has already named in full, so a version of the
 * story names each the full way only once, in reading order.
 */
export class Mentions {
  private readonly named = new Set<MentionSlot>();

  /** A copy, for a line that may or may not be read (a choice's answer). */
  copy(): Mentions {
    const out = new Mentions();
    for (const slot of this.named) out.named.add(slot);
    return out;
  }

  /** Mentions where everyone has been met, for titles and questions ("Pip", not "a narwhal named Pip"). */
  static everyoneMet(): Mentions {
    const out = new Mentions();
    for (const slot of mentions) out.named.add(slot);
    return out;
  }

  has(slot: string): boolean {
    return this.named.has(slot as MentionSlot);
  }

  use(slot: MentionSlot, mention: Mention): string {
    if (this.named.has(slot)) return mention.later;
    this.named.add(slot);
    return mention.first;
  }
}

const slotPattern = /\{([a-zA-Z]+)(?:\.([a-zA-Z]+)|('s))?\}/g;

/** The slots a template names, each once: "{thing.was}" names "thing". */
export function slotsIn(template: string): readonly string[] {
  return [...new Set([...template.matchAll(slotPattern)].map(([, slot]) => slot!))];
}

/**
 * The template with every slot filled from the cast. Slots that hold other
 * slots (the problem, the goal) are filled too. `{name}` is left for the reader.
 */
export function fill(template: string, cast: Cast, said: Mentions, depth = 0): string {
  if (depth > 4) throw new Error(`Slots nest too deep in: ${template}`);
  const out = template.replace(
    slotPattern,
    (whole, slot: string, field: string | undefined, possessive: string | undefined) => {
      if (slot === 'name') return whole;
      const value = slotValue(template, slot, field, possessive !== undefined, cast, said);
      return value.includes('{') ? fill(value, cast, said, depth + 1) : value;
    },
  );
  // Slots inside slots ("{goal}" holds "{food}") are capitalized with the sentence around them.
  // "a whale who loved pancakes, who had forgotten to eat" says "and who" the second time.
  return depth === 0 ? capitalize(out.replace(/( who [^.,!?“”]+), who /g, '$1 and who ')) : out;
}

function slotValue(
  template: string,
  slot: string,
  field: string | undefined,
  possessive: boolean,
  cast: Cast,
  said: Mentions,
): string {
  if (isMention(slot)) {
    const mention = cast[slot];
    if (field === 'kind') return mention.kind;
    if (field === 'the') return `the ${mention.kind}`;
    if (possessive) {
      // "a narwhal named Pip’s tail" can't be read: name it fully first.
      if (!said.has(slot)) throw new Error(`{${slot}'s} before {${slot}} in: ${template}`);
      return `${mention.later}’s`;
    }
    // "The mittens were back", "the kite was back".
    if (field === 'was') return mention.many ? 'were' : 'was';
    if (field === 'is') return mention.many ? 'are' : 'is';
    if (field) throw new Error(`Unknown slot {${slot}.${field}}`);
    return said.use(slot, mention);
  }
  if (slot === 'place') {
    if (!field) return cast.place.at;
    if (field === 'see' || field === 'hear' || field === 'smell' || field === 'food') {
      return cast.place[field];
    }
  }
  if (slot === 'food' && field === 'was') return soundsPlural(cast.food) ? 'were' : 'was';
  if (slot === 'food' && field === 'is') return soundsPlural(cast.food) ? 'are' : 'is';
  if (!field && !possessive && Object.hasOwn(plainSlots, slot)) {
    return cast[slot as PlainSlot];
  }
  throw new Error(`Unknown slot {${slot}${field ? `.${field}` : ''}${possessive ? "'s" : ''}}`);
}

const plainSlots = {
  food: true,
  sound: true,
  game: true,
  plant: true,
  weather: true,
  feeling: true,
  worry: true,
  problem: true,
  goal: true,
  fixed: true,
} as const;
type PlainSlot = keyof typeof plainSlots;
