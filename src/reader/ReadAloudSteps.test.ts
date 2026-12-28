import { describe, expect, it } from '@jest/globals';

import { readResult } from './ReadAloudSteps';

describe('readResult', () => {
  const words = ['the', 'sparkling', 'river', 'sang'];

  it('asks again when nothing was heard', () => {
    expect(readResult(words, '  ', 'try').phase.at).toBe('ask');
  });

  it('passes a real try', () => {
    expect(readResult(words, 'the river', 'try').phase).toEqual({ at: 'passed' });
  });

  it('practises missed words, new words first, three at most', () => {
    const { heard, phase } = readResult(words, 'the', 'every');
    expect(heard).toEqual([true, false, false, false]);
    expect(phase).toEqual({ at: 'practice', words: ['sparkling', 'river', 'sang'], word: 0 });
  });
});
