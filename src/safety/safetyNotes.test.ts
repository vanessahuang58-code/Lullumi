import { describe, expect, it } from '@jest/globals';

import { forget } from '@/storage/device';

import {
  markSafetySeen,
  needsGrownUp,
  noteSafety,
  triesBeforeAlert,
  type SafetyNote,
} from './safetyNotes';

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

describe('noteSafety', () => {
  it('lets go of old notes by kind, keeping unseen worry notes longest', async () => {
    forget('safety-notes');
    const worry = {
      kind: 'worry',
      place: 'idea',
      said: 'my dad hits me',
      words: ['hits me'],
    } as const;
    let log = await noteSafety(worry);
    for (let i = 0; i < 120; i++) {
      log = await noteSafety({ kind: 'words', place: 'idea', said: 'gun', words: ['gun'] });
    }
    expect(log.notes.filter((n) => n.kind === 'words')).toHaveLength(100);
    expect(log.notes.at(-1)).toMatchObject({ kind: 'worry' });
    // Unseen worry notes stay past the cap.
    for (let i = 0; i < 110; i++) log = await noteSafety(worry);
    expect(log.notes.filter((n) => n.kind === 'worry')).toHaveLength(111);
    // Once a grown-up has seen them, only the newest 100 stay.
    await markSafetySeen();
    // A moment later, so the new note comes after the grown-up looked.
    await new Promise((resolve) => setTimeout(resolve, 2));
    log = await noteSafety(worry);
    expect(log.notes.filter((n) => n.kind === 'worry')).toHaveLength(100);
  });
});
