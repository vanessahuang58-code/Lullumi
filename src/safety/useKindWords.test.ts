import { describe, expect, it } from '@jest/globals';

import { typeInto, type Typed } from './useKindWords';

/** Types `text` one letter at a time, as a child does. */
function typeOut(text: string): Typed {
  let typed: Typed = { shown: '', heard: '' };
  for (const letter of text) {
    typed = typeInto(typed, typed.shown + letter, { finished: false }).typed;
  }
  return typeInto(typed, typed.shown, { finished: true }).typed;
}

describe('typeInto', () => {
  it('takes blocked words out of the box but still hears them', () => {
    expect(typeOut('i want to kill myself')).toEqual({
      shown: 'i want to myself',
      heard: 'i want to kill myself',
    });
  });

  it('says what it took out', () => {
    const { removed } = typeInto({ shown: 'a ', heard: 'a ' }, 'a gun ', { finished: false });
    expect(removed).toEqual(['gun']);
  });

  it('starts hearing again from the box when the child edits earlier words', () => {
    const before = { shown: 'a dragon', heard: 'a stupid dragon' };
    expect(typeInto(before, 'the dragon', { finished: true }).typed.heard).toBe('the dragon');
  });
});
