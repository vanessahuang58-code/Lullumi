import { describe, expect, it } from '@jest/globals';

import { withArticle } from './template';

describe('withArticle', () => {
  it('gives one thing its a or an, and many things none', () => {
    expect(withArticle('kite')).toBe('a kite');
    expect(withArticle('owl')).toBe('an owl');
    expect(withArticle('magnetic tiles')).toBe('magnetic tiles');
    expect(withArticle('the moon')).toBe('the moon');
    expect(withArticle('oasis')).toBe('an oasis');
    expect(withArticle('lens')).toBe('a lens');
    expect(withArticle('canvas')).toBe('a canvas');
    for (const many of ['pandas', 'dolphins', 'pajamas', 'tacos', 'mittens', 'maracas']) {
      expect(withArticle(many)).toBe(many);
    }
  });
});
