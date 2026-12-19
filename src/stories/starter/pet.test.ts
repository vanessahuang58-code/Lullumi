import { describe, expect, it } from '@jest/globals';

import { storyPet, withPet } from './pet';

const nova = storyPet({ name: 'Nova', kind: 'cat' });
const moths = storyPet({ name: 'The Moonmoths', kind: 'moths' });
const lumi = storyPet({ name: 'Lumi', kind: 'fox' });

describe('storyPet', () => {
  it('fits one friend or many', () => {
    expect(nova).toEqual({
      name: 'Nova',
      Name: 'Nova',
      owner: 'Nova’s',
      move: 'Nova pads along on soft, quiet paws',
    });
    expect(moths).toEqual({
      name: 'the Moonmoths',
      Name: 'The Moonmoths',
      owner: 'the Moonmoths’',
      move: 'the Moonmoths flutter along, wings glowing',
    });
  });
});

describe('withPet', () => {
  const page =
    'The bus lands. [[{pet:move}, right behind {name}.]] Everyone cheers for {pet’s} hat.';

  it('fills in the pet that came along', () => {
    expect(withPet(page, nova)).toBe(
      'The bus lands. Nova pads along on soft, quiet paws, right behind {name}. Everyone cheers for Nova’s hat.',
    );
    expect(withPet('{Pet} and {name} wave. Hi, {pet}!', moths)).toBe(
      'The Moonmoths and {name} wave. Hi, the Moonmoths!',
    );
  });

  it('reads as written without the pet', () => {
    expect(withPet('[[{Pet} yawns.]] The bus lands. [[Hi, {pet}!]]', undefined)).toBe(
      'The bus lands.',
    );
  });

  it('lets the stand-in friend tag along when the pet stays home', () => {
    expect(withPet('{Pet} rolls in the crumbs.', undefined, lumi)).toBe(
      'Lumi rolls in the crumbs.',
    );
    expect(withPet('{Pet} rolls in the crumbs.', nova, lumi)).toBe('Nova rolls in the crumbs.');
  });
});
