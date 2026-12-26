import { Endpoint, Entity } from '@data-client/endpoint';

import { getReaderSettings, ReaderSettings } from '@/reader/settings';
import { loadSaved, save } from '@/storage/device';

import { schoolGrades } from '@/words/grades';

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

/** The arcade as saved, at the child's school grade until another one is picked in it. */
export const getArcade = new Endpoint(
  async () => {
    const { grade } = ReaderSettings.process(await getReaderSettings());
    return {
      id: 'arcade',
      // Preschool plays the kindergarten games.
      grade: Math.max(0, schoolGrades.indexOf(grade ?? 'K') - 1),
      ...loadSaved<Partial<SavedArcade>>(savedName),
    };
  },
  { schema: Arcade, name: 'getArcade' },
);

export const saveArcade = new Endpoint(
  async (arcade: SavedArcade) => {
    save(savedName, arcade);
    return { id: 'arcade', ...arcade };
  },
  { schema: Arcade, name: 'saveArcade', sideEffect: true },
);
