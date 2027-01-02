import { readdirSync, readFileSync } from 'node:fs';

import { describe, expect, it } from '@jest/globals';

import {
  hintWithWord,
  lineFile,
  listedAs,
  nightStep,
  partsFor,
  sentences,
  type Pieces,
  type Recorded,
} from './recorded';

const linesOf = (lines: Readonly<Record<string, Pieces>>) => new Map(Object.entries(lines));

const recorded: Recorded = {
  lines: linesOf({
    'Mabel has the hiccups!': ['a1'],
    '“Hold your breath!”': ['b1'],
    'Lucky nods.': ['b2'],
    'With {name}, Mabel laughs.': ['f1', '{name}', 0.15, 'f2'],
    'The boat floats up to {name}.': ['c1', 0.2, '{name}.'],
    'Above {name}’s town, the stars jiggle.': ['d1', 0.02, '{name}’s', 0.02, 'd2'],
  }),
  names: ['Emma', 'Noah', 'Ava'],
  namesPerFile: 2,
};

describe('sentences', () => {
  it('splits after . ! ? and …, and after a closing quote that follows one', () => {
    expect(sentences('“Hold your breath!” Lucky nods. One, two… HIC! Oh?')).toEqual([
      '“Hold your breath!”',
      'Lucky nods.',
      'One, two…',
      'HIC!',
      'Oh?',
    ]);
  });

  it('takes the line breaks of a poem as spaces', () => {
    expect(sentences('The moon is low,\nthe owls are slow.\n\nHush.')).toEqual([
      'The moon is low, the owls are slow.',
      'Hush.',
    ]);
  });

  it('keeps who says it, and titles, in the sentence', () => {
    expect(sentences('“Hold your breath!” calls the keeper. Excuse me, Mr. Giant. Hi!')).toEqual([
      '“Hold your breath!” calls the keeper.',
      'Excuse me, Mr. Giant.',
      'Hi!',
    ]);
  });
});

describe('a word said on its own', () => {
  const words: Recorded = { ...recorded, lines: linesOf({ jars: ['j1'], 'it’s': ['i1'] }) };
  it.each([
    ['Jars', 'j1.mp3'],
    ["It's", 'i1.mp3'],
    ['Noah', 'names/0-end.json'],
    ['Noah’s', 'names/0-s.json'],
  ])('finds how %s was recorded', (word, file) => {
    expect(
      partsFor(words, word, 'Noah').map((part) => part.clips?.map((clip) => clip.file)),
    ).toEqual([[file]]);
  });

  it('leaves words with no recording to the device', () => {
    // Each file of the list ends with an empty entry, which is no recording.
    const none: Recorded = { ...recorded, lines: linesOf({ '': [] }) };
    expect(partsFor(none, 'Jars break.', '')).toEqual([{ words: 'Jars break.' }]);
    expect(partsFor(none, 'Constructor', '')).toEqual([{ words: 'Constructor' }]);
  });

  it('ends a word game’s hint with the recording of the word', () => {
    const hints: Recorded = {
      ...recorded,
      lines: linesOf({ 'That one says:': ['h1'], jars: ['j1'], 'Listen again!': ['l1'] }),
    };
    const [part, ...more] = partsFor(hints, 'That one says “jars”. Listen again!', '');
    expect(more).toEqual([]);
    expect(part?.clips?.map(({ file, pause }) => [file, pause])).toEqual([
      ['h1.mp3', 0],
      ['j1.mp3', 0.2],
      ['l1.mp3', 0.55],
    ]);
    // A word that is also the child's name is said, and fetched, as the name.
    const names = { ...hints, names: ['Hope'], namesPerFile: 10 };
    const [named] = partsFor(names, 'That one says “Hope”.', 'Hope');
    expect(named?.clips?.map(({ key }) => key)).toEqual([
      undefined,
      expect.stringMatching(/^hope/),
    ]);
    expect(hintWithWord('That one says “jars”.')).toEqual(['That one says:', 'jars']);
    expect(hintWithWord('Luna whispers “jars”.')).toBeUndefined();
    expect(partsFor(hints, 'That one says “moon”.', '')).toEqual([
      { words: 'That one says “moon”.' },
    ]);
  });

  it('looks in the files that hold it', () => {
    expect(listedAs('Jars')).toEqual(['Jars', 'jars']);
    expect(listedAs('Jars break.')).toEqual(['Jars break.']);
  });
});

describe('lineFile', () => {
  it('finds every recorded sentence in the file record.py put it in', () => {
    const folder = 'public/narration/lines';
    const files = readdirSync(folder);
    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      const lines = JSON.parse(readFileSync(`${folder}/${file}`, 'utf8')) as object;
      const sentences = Object.keys(lines).filter((sentence) => sentence !== '');
      expect(sentences.filter((sentence) => lineFile(sentence) !== `lines/${file}`)).toEqual([]);
    }
  });
});

it('tells the child from a friend with the same name in one sentence', () => {
  const said = 'How should Luna wake {name}?';
  const shared = { lines: new Map([[said, ['ask']]]), names: ['Luna'], namesPerFile: 1 };
  expect(partsFor(shared, 'How should Luna wake Luna?', 'Luna')).toEqual([
    { words: 'How should Luna wake Luna?', clips: [{ file: 'ask.mp3', pause: 0 }] },
  ]);
  expect(partsFor(shared, 'How should Luna wake Mia?', 'Mia')[0]?.clips).toHaveLength(1);
});

/** The recordings, for words that have them all, with no part left to the device. */
const clipsFor = (...args: Parameters<typeof partsFor>) => {
  const [part, ...more] = partsFor(...args);
  if (part?.clips === undefined || more.length > 0) throw new Error('Not all recorded');
  return part.clips;
};

/** The recordings in order: each one's file, and which one of a file of names. */
const pathsFor = (...args: Parameters<typeof partsFor>) =>
  clipsFor(...args).map(({ file, key }) => (key === undefined ? file : `${file} ${key}`));

describe('partsFor', () => {
  it('plays each recorded sentence in order', () => {
    expect(
      pathsFor(recorded, 'Mabel has the hiccups! “Hold your breath!” Lucky nods.', ''),
    ).toEqual(['a1.mp3', 'b1.mp3', 'b2.mp3']);
  });

  it('puts the recorded name in: plain, possessive or as the last word', () => {
    expect(
      pathsFor(
        recorded,
        'The boat floats up to Emma. Above Emma’s town, the stars jiggle.',
        'Emma',
      ),
    ).toEqual(['c1.mp3', 'names/0-end.json emma-end', 'd1.mp3', 'names/0-s.json emma-s', 'd2.mp3']);
  });

  it('asks for a file of many names, never one that tells the child’s name', () => {
    expect(
      clipsFor(recorded, 'The boat floats up to Ava.', 'Ava').map((clip) => clip.file),
    ).toEqual(['c1.mp3', 'names/1-end.json']);
  });

  it('finds a name typed in another case', () => {
    expect(pathsFor(recorded, 'The boat floats up to noah.', 'noah')).toEqual([
      'c1.mp3',
      'names/0-end.json noah-end',
    ]);
  });

  it('leaves words that only contain the name alone, and matches accented names', () => {
    const more: Recorded = {
      lines: linesOf({ 'Also, {name} waved.': ['e1', '{name}', 'e2'] }),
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

  it('pauses between sentences, and where a recorded sentence does', () => {
    const text = 'Mabel has the hiccups! With Emma, Mabel laughs. The boat floats up to Emma.';
    expect(clipsFor(recorded, text, 'Emma').map((clip) => clip.pause)).toEqual([
      0, 0.55, 0, 0.15, 0.55, 0.2,
    ]);
  });

  it('finds a name typed in small letters', () => {
    const text = 'Lucky nods. With emma, Mabel laughs. The boat floats up to emma.';
    expect(pathsFor(recorded, text, 'emma')).toHaveLength(6);
    const starts: Recorded = {
      ...recorded,
      lines: linesOf({ 'Lucky nods.': ['b2'], '{name} laughs.': ['{name}', 'g1'] }),
    };
    expect(pathsFor(starts, 'Lucky nods. emma laughs.', 'emma')).toEqual([
      'b2.mp3',
      'names/0.json emma',
      'g1.mp3',
    ]);
  });

  it('leaves only the sentences with a name that was not recorded to the device', () => {
    const text =
      'Lucky nods. With Zephyrine, Mabel laughs. The boat floats up to Zephyrine. Lucky nods.';
    expect(partsFor(recorded, text, 'Zephyrine')).toEqual([
      { words: 'Lucky nods.', clips: [{ file: 'b2.mp3', pause: 0 }] },
      { words: 'With Zephyrine, Mabel laughs. The boat floats up to Zephyrine.' },
      { words: 'Lucky nods.', clips: [{ file: 'b2.mp3', pause: 0.55 }] },
    ]);
  });

  it('gets a recording named after its contents from where those are stored', () => {
    const id = '0123456789abcdef0123456789abcdef';
    const stored = { ...recorded, lines: linesOf({ 'Lucky nods.': [id] }) };
    expect(pathsFor(stored, 'Lucky nods.', '')).toEqual([
      `https://pictures.lullumi.app/voice/${id}.mp3`,
    ]);
  });

  it('says a name the way a grown-up picked, whatever its spelling', () => {
    expect(pathsFor(recorded, 'With Eyva, Mabel laughs.', 'Eyva', 'ava')).toEqual([
      'f1.mp3',
      'names/1.json ava',
      'f2.mp3',
    ]);
  });

  it('leaves it all to the device when another sentence was not recorded', () => {
    const text = 'Mabel has the hiccups! Something new.';
    expect(partsFor(recorded, text, '')).toEqual([{ words: text }]);
    expect(partsFor(recorded, '', '')).toEqual([{ words: '' }]);
  });
});

describe('nightStep', () => {
  it('settles softer and slower through the book', () => {
    expect(nightStep(0, 20)).toEqual({ rate: 1, volume: 1 });
    expect(nightStep(10, 20).volume).toBeLessThan(1);
    expect(nightStep(19, 20).rate).toBeLessThan(nightStep(10, 20).rate);
  });
});
