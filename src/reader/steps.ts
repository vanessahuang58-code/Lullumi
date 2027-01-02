import type { StarterStory } from '@/stories/starter';

/**
 * One screen of a book after its cover: a page (or two read together), a question for the child, the
 * rest-or-continue moment of a book read at night, or the ending.
 */
export type Step =
  | { readonly kind: 'page'; readonly pages: readonly number[] }
  | { readonly kind: 'choice'; readonly choice: number }
  | { readonly kind: 'rest' }
  | { readonly kind: 'end' };

/**
 * Pages a book read at night goes through before asking whether to keep going or bookmark
 * it for tomorrow; a book this long or shorter just ends.
 */
export const pagesBeforeRest = 8;

/** How a book reads: Night mode has the rest moment and asks fewer questions. */
interface StepOptions {
  /** Pause for rest-or-continue after eight pages. */
  readonly rest: boolean;
  /** How many of the book's questions the child answers; the story picks the rest. */
  readonly questions: number;
  /** Show two pages at once, wherever no question or rest comes between them. */
  readonly inPairs?: boolean;
}

/** Every step of the book, in reading order. Pages count from 0. */
export function bookSteps(
  story: StarterStory,
  { rest, questions, inPairs = false }: StepOptions,
): readonly Step[] {
  const steps: Step[] = [];
  const pageCount = story.scenes.length;
  for (let page = 0; page < pageCount; page++) {
    const before = steps.at(-1);
    if (inPairs && before?.kind === 'page' && before.pages.length === 1) {
      steps[steps.length - 1] = { kind: 'page', pages: [...before.pages, page] };
    } else {
      steps.push({ kind: 'page', pages: [page] });
    }
    const read = page + 1;
    const choice = story.choices?.findIndex((c) => c.afterPage === read) ?? -1;
    if (choice >= 0 && choice < questions) steps.push({ kind: 'choice', choice });
    if (rest && read === pagesBeforeRest && pageCount > read) {
      steps.push({ kind: 'rest' });
    }
  }
  steps.push({ kind: 'end' });
  return steps;
}

/** How many of the book's pages come before a step. */
export function pagesBefore(steps: readonly Step[], at: number): number {
  return steps
    .slice(0, at)
    .reduce((count, step) => count + (step.kind === 'page' ? step.pages.length : 0), 0);
}

/** How far into a book a child has got: answers so far, and past the rest moment or not. */
export interface Progress {
  /** The answer picked at each choice moment, by its index; -1 or missing for not yet. */
  readonly picks: readonly number[];
  readonly keptGoing: boolean;
}

/**
 * How many steps the child can reach now: every step up to and including the
 * first question still waiting for an answer.
 */
export function reachableSteps(steps: readonly Step[], { picks, keptGoing }: Progress): number {
  const waiting = steps.findIndex(
    (step) =>
      (step.kind === 'choice' && (picks[step.choice] ?? -1) < 0) ||
      (step.kind === 'rest' && !keptGoing),
  );
  return waiting < 0 ? steps.length : waiting + 1;
}

/**
 * The line a page opens with because of an answer picked just before it, if
 * the child answered a question there.
 */
export function pickedLine(
  story: StarterStory,
  page: number,
  picks: readonly number[],
): string | undefined {
  const choice = story.choices?.findIndex((c) => c.afterPage === page) ?? -1;
  if (choice < 0) return undefined;
  return story.choices?.[choice]?.options[picks[choice] ?? -1]?.line;
}

/**
 * The answers so far, with the story's own pick (the first answer) for each
 * question the child isn't asked.
 */
export function withStoryPicks(
  story: StarterStory,
  questions: number,
  picks: readonly number[],
): readonly number[] {
  return (story.choices ?? []).map((_, choice) => {
    const pick = picks[choice] ?? -1;
    return choice >= questions && pick < 0 ? 0 : pick;
  });
}
