import { Endpoint, Entity } from '@data-client/endpoint';

import { loadSaved, save } from '@/storage/device';
import { schoolGrades, type SchoolGrade } from '@/words/grades';

/** What a family can want from Lullumi; they pick as many as fit. */
export const goals = {
  fun: { icon: '✨', label: 'Fun adventures' },
  bedtime: { icon: '🌙', label: 'Calm bedtimes' },
  reading: { icon: '📖', label: 'Learning to read' },
  words: { icon: '🔤', label: 'New words' },
  imagination: { icon: '🎨', label: 'Imagination' },
  feelings: { icon: '💛', label: 'Kindness and feelings' },
  world: { icon: '🌍', label: 'The wide world' },
  confidence: { icon: '🦁', label: 'Confidence' },
} as const;
export type Goal = keyof typeof goals;
export const goalList = Object.keys(goals) as readonly Goal[];

export const months = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

/** Birth years to pick from, youngest first: children turning 2 to 9 this year. */
export function birthYears(today: Date): number[] {
  const year = today.getFullYear();
  return Array.from({ length: 8 }, (_, i) => year - 2 - i);
}

/** How old a child born in `month` (1-12) of `year` is today, in whole years. */
export function ageOn(today: Date, month: number, year: number): number {
  const age = today.getFullYear() - year;
  return today.getMonth() + 1 < month ? age - 1 : age;
}

/**
 * The school grade a child is likely in today, from their birth month and
 * year: a child who is 5 when the school year starts in September is in
 * kindergarten. Setup offers it as a starting pick; the grown-up can change it.
 */
export function likelyGrade(
  today: Date,
  child: Pick<FamilyValues, 'birthMonth' | 'birthYear'>,
): SchoolGrade {
  // From August on, the coming school year counts.
  const schoolYear = today.getMonth() >= 7 ? today.getFullYear() : today.getFullYear() - 1;
  const age = ageOn(new Date(schoolYear, 8, 1), child.birthMonth, child.birthYear);
  const grade = schoolGrades.indexOf('K') + (age - 5);
  return schoolGrades[Math.min(Math.max(grade, 0), schoolGrades.length - 1)]!;
}

/**
 * What the grown-up tells Lullumi the first time: the child's birth month and
 * year (never the day, to keep less about them) and what the family wants
 * from the app. Asked once; kept on this device only. The child's name and
 * school grade live in the reader settings, which every book and the
 * grown-ups area share.
 */
export class FamilyProfile extends Entity {
  readonly id = 'family';
  /** 1 to 12. */
  readonly birthMonth: number = 0;
  readonly birthYear: number = 0;
  readonly goals: readonly Goal[] = [];
  /** True once the grown-up finishes setup. */
  readonly done: boolean = false;

  static override key = 'FamilyProfile';

  static override process(input: Partial<FamilyProfile>): Partial<FamilyProfile> {
    const month =
      Number.isInteger(input.birthMonth) && input.birthMonth! >= 1 && input.birthMonth! <= 12;
    return {
      id: 'family',
      birthMonth: month ? input.birthMonth : 0,
      birthYear: Number.isInteger(input.birthYear) ? input.birthYear : 0,
      goals: Array.isArray(input.goals) ? input.goals.filter((g) => Object.hasOwn(goals, g)) : [],
      done: input.done === true,
    };
  }
}

export type FamilyValues = Pick<FamilyProfile, 'birthMonth' | 'birthYear' | 'goals'>;

const profileName = 'family';

export const getFamilyProfile = new Endpoint(
  async () => ({ id: 'family', ...loadSaved<FamilyValues & { done: boolean }>(profileName) }),
  { schema: FamilyProfile, name: 'getFamilyProfile' },
);

export const saveFamilyProfile = new Endpoint(
  async (values: FamilyValues) => {
    const profile = { ...values, done: true };
    save(profileName, profile);
    return { id: 'family', ...profile };
  },
  { schema: FamilyProfile, name: 'saveFamilyProfile', sideEffect: true },
);
