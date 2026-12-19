import { describe, expect, it } from '@jest/globals';

import { needsGrownUp, triesBeforeAlert, type SafetyNote } from './safetyNotes';

const note = (kind: SafetyNote['kind'], at: number): SafetyNote => ({
  at,
  kind,
  place: 'idea',
  said: 'x',
  words: ['x'],
});

describe('needsGrownUp', () => {
  it('asks for a look at once for worrying words', () => {
    expect(needsGrownUp({ notes: [note('worry', 5)], seenAt: 0 })).toBe(true);
  });

  it('asks for a look only after several tries at blocked words', () => {
    const tries = (n: number) => Array.from({ length: n }, (_, i) => note('words', i + 1));
    expect(needsGrownUp({ notes: tries(triesBeforeAlert - 1), seenAt: 0 })).toBe(false);
    expect(needsGrownUp({ notes: tries(triesBeforeAlert), seenAt: 0 })).toBe(true);
  });

  it('counts only notes since a grown-up last looked', () => {
    expect(needsGrownUp({ notes: [note('worry', 5)], seenAt: 10 })).toBe(false);
    const tries = [note('words', 11), note('words', 9), note('words', 8)];
    expect(needsGrownUp({ notes: tries, seenAt: 10 })).toBe(false);
  });
});
