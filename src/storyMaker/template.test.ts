import { describe, expect, it } from '@jest/globals';

import { decks } from './ingredients';
import { thingDecks } from './mixer';
import { readsAsMany, withArticle } from './template';

const expectedOne = [
  'abacus',
  'atlas',
  'bean bag toss',
  'bluegrass',
  'boarding pass',
  'bus',
  'chess',
  'compass',
  'double bass',
  'double-decker bus',
  'hourglass',
  'jar of fireflies',
  'magnifying glass',
  'museum of toys',
  'playing circus',
  'playing princess',
  'rainbow in a glass',
  'restaurant with menus',
  'school bus',
  'sea glass',
  'sock toss',
  'thermos',
  'water balloon toss',
];

describe('articles', () => {
  it('gives one thing its a or an', () => {
    expect(withArticle('kite')).toBe('a kite');
    expect(withArticle('owl')).toBe('an owl');
    expect(withArticle('the moon')).toBe('the moon');
  });

  it('leaves list things that come many at once bare', () => {
    for (const many of ['magnetic tiles', 'maracas', 'pajamas', 'mittens', 'binoculars']) {
      expect(readsAsMany(many)).toBe(true);
    }
    for (const one of ['kite', 'atlas', 'jar of fireflies']) expect(readsAsMany(one)).toBe(false);
  });

  it('reads every list thing ending in "s" as many, except the one-thing words checked by hand', () => {
    const things = thingDecks.flatMap((deck) => decks[deck].map((i) => i.text));
    const one = things.filter((t) => /s$/i.test(t) && !readsAsMany(t));
    // Each of these is one thing, so it keeps its a or an.
    expect([...new Set(one)].sort()).toEqual(expectedOne);
  });
});
