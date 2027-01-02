import { describe, expect, it } from '@jest/globals';

import clouds from '@/stories/starter/collected-clouds';
import stars from '@/stories/starter/night-the-stars-fell-down';

import {
  bookSteps,
  pagesBefore,
  pagesBeforeRest,
  pickedLine,
  reachableSteps,
  withStoryPicks,
} from './steps';

const night = { rest: true, questions: Infinity };

describe('bookSteps', () => {
  it('asks each question right after its page and ends with the ending', () => {
    const steps = bookSteps(clouds, night);
    expect(steps.filter((s) => s.kind === 'page')).toHaveLength(8);
    expect(steps[2]).toEqual({ kind: 'choice', choice: 0 });
    expect(steps.at(-1)).toEqual({ kind: 'end' });
  });

  it('pauses a long book after eight pages, and only that', () => {
    const steps = bookSteps(stars, night);
    const rest = steps.findIndex((s) => s.kind === 'rest');
    expect(pagesBefore(steps, rest)).toBe(pagesBeforeRest);
    expect(bookSteps(clouds, night).some((s) => s.kind === 'rest')).toBe(false);
  });
});

describe('two pages at a time', () => {
  const pagesOf = (steps: ReturnType<typeof bookSteps>) =>
    steps.flatMap((step) => (step.kind === 'page' ? [step.pages] : []));

  it('puts every page in one pair, in order, and none across a question or the rest', () => {
    const steps = bookSteps(stars, { ...night, inPairs: true });
    const pages = pagesOf(steps);
    expect(pages.flat()).toEqual(stars.scenes.map((_, page) => page));
    expect(pages.some((pair) => pair.length === 2)).toBe(true);
    for (const { afterPage } of [...stars.choices!, { afterPage: pagesBeforeRest }]) {
      expect(pages.some((pair) => pair[0] === afterPage)).toBe(true);
    }
  });

  it('counts the pages before a step, not the turns', () => {
    const steps = bookSteps(clouds, { rest: false, questions: 0, inPairs: true });
    expect(pagesOf(steps)).toHaveLength(4);
    expect(pagesBefore(steps, 2)).toBe(4);
    expect(pagesBefore(steps, steps.length)).toBe(8);
  });
});

describe('reachableSteps', () => {
  const steps = bookSteps(stars, night);

  it('stops at the first question until it is answered', () => {
    expect(reachableSteps(steps, { picks: [], keptGoing: false })).toBe(3);
    expect(reachableSteps(steps, { picks: [1], keptGoing: false })).toBe(
      steps.findIndex((s) => s.kind === 'choice' && s.choice === 1) + 1,
    );
  });

  it('stops at the rest moment until the child keeps going', () => {
    const rest = steps.findIndex((s) => s.kind === 'rest');
    expect(reachableSteps(steps, { picks: [0, 1], keptGoing: false })).toBe(rest + 1);
    expect(reachableSteps(steps, { picks: [0, 1], keptGoing: true })).toBe(steps.length);
  });
});

describe('pickedLine', () => {
  it('opens the page after a question with the picked answer', () => {
    expect(pickedLine(stars, 2, [1])).toBe(stars.choices![0]!.options[1].line);
  });

  it('adds nothing before an answer, or where no question was asked', () => {
    expect(pickedLine(stars, 2, [])).toBeUndefined();
    expect(pickedLine(stars, 3, [1])).toBeUndefined();
  });
});

describe('Night mode steps', () => {
  it('asks only the questions a grown-up allows, and the story picks the rest', () => {
    const one = bookSteps(clouds, { rest: false, questions: 1 });
    expect(one.filter((s) => s.kind === 'choice')).toEqual([{ kind: 'choice', choice: 0 }]);
    expect(bookSteps(clouds, { rest: false, questions: 0 }).some((s) => s.kind === 'choice')).toBe(
      false,
    );
    expect(withStoryPicks(clouds, 1, [1])).toEqual([1, 0]);
    expect(withStoryPicks(clouds, 0, [])).toEqual([0, 0]);
    expect(withStoryPicks(clouds, Infinity, [])).toEqual([-1, -1]);
  });

  it('rests only when asked to', () => {
    expect(
      bookSteps(stars, { rest: false, questions: Infinity }).some((s) => s.kind === 'rest'),
    ).toBe(false);
    expect(
      bookSteps(clouds, { rest: true, questions: Infinity }).some((s) => s.kind === 'rest'),
    ).toBe(false);
  });
});
