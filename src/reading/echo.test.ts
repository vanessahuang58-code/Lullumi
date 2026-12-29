import { describe, expect, it } from '@jest/globals';

import { bitsToSay, echoBits, echoTurnMs } from './echo';

const few = (text: string) => echoBits(text).map((bit) => bit.say);

describe('echoBits', () => {
  it('cuts a page into a few words that belong together', () => {
    expect(few('Tansy hides in a hollow log. Peek! The moon finds her.')).toEqual([
      'Tansy hides',
      'in a hollow log.',
      'Peek!',
      'The moon finds her.',
    ]);
  });

  it('keeps short parts of a sentence together, and never joins two sentences', () => {
    expect(few('Goodnight, moon. Goodnight, Kit.')).toEqual([
      'Goodnight, moon.',
      'Goodnight, Kit.',
    ]);
  });

  it('knows which words on the page each bit is, and skips a mark alone', () => {
    expect(echoBits('Up, up! — Down.')).toEqual([
      { say: 'Up, up!', from: 0, to: 2 },
      { say: '— Down.', from: 2, to: 4 },
    ]);
    expect(echoBits('—')).toEqual([]);
  });

  it('cuts at the same places whatever the name is', () => {
    const cuts = (name: string) =>
      echoBits(`At the garden wall little ${name} waved to the moon.`).map((bit) => bit.to);
    expect(cuts('Will')).toEqual(cuts('Mia'));
  });

  it('covers a long sentence with no commas, a few words at a time', () => {
    const text = 'At the bottom of a garden someone in pajamas was sitting on the back step.';
    const bits = echoBits(text);
    expect(bits.map((bit) => bit.say).join(' ')).toBe(text);
    expect(Math.max(...bits.map((bit) => bit.to - bit.from))).toBeLessThanOrEqual(6);
  });
});

it('says a whole sentence where its little bits were not recorded', () => {
  const text = 'Tansy hides in a hollow log. The big moon finds her in the grass.';
  const bits = bitsToSay(text, new Set(['Tansy hides', 'in a hollow log.', 'The big moon']));
  expect(bits).toEqual([
    { say: 'Tansy hides', from: 0, to: 2 },
    { say: 'in a hollow log.', from: 2, to: 6 },
    { say: 'The big moon finds her in the grass.', from: 6, to: 14 },
  ]);
});

it('gives more time for more words, and when asked for longer', () => {
  const [bit] = echoBits('The moon finds her.');
  const [word] = echoBits('The');
  expect(echoTurnMs(bit!, 'normal')).toBeGreaterThan(echoTurnMs(word!, 'normal'));
  expect(echoTurnMs(bit!, 'longer')).toBeGreaterThan(echoTurnMs(bit!, 'normal'));
});
