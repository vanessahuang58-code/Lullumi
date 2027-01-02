import type { StickerFriend } from '@/stickers/art';

import {
  bigGoals,
  doneThisWeek,
  smallGoals,
  type BigGoal,
  type GoalId,
  type GoalReached,
  type GoalValues,
  type SmallGoal,
} from './goals';

interface GoalInfo {
  /** The friend beside it. */
  readonly friend: StickerFriend;
  /** What it asks, at the count it is on. */
  readonly title: (count: number) => string;
  /** How to do it, for the voice. */
  readonly how: string;
  /** The way to go and do it. */
  readonly go: string;
  readonly href: string;
}

/** Reading out loud happens in learning mode, so story books stay restful. */
const readOutLoud = {
  how: 'Pick a book to learn with, then read it out loud.',
  go: '🎤 Learn with a book',
  href: '/learn',
} as const;
const findABook = { go: '📖 Help me find\u00a0a\u00a0book', href: '/library' } as const;

export const goalInfo: Readonly<Record<GoalId, GoalInfo>> = {
  character: {
    friend: 'luna',
    title: () => 'Make your character',
    how: 'Pick your hair, your clothes and your friend.',
    go: '🧒 Make my character',
    href: '/avatar',
  },
  firstBook: {
    friend: 'pip',
    title: () => 'Finish your first book',
    how: 'Pick a book and go to the very last page.',
    ...findABook,
  },
  words: {
    friend: 'hazel',
    title: (count) => `Learn ${count} new words`,
    how: 'Tap a word in a book and save it with the star. Then find it again in a book.',
    ...findABook,
  },
  kind: {
    friend: 'mochi',
    title: () => 'Try a new kind of book',
    how: 'Pick a book from a shelf you have not read yet.',
    ...findABook,
  },
  aloud: {
    friend: 'rory',
    title: () => 'Read a book out loud',
    ...readOutLoud,
  },
  story: {
    friend: 'cheddar',
    title: () => 'Make your own story',
    how: 'Tell Lumi your idea.',
    go: '✨ Make a story',
    href: '/make',
  },
  aloudBooks: {
    friend: 'barnaby',
    title: (count) =>
      count === 1 ? 'Read your first book out loud' : `Read ${count} books out loud`,
    ...readOutLoud,
  },
  animals: {
    friend: 'stretch',
    title: (count) => `Read ${count} animal books`,
    how: 'Pick books with animals in them.',
    ...findABook,
  },
};

export interface GoalTab {
  readonly name: string;
  readonly hello: string;
  readonly line: string;
  readonly goals: readonly GoalId[];
}

export const goalTabs: readonly GoalTab[] = [
  {
    name: 'First day',
    hello: 'Welcome!',
    line: 'Do these two and win two presents.',
    goals: ['character', 'firstBook'],
  },
  {
    name: 'This week',
    hello: 'Pick a goal.',
    line: 'It waits for you if you stop.',
    goals: ['words', 'kind', 'aloud'],
  },
  {
    name: 'Big goals',
    hello: 'These are big!',
    line: 'Do a little at a time.',
    goals: ['story', 'aloudBooks', 'animals'],
  },
];

/** A goal as it stands now. */
export interface GoalNow {
  readonly goal: GoalId;
  readonly title: string;
  readonly at: number;
  readonly of: number;
  readonly done: boolean;
  readonly gives: 'star' | 'present';
}

const isSmall = (goal: GoalId): goal is SmallGoal => Object.hasOwn(smallGoals, goal);

/** A goal as it stands. With no `presents` left to win, a big one gives a star. */
export function goalNow(now: GoalValues, goal: GoalId, week: string, presents = true): GoalNow {
  if (isSmall(goal)) {
    const of = smallGoals[goal];
    const done = doneThisWeek(now, goal, week);
    const at = done ? of : Math.min(of, now.small[goal]?.at ?? 0);
    return { goal, title: goalInfo[goal].title(of), at, of, done, gives: 'star' };
  }
  const steps: readonly number[] = bigGoals[goal satisfies BigGoal];
  const given = now.given[goal] ?? 0;
  const done = given >= steps.length;
  const of = steps[Math.min(given, steps.length - 1)]!;
  const at = Math.min(of, now.big[goal] ?? 0);
  return {
    goal,
    title: goalInfo[goal].title(of),
    at,
    of,
    done,
    gives: done || presents ? 'present' : 'star',
  };
}

/** The goal to go for: the one the child picked while it is still open, else the first open one. */
export function nextGoal(
  list: readonly GoalNow[],
  picked: GoalId | undefined,
): GoalNow | undefined {
  const open = list.filter(({ done }) => !done);
  return open.find(({ goal }) => goal === picked) ?? open[0];
}

/** Every goal as it stands, in the order they come. */
export const goalsNow = (now: GoalValues, week: string): readonly GoalNow[] =>
  goalTabs.flatMap((tab) => tab.goals.map((goal) => goalNow(now, goal, week)));

/** A goal just reached, at that step: a big goal may be on its next one already. */
const goalWon = ({ goal, gave, of }: GoalReached): GoalNow => ({
  goal,
  title: goalInfo[goal].title(of),
  at: of,
  of,
  done: true,
  gives: gave,
});

/** How many goals a child sees at once. */
const shown = 3;

/**
 * The goals to show now: the one to go for and those after it, or the last ones
 * once all are reached. A goal just reached stands before them until it is
 * checked off, and takes one's place.
 */
export function goalRows(
  now: GoalValues,
  week: string,
): { readonly won: GoalNow | undefined; readonly rows: readonly GoalNow[] } {
  const all = goalsNow(now, week);
  const open = all.filter(({ done }) => !done);
  const next = nextGoal(open, now.picked);
  const [reached] = now.toCheer;
  const room = reached ? shown - 1 : shown;
  const rows = next
    ? [next, ...open.filter(({ goal }) => goal !== next.goal)].slice(0, room)
    : all.filter(({ goal }) => goal !== reached?.goal).slice(-room);
  return { won: reached && goalWon(reached), rows };
}
