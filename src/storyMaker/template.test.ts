import { describe, expect, it } from '@jest/globals';

import { aThing, withArticle } from './template';

describe('articles', () => {
  it('gives one thing its a or an', () => {
    expect(withArticle('kite')).toBe('a kite');
    expect(withArticle('owl')).toBe('an owl');
    expect(withArticle('the moon')).toBe('the moon');
  });

  it('leaves things that come many at once bare, but not one-thing s-words', () => {
    for (const many of ['magnetic tiles', 'maracas', 'pajamas', 'mittens', 'binoculars']) {
      expect(aThing(many)).toBe(many);
    }
    expect(aThing('kite')).toBe('a kite');
    expect(aThing('atlas')).toBe('an atlas');
    expect(aThing('thermos')).toBe('a thermos');
    expect(aThing('compass')).toBe('a compass');
    expect(aThing('octopus')).toBe('an octopus');
  });
});
