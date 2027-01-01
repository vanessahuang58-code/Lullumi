import { beforeEach, describe, expect, it, jest } from '@jest/globals';

import type { Plan } from '@/account/plan';
import { forget, save } from '@/storage/device';

import { addToy, getToyBox, holdToy, removeToy, type ToyValues } from './toy';

let mockPlan: Plan = 'free';
jest.mock('@/account/plan', () => ({ currentPlan: () => mockPlan }));

const toy = (name: string): ToyValues => ({
  name,
  picture: `data:image/webp;base64,${name}`,
  width: 200,
  height: 300,
  hold: [0.1, 0.4],
});
const add = async (...names: string[]) => {
  for (const name of names) await addToy(toy(name));
};
const box = async () => {
  const { toys, held } = await getToyBox();
  return { names: toys.map((t) => t.name), held: toys[held]?.name };
};

beforeEach(() => {
  forget('favorite-toys');
  mockPlan = 'free';
});

describe('favorite toys', () => {
  it('starts with none', async () => {
    expect((await getToyBox()).toys).toEqual([]);
  });

  it('is one toy for free: a new one takes the place of the old', async () => {
    await add('Bear', 'Bunny');
    expect(await box()).toEqual({ names: ['Bunny'], held: 'Bunny' });
  });

  it('is four toys when paid: a fifth takes the place of the one carried', async () => {
    mockPlan = 'paid';
    await add('Bear', 'Bunny', 'Car', 'Duck');
    expect(await box()).toEqual({ names: ['Bear', 'Bunny', 'Car', 'Duck'], held: 'Duck' });
    await holdToy(1);
    await add('Plane');
    expect(await box()).toEqual({ names: ['Bear', 'Plane', 'Car', 'Duck'], held: 'Plane' });
  });

  it('takes only the carried toy away', async () => {
    mockPlan = 'paid';
    await add('Bear', 'Bunny');
    await removeToy();
    expect(await box()).toEqual({ names: ['Bear'], held: 'Bear' });
  });

  it('never shows a saved picture from somewhere else', async () => {
    save('favorite-toys', {
      toys: [{ ...toy('Bear'), picture: 'https://example.com/bear.png' }],
      held: 0,
    });
    expect((await getToyBox()).toys).toEqual([]);
  });
});
