import { shelfOf, stories, type ShelfName, type Story } from '@/stories/catalog';
import { spookyBooks } from '@/stories/spooky';

/** Who shows the child around: Lumi the fox by day, Luna the star pup at night. */
export type Guide = 'lumi' | 'luna';

export const guides: Readonly<
  Record<Guide, { readonly name: string; readonly pet: 'fox' | 'pup' }>
> = {
  lumi: { name: 'Lumi', pet: 'fox' },
  luna: { name: 'Luna', pet: 'pup' },
};

/** Night runs from 6 in the evening to 6 in the morning. */
export function guideAt(time: Date): Guide {
  const hour = time.getHours();
  return hour >= 18 || hour < 6 ? 'luna' : 'lumi';
}

/** One stop on the tour: what the guide says, and a tip for the grown-up beside the child. */
export interface TourStep {
  readonly title: string;
  /** What the guide says to the child; `{name}` is the child's name. */
  readonly say: string;
  readonly grownUps: string;
  /** Shelves this stop names; the first few each show a cover. */
  readonly shelves: readonly ShelfName[];
}

const everyStep: readonly TourStep[] = [
  {
    title: 'Welcome to your library',
    say: 'Hi {name}! I’m {guide}. Every book in Lullumi lives in your library. Come, I’ll show you around!',
    grownUps: 'This short tour shows where everything is. You can skip it any time.',
    shelves: [],
  },
  {
    title: 'Bedtime or daytime',
    say: 'At the top, pick Bedtime for sleepy stories, or Daytime for big adventures.',
    grownUps:
      'Bedtime stories are slow and calm and end with goodnight. Daytime stories are playful and full of choices.',
    shelves: ['sleepy'],
  },
  {
    title: 'Lullumi favorites',
    say: 'These are the stories everyone loves. They’re a great place to start!',
    grownUps: 'A good place to start: the first Lullumi stories, a mix of sleepy and playful ones.',
    shelves: ['favorites', 'friends'],
  },
  {
    title: 'Adventures and magic',
    say: 'Want magic, fairies, heroes, or something silly? Those shelves are full of them.',
    grownUps: 'Magic, fairy tales, kind superheroes, big adventures and funny stories.',
    shelves: ['magic', 'fairytales', 'sparkle', 'adventure', 'heroes', 'robots', 'funny'],
  },
  {
    title: 'Feelings and the world',
    say: 'Some books are about feelings and friends, and some show you how the world works.',
    grownUps:
      'Friends and feelings, for talking about a big day, and books to learn and discover from.',
    shelves: [
      'feelings',
      'learn',
      'cultures',
      'trueWriters',
      'howWorldWorks',
      'seasons',
      'mysteries',
    ],
  },
  {
    title: 'Fables',
    say: 'Fables are short stories with a big lesson, like being kind and never giving up.',
    grownUps:
      'Classic fables retold, grouped by their lesson: kindness, honesty, trying again and more.',
    shelves: [
      'fablesKindness',
      'fablesClever',
      'fablesTruth',
      'fablesYourself',
      'fablesEffort',
      'fablesTogether',
      'fablesCareful',
      'fablesEnough',
    ],
  },
  {
    title: 'Open a book',
    say: 'Tap any cover to open a book. You’re the hero inside! Ready, {name}?',
    grownUps:
      'Books read aloud and let the child choose what happens. Your child’s name goes in every story, and their character stars in the ones you make.',
    shelves: [],
  },
];

const shelvesWithBooks: ReadonlySet<ShelfName> = new Set(stories.map(shelfOf));

/** The tour's stops, each with the shelves that have books; a stop whose shelves are all empty is left out. */
export const tourSteps: readonly TourStep[] = everyStep.flatMap((step) => {
  const shelves = step.shelves.filter((shelf) => shelvesWithBooks.has(shelf));
  return step.shelves.length > 0 && shelves.length === 0 ? [] : [{ ...step, shelves }];
});

/** The first cover on each of a stop's first few shelves, leaving out spooky ones, which younger children don't see. */
export function coversFor(step: TourStep, count = 3): Story[] {
  return step.shelves
    .slice(0, count)
    .flatMap(
      (shelf) =>
        stories.find((story) => shelfOf(story) === shelf && !spookyBooks.has(story.id)) ?? [],
    );
}

/** What the guide says, with the child's and guide's names filled in. */
export function guideLine(step: TourStep, name: string, guide: Guide): string {
  // A function keeps `$` in a name as typed instead of reading it as a replacement pattern.
  return step.say
    .replaceAll('{name}', () => name || 'friend')
    .replaceAll('{guide}', guides[guide].name);
}
