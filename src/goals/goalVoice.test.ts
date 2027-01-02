import { describe, expect, it } from '@jest/globals';

import { goalInfo, type GoalNow } from './goalInfo';
import { bigGoals, smallGoals, type GoalId } from './goals';
import { goalSound } from './goalVoice';

const counts: Readonly<Record<GoalId, readonly number[]>> = {
  ...bigGoals,
  words: [smallGoals.words],
  kind: [smallGoals.kind],
  aloud: [smallGoals.aloud],
};

describe("the goals' voice", () => {
  it.each(
    (Object.keys(counts) as GoalId[]).flatMap((goal) =>
      counts[goal].map((of) => [goalInfo[goal].title(of), goal, of] as const),
    ),
  )('has recordings of "%s"', (title, goal, of) => {
    const now: GoalNow = { goal, title, at: 0, of, done: false, gives: 'star' };
    expect(goalSound(now)).toBeDefined();
    if (Object.hasOwn(bigGoals, goal))
      expect(goalSound({ ...now, gives: 'present' })).toBeDefined();
    if (of === counts[goal].at(-1)) expect(goalSound({ ...now, done: true })).toBeDefined();
  });
});
