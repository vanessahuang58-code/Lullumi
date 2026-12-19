import { Endpoint, Entity } from '@data-client/endpoint';

import { loadSaved, save } from '@/storage/device';
import { ageGroups } from '@/stories/starter/reading';
import type { AgeGroup } from '@/stories/starter/types';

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

/** The oldest age in each story age group. */
const oldestIn: Readonly<Record<AgeGroup, number>> = { '2-3': 3, '4-5': 5, '6-7': 7, '8-9': 9 };

/** The story age group for a child's age. */
export function ageGroupFor(age: number): AgeGroup {
  // `ageGroups` runs youngest first, so the first group old enough is the child's.
  return ageGroups.find((g) => age <= oldestIn[g]) ?? ageGroups.at(-1)!;
}

/** The story age group for a child, from their birth month and year. */
export function ageGroupOn(
  today: Date,
  child: Pick<FamilyValues, 'birthMonth' | 'birthYear'>,
): AgeGroup {
  return ageGroupFor(ageOn(today, child.birthMonth, child.birthYear));
}

/**
 * The version of Lullumi's privacy promise a grown-up agrees to on the consent
 * step. Raise it when the promise changes, so families are asked again.
 */
export const promiseVersion = '2026-12-19';

/**
 * What the grown-up tells Lullumi the first time: the child's first name,
 * birth month and year (never the day, to keep less about them), and what the
 * family wants from the app. Asked once; kept on this device only. The
 * reader keeps its own copy of the name and age group, which a grown-up can
 * change later in the book settings.
 */
export class FamilyProfile extends Entity {
  readonly id = 'family';
  readonly name: string = '';
  /** 1 to 12. */
  readonly birthMonth: number = 0;
  readonly birthYear: number = 0;
  readonly goals: readonly Goal[] = [];
  /**
   * When the grown-up said they are the child's parent or guardian and agreed
   * to the privacy promise (an ISO time), and which version; '' until then.
   * Kids'-privacy law (COPPA) asks us to keep this record.
   */
  readonly consentedAt: string = '';
  readonly consentVersion: string = '';
  /** True once the grown-up finishes setup. */
  readonly done: boolean = false;

  static override key = 'FamilyProfile';

  static override process(input: Partial<FamilyProfile>): Partial<FamilyProfile> {
    const month =
      Number.isInteger(input.birthMonth) && input.birthMonth! >= 1 && input.birthMonth! <= 12;
    const consented =
      typeof input.consentedAt === 'string' &&
      typeof input.consentVersion === 'string' &&
      input.consentVersion !== '' &&
      !Number.isNaN(Date.parse(input.consentedAt));
    return {
      id: 'family',
      name: typeof input.name === 'string' ? input.name : '',
      birthMonth: month ? input.birthMonth : 0,
      birthYear: Number.isInteger(input.birthYear) ? input.birthYear : 0,
      goals: Array.isArray(input.goals) ? input.goals.filter((g) => Object.hasOwn(goals, g)) : [],
      // A consent needs a real time and a version; without both, drop it so setup asks again.
      ...(consented
        ? { consentedAt: input.consentedAt, consentVersion: input.consentVersion }
        : { consentedAt: '', consentVersion: '' }),
      done: input.done === true,
    };
  }
}

export type FamilyValues = Pick<
  FamilyProfile,
  'name' | 'birthMonth' | 'birthYear' | 'goals' | 'consentedAt' | 'consentVersion'
>;

/** Whether the grown-up has agreed to the current privacy promise. */
export function agreedToPromise(family: Pick<FamilyValues, 'consentVersion'>): boolean {
  return family.consentVersion === promiseVersion;
}

/**
 * The family's answers once the grown-up agrees to the current promise. An
 * OK already given to this version keeps its first time, so the record says
 * when the parent first agreed.
 */
export function withConsent<T extends FamilyValues>(family: T, now: Date): T {
  if (agreedToPromise(family) && family.consentedAt !== '') return family;
  return { ...family, consentedAt: now.toISOString(), consentVersion: promiseVersion };
}

/**
 * Whether the welcome steps still need the grown-up: setup was never
 * finished, or they haven't agreed to the current version of the promise.
 */
export function needsSetup(family: Pick<FamilyProfile, 'done' | 'consentVersion'>): boolean {
  return !family.done || !agreedToPromise(family);
}

const profileName = 'family';

export const getFamilyProfile = new Endpoint(
  async () => ({ id: 'family', ...loadSaved<FamilyValues & { done: boolean }>(profileName) }),
  { schema: FamilyProfile, name: 'getFamilyProfile' },
);

export const saveFamilyProfile = new Endpoint(
  async (values: FamilyValues) => {
    const profile = { ...values, name: values.name.trim(), done: true };
    save(profileName, profile);
    return { id: 'family', ...profile };
  },
  { schema: FamilyProfile, name: 'saveFamilyProfile', sideEffect: true },
);
