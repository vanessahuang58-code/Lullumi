import { describe, expect, it } from '@jest/globals';

import { findBlocked } from '@/safety/blockedWords';
import { isNeverCast } from '@/safety/neverCast';

import { featureWords, readDetails } from './friendDetails';
import { lookWords } from './looks';

const unicorn = { kind: 'unicorn', name: 'Pip' };

describe('what a family adds about the friend', () => {
  it.each([
    ['Oh, the unicorn is blue and has a red horn.', 'blue', ['a red horn']],
    ['She is tiny, fluffy and pink. Her tail is purple', 'tiny fluffy pink', ['a purple tail']],
    [
      'Pip is very big with sparkly wings and two green shoes',
      'big',
      ['sparkly wings', 'two green shoes'],
    ],
    ['blue and has an orange hat', undefined, ['an orange hat']],
    ['a blue unicorn', 'blue', []],
    ['purple and fluffy', 'fluffy purple', []],
    ['it wears a hat', undefined, ['a hat']],
  ])('reads "%s"', (text, look, features) => {
    expect(readDetails(text, unicorn)).toMatchObject({
      ...(look && { look }),
      features,
    });
  });

  it('takes a name only when it is a friendly one', () => {
    expect(readDetails('Her name is Rosie', unicorn).name).toBe('Rosie');
    expect(readDetails('Her name is Poison', unicorn).name).toBeUndefined();
  });

  it('leaves words about anything else for the rest of the story', () => {
    const { look, features, rest } = readDetails(
      'The unicorn has a red horn. The house is blue and a snail comes to the beach',
      unicorn,
    );
    expect(look).toBeUndefined();
    expect(features).toEqual(['a red horn']);
    expect(rest).toContain('snail comes to the beach');
    expect(rest).not.toContain('horn');
  });

  it('knows only words that are safe in a story', () => {
    for (const word of [...lookWords, ...featureWords]) {
      expect([word, findBlocked(word), isNeverCast(word)]).toEqual([word, [], false]);
    }
  });
});
