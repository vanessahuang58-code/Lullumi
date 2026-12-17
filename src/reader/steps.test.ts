import { describe, expect, it } from '@jest/globals';

import { books } from './books';
import { bookSteps, pagesBeforeRest, pickedLine, reachableSteps } from './steps';

const stars = books.find((b) => b.story.id === 'night-the-stars-fell-down')!.story;
const clouds = books.find((b) => b.story.id === 'collected-clouds')!.story;

describe('books', () => {
  it.each(books.map((b) => [b.story.title, b] as const))(
    '%s has a picture for every page',
    (_, book) => {
      expect(book.pictures).toHaveLength(book.story.scenes.length);
    },
  );
});

describe('bookSteps', () => {
  it('asks each question right after its page and ends with the ending', () => {
    const steps = bookSteps(clouds);
    expect(steps.filter((s) => s.kind === 'page')).toHaveLength(8);
    expect(steps[2]).toEqual({ kind: 'choice', choice: 0 });
    expect(steps.at(-1)).toEqual({ kind: 'end' });
  });

  it('pauses a long bedtime book after eight pages, and only that', () => {
    const steps = bookSteps(stars);
    const rest = steps.findIndex((s) => s.kind === 'rest');
    const pagesBefore = steps.slice(0, rest).filter((s) => s.kind === 'page').length;
    expect(pagesBefore).toBe(pagesBeforeRest);
    expect(bookSteps(clouds).some((s) => s.kind === 'rest')).toBe(false);
  });
});

describe('reachableSteps', () => {
  const steps = bookSteps(stars);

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
