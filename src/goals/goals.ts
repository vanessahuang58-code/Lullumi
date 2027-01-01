import { Endpoint, Entity } from '@data-client/endpoint';

import { AvatarLook, getAvatarLook } from '@/avatar/look';
import { changePrizes, Prizes, prizesLeft, afterBook } from '@/prizes/prizes';
import { getWordBank, WordBank } from '@/reading/wordBank';
import {
  addReading,
  changeStickers,
  savedBook,
  earnedBy,
  pageStars,
  StickerBook,
  type Reading,
} from '@/stickers/stickers';
import { loadSaved, save } from '@/storage/device';
import { allStories, shelfOf } from '@/stories/catalog';
import { getMadeStories } from '@/storyMaker/endpoints';

/** The small goals: each gives a star, once a week, so at most three stars a week come from goals. */
export const smallGoals = { words: 3, kind: 1, aloud: 1 } as const;
export type SmallGoal = keyof typeof smallGoals;
const smallGoalList = Object.keys(smallGoals) as readonly SmallGoal[];

/**
 * The goals that give a present, each at these counts. They get further apart, so
 * the first wins come soon and the presents last (the numbers behind them:
 * project files sticker-page/tools/reward-balance.py).
 */
export const bigGoals = {
  character: [1],
  firstBook: [1],
  story: [1],
  aloudBooks: [1, 5, 15, 30, 60, 100],
  animals: [10, 40],
} as const satisfies Readonly<Record<string, readonly number[]>>;
export type BigGoal = keyof typeof bigGoals;
const bigGoalList = Object.keys(bigGoals) as readonly BigGoal[];

export type GoalId = SmallGoal | BigGoal;

/** Times a saved word is met again in a story before it counts as learned. */
const learnedAfter = 1;

interface SmallProgress {
  readonly at: number;
  /** The week it was last finished: it comes back the week after. */
  readonly doneIn: string;
}

/** A goal just reached, or `books`: a reading present none was left for, and what it gave. */
export interface GoalNews {
  readonly goal: GoalId | 'books';
  readonly gave: 'star' | 'present';
}

/** A goal reached, at the count it asked for. */
export interface GoalReached extends GoalNews {
  readonly goal: GoalId;
  readonly of: number;
}

/** The child's goals. Nothing runs out: a goal that isn't finished waits, and none is ever lost. */
export class Goals extends Entity {
  readonly id = 'goals';
  readonly small: Readonly<Partial<Record<SmallGoal, SmallProgress>>> = {};
  /** How far each big goal is, in what it counts. */
  readonly big: Readonly<Partial<Record<BigGoal, number>>> = {};
  /** How many of a big goal's presents were given. */
  readonly given: Readonly<Partial<Record<BigGoal, number>>> = {};
  /** Stars from goals. */
  readonly stars: number = 0;
  /** Words that counted as learned, book shelves read from, and animal books read, each only once. */
  readonly words: readonly string[] = [];
  readonly shelves: readonly string[] = [];
  readonly animalBooks: readonly string[] = [];
  /** The goal the child picked. */
  readonly picked: GoalId | undefined = undefined;
  /** Goals reached that the child has not seen checked off yet, oldest first. */
  readonly toCheer: readonly GoalReached[] = [];
  /** What the last look gave, for a cheer. Not saved. */
  readonly news: readonly GoalNews[] = [];

  static override key = 'Goals';

  static override process(input: Partial<Goals>): Partial<Goals> {
    const count = (value: unknown) =>
      Number.isInteger(value) && (value as number) > 0 ? (value as number) : 0;
    const names = (value: unknown): readonly string[] =>
      Array.isArray(value) ? value.filter((name) => typeof name === 'string') : [];
    const counts = (value: Partial<Record<BigGoal, number>> | undefined) =>
      Object.fromEntries(bigGoalList.map((goal) => [goal, count(value?.[goal])]));
    const known: readonly string[] = [...smallGoalList, ...bigGoalList];
    return {
      id: 'goals',
      small: Object.fromEntries(
        smallGoalList.map((goal) => {
          const saved = input.small?.[goal];
          return [goal, { at: count(saved?.at), doneIn: String(saved?.doneIn ?? '') }];
        }),
      ),
      big: counts(input.big),
      given: counts(input.given),
      stars: count(input.stars),
      words: names(input.words),
      shelves: names(input.shelves),
      animalBooks: names(input.animalBooks),
      picked: known.includes(input.picked!) ? input.picked : undefined,
      toCheer: Array.isArray(input.toCheer)
        ? input.toCheer.filter(
            (won) =>
              known.includes(won?.goal) &&
              count(won.of) > 0 &&
              (won.gave === 'star' || won.gave === 'present'),
          )
        : [],
      news: Array.isArray(input.news) ? input.news : [],
    };
  }
}

export type GoalValues = Pick<
  Goals,
  'small' | 'big' | 'given' | 'stars' | 'words' | 'shelves' | 'animalBooks' | 'picked' | 'toCheer'
>;

/** The Monday a moment's week began, as a name for the week. */
export function weekOf(now: Date): string {
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return `${monday.getFullYear()}-${monday.getMonth() + 1}-${monday.getDate()}`;
}

/** Whether a small goal gave its star this week. */
export const doneThisWeek = (now: Pick<GoalValues, 'small'>, goal: SmallGoal, week: string) =>
  now.small[goal]?.doneIn === week;

function step(now: GoalValues, goal: SmallGoal, by: number, week: string): GoalValues {
  if (by === 0 || doneThisWeek(now, goal, week)) return now;
  const { at = 0, doneIn = '' } = now.small[goal] ?? {};
  return { ...now, small: { ...now.small, [goal]: { at: at + by, doneIn } } };
}

/** The goals after a finished book. */
export function goalsAfterBook(
  now: GoalValues,
  { shelf, aloud, story, animal }: BookFacts,
  week: string,
): GoalValues {
  const animalBooks =
    animal && !now.animalBooks.includes(story) ? [...now.animalBooks, story] : now.animalBooks;
  const newShelf = shelf !== undefined && !now.shelves.includes(shelf);
  const big = {
    ...now.big,
    firstBook: 1,
    aloudBooks: (now.big.aloudBooks ?? 0) + (aloud ? 1 : 0),
    animals: animalBooks.length,
  };
  // The very first book is its own goal, not a new kind.
  const kinds = newShelf && now.shelves.length > 0 ? 1 : 0;
  const next = {
    ...now,
    big,
    animalBooks,
    shelves: newShelf ? [...now.shelves, shelf] : now.shelves,
  };
  return step(step(next, 'kind', kinds, week), 'aloud', aloud ? 1 : 0, week);
}

interface BookFacts {
  readonly story: string;
  readonly shelf: string | undefined;
  readonly aloud: boolean;
  readonly animal: boolean;
}

/** What is known outside the goals: the saved character, stories made and words met again. */
interface Facts {
  readonly madeCharacter: boolean;
  readonly madeStory: boolean;
  readonly learned: readonly string[];
}

/**
 * Brings the goals up to date and pays for each one reached. A child who has won
 * every present gets a star instead, also for those `waiting` that no box can fill.
 */
export function settle(
  before: GoalValues,
  { madeCharacter, madeStory, learned }: Facts,
  week: string,
  /** How many presents this child has not won yet. */
  left: number,
  /** How many of those are earned already, and wait to be opened. */
  waiting = 0,
): { readonly goals: GoalValues; readonly presents: number; readonly news: readonly GoalNews[] } {
  let now: GoalValues = {
    ...before,
    big: {
      ...before.big,
      character: Math.max(before.big.character ?? 0, madeCharacter ? 1 : 0),
      story: Math.max(before.big.story ?? 0, madeStory ? 1 : 0),
    },
  };
  // Words learned after this week's goal is done wait for next week's.
  if (!doneThisWeek(now, 'words', week)) {
    const fresh = learned.filter((word) => !now.words.includes(word)).slice(0, smallGoals.words);
    now = step({ ...now, words: [...now.words, ...fresh] }, 'words', fresh.length, week);
  }
  const news: GoalNews[] = [];
  const reached: GoalReached[] = [];
  for (const goal of smallGoalList) {
    if ((now.small[goal]?.at ?? 0) < smallGoals[goal]) continue;
    now = {
      ...now,
      stars: now.stars + 1,
      small: { ...now.small, [goal]: { at: 0, doneIn: week } },
    };
    news.push({ goal, gave: 'star' });
    reached.push({ goal, gave: 'star', of: smallGoals[goal] });
  }
  const empty = Math.max(0, waiting - left);
  if (empty > 0) {
    now = { ...now, stars: now.stars + empty };
    news.push({ goal: 'books', gave: 'star' });
  }
  let presents = 0;
  for (const goal of bigGoalList) {
    const steps = bigGoals[goal].filter((n) => (now.big[goal] ?? 0) >= n);
    for (let given = now.given[goal] ?? 0; given < steps.length; given++) {
      const present = waiting + presents < left;
      if (present) presents++;
      now = {
        ...now,
        stars: now.stars + (present ? 0 : 1),
        given: { ...now.given, [goal]: given + 1 },
      };
      const gave = present ? 'present' : 'star';
      news.push({ goal, gave });
      reached.push({ goal, gave, of: steps[given]! });
    }
  }
  return { goals: { ...now, toCheer: [...now.toCheer, ...reached] }, presents, news };
}

/** Animals children meet in our books, as whole words. */
const animalWords =
  /\b(calves|geese|mice|oxen|wolves|(fish|fox|jellyfish|octopus|ox|walrus)(es)?|(animal|ant|bat|bear|bee|beetle|bird|bunny|butterfly|calf|camel|cat|caterpillar|chameleon|cheetah|chick|chicken|cow|crab|cricket|crocodile|crow|cub|deer|dog|dolphin|donkey|dragonfly|duck|duckling|eagle|elephant|firefly|frog|giraffe|goat|goose|grasshopper|hamster|hare|hedgehog|hen|heron|hippo|horse|kangaroo|kitten|koala|ladybug|lamb|lion|lizard|llama|mole|monkey|moose|moth|mouse|narwhal|otter|owl|panda|parrot|peacock|pelican|penguin|pig|piglet|pigeon|pony|porcupine|puppy|rabbit|raccoon|rat|raven|reindeer|rhino|rooster|seal|shark|sheep|sloth|snail|snake|sparrow|spider|squid|squirrel|stork|swan|tiger|toad|tortoise|turtle|whale|wolf|worm|yak|zebra)s?)\b/i;

/** Whether a book's title or blurb is about an animal. */
export const isAnimalBook = ({ title, blurb = '' }: { title: string; blurb?: string }) =>
  animalWords.test(title) || animalWords.test(blurb);

const storyById = new Map(allStories.map((story) => [story.id, story]));

const savedName = 'goals';

export function savedGoals(): GoalValues {
  const {
    news: _,
    id: __,
    ...values
  } = Goals.process({
    ...loadSaved<Partial<Goals>>(savedName),
  }) as Goals;
  return values;
}

function saveGoals(goals: GoalValues, news: readonly GoalNews[] = []) {
  save(savedName, goals);
  return { id: 'goals', ...goals, news };
}

/**
 * Pays for every goal reached by now, after `change`. Everything is read before
 * the saved goals and prizes are, so two calls at once never undo each other.
 */
async function pay(change: (goals: GoalValues, week: string) => GoalValues) {
  const week = weekOf(new Date());
  const look = {
    ...new AvatarLook(),
    ...AvatarLook.process((await getAvatarLook()) as Partial<AvatarLook>),
  };
  const [bank, stories] = await Promise.all([getWordBank(), getMadeStories()]);
  const prizes = changePrizes((now) => now);
  const left = prizesLeft('goal', prizes, look).length;
  const paid = settle(
    change(savedGoals(), week),
    {
      madeCharacter: look.made,
      madeStory: stories.length > 0,
      learned: (WordBank.process({ words: bank.words }).words ?? [])
        .filter(({ met }) => met >= learnedAfter)
        .map(({ word }) => word),
    },
    week,
    left,
    prizes.waiting.length,
  );
  return {
    goals: saveGoals(paid.goals, paid.news),
    prizes: changePrizes((before) => ({
      ...before,
      waiting: [
        ...before.waiting.slice(0, left),
        ...Array.from({ length: paid.presents }, () => 'goal' as const),
      ],
    })),
  };
}

/** Looks at everything the child did, and gives what the goals reached have earned. */
export const checkGoals = new Endpoint(async () => pay((goals) => goals), {
  schema: { goals: Goals, prizes: Prizes },
  name: 'checkGoals',
  sideEffect: true,
});

export const getGoals = new Endpoint(async () => ({ id: 'goals', ...savedGoals() }), {
  schema: Goals,
  name: 'getGoals',
});

export const pickGoal = new Endpoint(
  async (picked: GoalId) => saveGoals({ ...savedGoals(), picked }),
  { schema: Goals, name: 'pickGoal', sideEffect: true },
);

/** Takes the oldest goal reached off the list, once the child saw it checked off. */
export const cheerNext = new Endpoint(
  async () => {
    const goals = savedGoals();
    return saveGoals({ ...goals, toCheer: goals.toCheer.slice(1) });
  },
  { schema: Goals, name: 'cheerNext', sideEffect: true },
);

/** Every star so far: one for each full sticker page, and those from goals. */
export const starsEarned = (
  { stickers }: Pick<StickerBook, 'stickers'>,
  { stars }: Pick<Goals, 'stars'>,
) => pageStars(stickers) + stars;

/** Stars to try the shop with. Only the test site gives them. */
export const pretendStars = new Endpoint(
  async (more: number) => {
    const goals = savedGoals();
    return saveGoals({
      ...goals,
      stars: goals.stars + (process.env.EXPO_PUBLIC_PREVIEW ? more : 0),
    });
  },
  { schema: Goals, name: 'pretendStars', sideEffect: true },
);

/**
 * Counts a book read to its end toward everything reading earns: stickers,
 * mystery prizes and goals. A book heard over and over earns again once the
 * child tries reading it out loud.
 */
export const finishReading = new Endpoint(
  async (reading: Reading) => {
    const { reads } = savedBook();
    const earned = earnedBy(reading, reads);
    const stickers = changeStickers((now) => addReading(now, reading));
    if (earned === 'tryAloud') return { stickers, ...(await pay((goals) => goals)) };
    changePrizes((now) => afterBook(now, reading.story));
    const story = storyById.get(reading.story);
    const facts = {
      story: reading.story,
      shelf: story && shelfOf(story),
      aloud: earned === 'aloud',
      animal: !!story && isAnimalBook(story),
    };
    return { stickers, ...(await pay((goals, week) => goalsAfterBook(goals, facts, week))) };
  },
  {
    schema: { stickers: StickerBook, goals: Goals, prizes: Prizes },
    name: 'finishReading',
    sideEffect: true,
  },
);
