import { describe, expect, it } from '@jest/globals';

import { echoBits, echoTurnMs } from './echo';

const few = (text: string) => echoBits(text, 'few').map((bit) => bit.say);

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

  it('reads word by word without the marks around a word', () => {
    expect(echoBits('“Hmm,” said brand-new Zoë.', 'one').map((bit) => bit.say)).toEqual([
      'Hmm',
      'said',
      'brand-new',
      'Zoë',
    ]);
  });

  it('knows which words on the page each bit is, and skips a mark alone', () => {
    expect(echoBits('Up — up!', 'one')).toEqual([
      { say: 'Up', from: 0, to: 1 },
      { say: 'up', from: 2, to: 3 },
    ]);
  });

  it('cuts at the same places whatever the name is', () => {
    const cuts = (name: string) =>
      echoBits(`At the garden wall little ${name} waved to the moon.`, 'few').map((bit) => bit.to);
    expect(cuts('Will')).toEqual(cuts('Mia'));
  });

  it('covers a long sentence with no commas, a few words at a time', () => {
    const text = 'At the bottom of a garden someone in pajamas was sitting on the back step.';
    const bits = echoBits(text, 'few');
    expect(bits.map((bit) => bit.say).join(' ')).toBe(text);
    expect(Math.max(...bits.map((bit) => bit.to - bit.from))).toBeLessThanOrEqual(6);
  });
});

it('gives more time for more words, and when asked for longer', () => {
  const [bit] = echoBits('The moon finds her.', 'few');
  const [word] = echoBits('The', 'one');
  expect(echoTurnMs(bit!, 'normal')).toBeGreaterThan(echoTurnMs(word!, 'normal'));
  expect(echoTurnMs(bit!, 'longer')).toBeGreaterThan(echoTurnMs(bit!, 'normal'));
});
