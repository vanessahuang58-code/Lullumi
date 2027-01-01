import { isAnimalBook } from '@/goals/goals';
import type { Random } from '@/games/shuffle';
import { moodsOf, type Mood, type ShelfName, shelfOf, type Story } from '@/stories/catalog';

export type Feel = 'silly' | 'cozy' | 'exciting';
export type Who = 'animals' | 'magic' | 'robots' | 'food';
export type Length = 'short' | 'long';

/** What a child asked for. A question they skipped is left out. */
export interface Wish {
  readonly feel?: Feel;
  readonly who?: Who;
  readonly length?: Length;
}

/** A book this long or shorter is read in one short sitting. */
const shortPages = 12;

/** The shelves whose daytime books are mostly silly, or mostly exciting; the others are a bit of all. */
const shelvesFor: Readonly<Record<Exclude<Feel, 'cozy'>, ReadonlySet<ShelfName>>> = {
  silly: new Set<ShelfName>(['funny', 'friends', 'fablesClever', 'fablesTruth', 'fablesYourself']),
  exciting: new Set<ShelfName>([
    'adventure',
    'heroes',
    'mysteries',
    'robots',
    'magic',
    'sparkle',
    'fairytales',
  ]),
};

/** Words that tell what is in a book, as whole words. Animals have their own list, shared with the goals. */
const wordsFor: Readonly<Record<Exclude<Who, 'animals'>, RegExp>> = {
  magic:
    /\b(magic(al)?|spells?|witch(es)?|wizards?|fairy|fairies|elf|elves|unicorns?|dragons?|mermaids?|princess(es)?|enchanted)\b/i,
  robots:
    /\b(robots?|bots|machines?|rockets?|spaceships?|trucks?|diggers?|excavators?|steamrollers?|vacuum|toaster)\b/i,
  food: /\b(pancakes?|cakes?|cupcakes?|muffins?|bagel|toast|dumplings?|tacos?|pizza|spaghetti|noodles?|sandwich|soup|popcorn|jelly|taffy|lemon|bananas?|pineapple|melon|rutabaga|vegetables|pea|potato|yam|croissant|ice.cream)\b/i,
};

/** A fairy tale may have a pea in it and still not be about food. */
const neverFood: ReadonlySet<ShelfName> = new Set(['fairytales', 'sparkle']);

function feels(story: Story, feel: Feel): boolean {
  if (feel === 'cozy') return moodsOf(story).includes('bedtime');
  return story.mood === 'daytime' && shelvesFor[feel].has(shelfOf(story));
}

/** How much a book is about `who`: 2 when its title says so, 1 when only its blurb does. */
function about(story: Story, who: Who): 0 | 1 | 2 {
  if (who === 'food' && neverFood.has(shelfOf(story))) return 0;
  const has = (text: string) =>
    who === 'animals' ? isAnimalBook({ title: text }) : wordsFor[who].test(text);
  if (has(story.title) || (who === 'robots' && shelfOf(story) === 'robots')) return 2;
  return has(story.blurb ?? '') ? 1 : 0;
}

/**
 * How well a book fits. A title that names who is in it counts most, so a child who
 * asked for robots gets robots; then how it feels, then how long it is. A wish no book fills whole
 * still finds its closest ones.
 */
function fit(story: Story, { feel, who, length }: Wish): number {
  const isShort = story.pages <= shortPages;
  return (
    (who ? 5 * about(story, who) : 0) +
    (feel && feels(story, feel) ? 4 : 0) +
    (length && isShort === (length === 'short') ? 2 : 0)
  );
}

/** What a finished book loses: a new one like it comes first, but not one about something else. */
const readBefore = 7;

/**
 * The books for a wish, best first. Finished ones come after new ones like
 * them, and equal ones are in a new order each time. With a `mood`, only the
 * books awake at that time of day.
 */
export function findBooks(
  books: readonly Story[],
  wish: Wish,
  {
    reads = {},
    mood,
    random = Math.random,
  }: {
    /** Times each book was finished, by story id. */
    readonly reads?: Readonly<Record<string, number>>;
    readonly mood?: Mood;
    readonly random?: Random;
  } = {},
): readonly Story[] {
  return books
    .filter((story) => !mood || moodsOf(story).includes(mood))
    .map((story) => ({
      story,
      fit: fit(story, wish) - ((reads[story.id] ?? 0) > 0 ? readBefore : 0),
      turn: random(),
    }))
    .sort((a, b) => b.fit - a.fit || a.turn - b.turn)
    .map(({ story }) => story);
}
