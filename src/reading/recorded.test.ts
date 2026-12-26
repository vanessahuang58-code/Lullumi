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
  names: ['Emma', 'Noah', 'Ava'],
  namesPerFile: 2,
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

  it('reads on over the line breaks of a poem', () => {
    expect(sentences('Above the town\na whale swims by.\n\nHic!')).toEqual([
      'Above the town a whale swims by.',
      'Hic!',
    ]);
  });
});

/** The recordings in order: each one's file, and which one of a file of names. */
const pathsFor = (...args: Parameters<typeof clipsFor>) =>
  clipsFor(...args)?.map(({ file, key }) => (key === undefined ? file : `${file} ${key}`));

describe('clipsFor', () => {
  it('plays each recorded sentence in order', () => {
    expect(
      pathsFor(manifest, 'Mabel has the hiccups! “Hold your breath!” calls the keeper.', ''),
    ).toEqual(['a1.mp3', 'b1.mp3', 'b2.mp3']);
  });

  it('puts the recorded name in, plain or possessive', () => {
    expect(
      pathsFor(
        manifest,
        'The boat floats up to Emma. Above Emma’s town, the stars jiggle.',
        'Emma',
      ),
    ).toEqual(['c1.mp3', 'names/0.json emma', 'c2.mp3', 'd1.mp3', 'names/0.json emma-s', 'd2.mp3']);
  });

  it('asks for a file of many names, never one that tells the child’s name', () => {
    expect(
      clipsFor(manifest, 'The boat floats up to Ava.', 'Ava')?.map((clip) => clip.file),
    ).toEqual(['c1.mp3', 'names/1.json', 'c2.mp3']);
  });

  it('finds a name typed in another case', () => {
    expect(pathsFor(manifest, 'The boat floats up to noah.', 'noah')).toEqual([
      'c1.mp3',
      'names/0.json noah',
      'c2.mp3',
    ]);
  });

  it('leaves words that only contain the name alone, and matches accented names', () => {
    const more: NarrationManifest = {
      sentences: { 'Also, {name} waved.': ['e1', '{name}', 'e2'] },
      names: ['Al', 'Zoe'],
      namesPerFile: 2,
    };
    expect(pathsFor(more, 'Also, Al waved.', 'Al')).toEqual([
      'e1.mp3',
      'names/0.json al',
      'e2.mp3',
    ]);
    expect(pathsFor(more, 'Also, Zoë waved.', 'Zoë')).toEqual([
      'e1.mp3',
      'names/0.json zoe',
      'e2.mp3',
    ]);
  });

  it('knows which recordings run on inside a sentence', () => {
    const text = 'Mabel has the hiccups! The boat floats up to Emma.';
    expect(clipsFor(manifest, text, 'Emma')?.map((clip) => clip.joined)).toEqual([
      false,
      false,
      true,
      true,
    ]);
  });

  it('gives nothing for a word every object has', () => {
    expect(clipsFor(manifest, 'constructor', '')).toBeUndefined();
  });

  it('gives nothing when a name or a sentence was not recorded', () => {
    expect(pathsFor(manifest, 'The boat floats up to Zephyrine.', 'Zephyrine')).toBeUndefined();
    expect(pathsFor(manifest, 'Mabel has the hiccups! Something new.', '')).toBeUndefined();
    expect(pathsFor(manifest, '', '')).toBeUndefined();
  });
});

describe('nightStep', () => {
  it('settles softer and slower through the book', () => {
    expect(nightStep(0, 20)).toEqual({ rate: 1, volume: 1 });
    expect(nightStep(10, 20).volume).toBeLessThan(1);
    expect(nightStep(19, 20).rate).toBeLessThan(nightStep(10, 20).rate);
  });
});
