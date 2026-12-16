import { Endpoint, Entity } from '@data-client/endpoint';

import { loadSaved, save } from '@/storage/device';

import { grades, type Grade } from './content';

/** The child's arcade: the grade the games are set to and the stars earned in them. */
export class Arcade extends Entity {
  readonly id = 'arcade';
  readonly grade: Grade = 0;
  readonly stars: number = 0;

  static override key = 'Arcade';

  /** Keeps only values this version of the app understands. */
  static override process(input: Partial<Arcade>): Partial<Arcade> {
    return {
      id: 'arcade',
      grade: grades.includes(input.grade as Grade) ? input.grade : 0,
      stars: Number.isInteger(input.stars) && (input.stars ?? 0) >= 0 ? input.stars : 0,
    };
  }
}

const savedName = 'arcade';

interface SavedArcade {
  readonly grade: Grade;
  readonly stars: number;
}

export const getArcade = new Endpoint(
  async () => ({ id: 'arcade', ...loadSaved<Partial<SavedArcade>>(savedName) }),
  { schema: Arcade, name: 'getArcade' },
);

export const saveArcade = new Endpoint(
  async (arcade: SavedArcade) => {
    save(savedName, arcade);
    return { id: 'arcade', ...arcade };
  },
  { schema: Arcade, name: 'saveArcade', sideEffect: true },
);
