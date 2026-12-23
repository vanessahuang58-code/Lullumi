import { describe, expect, it } from '@jest/globals';

import { clipsFor, nightStep, sentences, type NarrationManifest } from './recorded';

const manifest: NarrationManifest = {
  sentences: {
    'Mabel has the hiccups!': ['a1'],
    '“Hold your breath!”': ['b1'],
    'calls the keeper.': ['b2'],
    'The boat floats up to {name}.': ['c1', '{name}', 'c2'],
    'Above {name}’s town, the stars jiggle.': ['d1', '{name}’s', 'd2'],
  },
  names: ['Emma', 'Noah'],
};

describe('sentences', () => {
  it('splits after . ! ? and …, and after a closing quote that follows one', () => {
    expect(sentences('“Hold your breath!” calls the keeper. One, two… HIC! Oh?')).toEqual([
      '“Hold your breath!”',
      'calls the keeper.',
      'One, two…',
      'HIC!',
      'Oh?',
    ]);
  });
});

describe('clipsFor', () => {
  it('plays each recorded sentence in order', () => {
    expect(
      clipsFor(manifest, 'Mabel has the hiccups! “Hold your breath!” calls the keeper.', ''),
    ).toEqual(['a1', 'b1', 'b2']);
  });

  it('puts the recorded name in, plain or possessive', () => {
    expect(
      clipsFor(
        manifest,
        'The boat floats up to Emma. Above Emma’s town, the stars jiggle.',
        'Emma',
      ),
    ).toEqual(['c1', 'names/emma', 'c2', 'd1', 'names/emma-s', 'd2']);
  });

  it('finds a name typed in another case', () => {
    expect(clipsFor(manifest, 'The boat floats up to noah.', 'noah')).toEqual([
      'c1',
      'names/noah',
      'c2',
    ]);
  });

  it('leaves words that only contain the name alone, and matches accented names', () => {
    const more: NarrationManifest = {
      sentences: { 'Also, {name} waved.': ['e1', '{name}', 'e2'] },
      names: ['Al', 'Zoe'],
    };
    expect(clipsFor(more, 'Also, Al waved.', 'Al')).toEqual(['e1', 'names/al', 'e2']);
    expect(clipsFor(more, 'Also, Zoë waved.', 'Zoë')).toEqual(['e1', 'names/zoe', 'e2']);
  });

  it('gives nothing when a name or a sentence was not recorded', () => {
    expect(clipsFor(manifest, 'The boat floats up to Zephyrine.', 'Zephyrine')).toBeUndefined();
    expect(clipsFor(manifest, 'Mabel has the hiccups! Something new.', '')).toBeUndefined();
    expect(clipsFor(manifest, '', '')).toBeUndefined();
  });
});

describe('nightStep', () => {
  it('settles softer and slower through the book', () => {
    expect(nightStep(0, 20)).toEqual({ rate: 1, volume: 1 });
    expect(nightStep(10, 20).volume).toBeLessThan(1);
    expect(nightStep(19, 20).rate).toBeLessThan(nightStep(10, 20).rate);
  });
});
