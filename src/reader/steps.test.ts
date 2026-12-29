import { describe, expect, it } from '@jest/globals';

import clouds from '@/stories/starter/collected-clouds';
import stars from '@/stories/starter/night-the-stars-fell-down';

import { bookSteps, pagesBeforeRest, pickedLine, reachableSteps, resumeStep } from './steps';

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

describe('resumeStep', () => {
  it('reopens a bedtime book where it was saved, unless the place is gone', () => {
    const steps = bookSteps(stars);
    expect(resumeStep(steps, 11)).toBe(11);
    expect(resumeStep(steps, steps.length)).toBe(0);
    expect(resumeStep(bookSteps({ ...stars, mood: 'daytime' }), 11)).toBe(0);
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
