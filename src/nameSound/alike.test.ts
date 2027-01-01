import { describe, expect, it } from '@jest/globals';

import { closestNames, soundDistance } from './alike';

const recorded = {
  mia: 'M IY AH',
  mya: 'M AY AH',
  maya: 'M AY AH',
  leah: 'L IY AH',
  noah: 'N OW AH',
};
const heard = (sounds: string) => sounds.split(' ');

describe('soundDistance', () => {
  it('is 0 for the same sounds and grows as they differ', () => {
    const mia = heard('M IY AH');
    expect(soundDistance(mia, mia)).toBe(0);
    expect(soundDistance(mia, heard('N IY AH'))).toBeLessThan(soundDistance(mia, heard('B OW B')));
  });
});

describe('closestNames', () => {
  it('goes by how the name was said, not only how it is spelled', () => {
    expect(closestNames(heard('M AY AH'), 'mia', recorded, 5)[0]).toBe('mya');
    expect(closestNames(heard('M IY AH'), 'mya', recorded, 5)[0]).toBe('mia');
  });

  it('lets the spelling settle a sound that was hard to hear', () => {
    expect(closestNames(heard('N IY AH'), 'mia', recorded, 1)).toEqual(['mia']);
  });

  it('offers each way to say a name once, and no more than asked for', () => {
    const names = closestNames(heard('M AY AH'), 'maya', recorded, 5);
    expect(names).toContain('maya');
    expect(names).not.toContain('mya');
    expect(closestNames(heard('M AY AH'), 'maya', recorded, 2)).toHaveLength(2);
  });
});
