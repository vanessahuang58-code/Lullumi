import { Endpoint, Entity } from '@data-client/endpoint';

import { ageOn, FamilyProfile, getFamilyProfile } from '@/family/profile';
import { loadSaved, save } from '@/storage/device';

import { hoursRange, usualHours, usualHoursAt, type DayHours } from './time';

/** Day or Night, as a grown-up set it: Auto follows the clock. */
export type ModeChoice = 'auto' | 'day' | 'night';
export const modeChoices: readonly ModeChoice[] = ['auto', 'day', 'night'];

/**
 * How much a child does in Night mode: only listen (pages turn by themselves
 * and the story picks its own path), one gentle choice, or every choice.
 */
export type NightInteraction = 'listen' | 'little' | 'full';
export const nightInteractions: readonly NightInteraction[] = ['listen', 'little', 'full'];

/** The fewest and most stories a grown-up can allow in one night. */
export const storiesPerNightRange = { min: 1, max: 6 } as const;

/** How many books a child can leave partway before finishing one; null for no limit. */
export const unfinishedBooksChoices: readonly (number | null)[] = [1, 2, 3, null];

/** The grown-up's Day and Night settings: set once, used everywhere. */
export class ModeSettings extends Entity {
  readonly id = 'modes';
  readonly choice: ModeChoice = 'auto';
  /** When Auto turns to Night, and back to Day. */
  readonly nightFrom: number = usualHours.nightFrom;
  readonly dayFrom: number = usualHours.dayFrom;
  /** When Friday and Saturday nights start, or null for the same as other nights. */
  readonly weekendNightFrom: number | null = null;
  readonly nightInteraction: NightInteraction = 'little';
  /** Night stories a child can finish before the stories go to sleep. */
  readonly storiesPerNight: number = 3;
  /** Background music: lullabies at night, playful tunes by day. */
  readonly music: boolean = true;
  /** At night the screen fades dark for the last page while the voice keeps reading. */
  readonly lightsOff: boolean = true;
  /** At night a warm filter over the screen takes out much of its blue light. */
  readonly warmLight: boolean = false;
  /** Offer the Night Shift helper when switching to Night. */
  readonly askNightShift: boolean = true;
  /** Near the night's last story, ask twice "Are you tired yet?"; the child can say no. */
  readonly sleepyNudges: boolean = true;

  /** By day the narrator reads each page as it opens; at night it always does. */
  readonly readByDay: boolean = true;
  /** Books a child can leave partway before one must be finished to open another. */
  readonly unfinishedBooks: number | null = 2;

  static override key = 'ModeSettings';

  /** Every save holds all the settings, so one a grown-up cleared goes away instead of coming back. */
  static override merge(_before: unknown, now: unknown) {
    return now;
  }

  /** Drops saved values this version of the app doesn't know. */
  static override process(input: Partial<ModeSettings>): Partial<ModeSettings> {
    const perNight = input.storiesPerNight;
    const hour = (key: keyof DayHours, range: keyof typeof hoursRange) => {
      const at = input[key];
      const { min, max } = hoursRange[range];
      return typeof at === 'number' && at >= min && at <= max ? { [key]: at } : undefined;
    };
    return {
      id: 'modes',
      ...hour('nightFrom', 'nightFrom'),
      ...hour('dayFrom', 'dayFrom'),
      ...hour('weekendNightFrom', 'nightFrom'),
      ...(modeChoices.includes(input.choice!) && { choice: input.choice }),
      ...(nightInteractions.includes(input.nightInteraction!) && {
        nightInteraction: input.nightInteraction,
      }),
      ...(Number.isInteger(perNight) &&
        perNight! >= storiesPerNightRange.min &&
        perNight! <= storiesPerNightRange.max && { storiesPerNight: perNight }),
      ...(typeof input.music === 'boolean' && { music: input.music }),
      ...(typeof input.lightsOff === 'boolean' && { lightsOff: input.lightsOff }),
      ...(typeof input.warmLight === 'boolean' && { warmLight: input.warmLight }),
      ...(typeof input.askNightShift === 'boolean' && { askNightShift: input.askNightShift }),
      ...(typeof input.readByDay === 'boolean' && { readByDay: input.readByDay }),
      ...(unfinishedBooksChoices.includes(input.unfinishedBooks!) && {
        unfinishedBooks: input.unfinishedBooks,
      }),
      ...(typeof input.sleepyNudges === 'boolean' && { sleepyNudges: input.sleepyNudges }),
    };
  }
}

export type ModeSettingsValues = Pick<
  ModeSettings,
  | 'choice'
  | 'nightFrom'
  | 'dayFrom'
  | 'weekendNightFrom'
  | 'nightInteraction'
  | 'storiesPerNight'
  | 'music'
  | 'lightsOff'
  | 'warmLight'
  | 'askNightShift'
  | 'readByDay'
  | 'unfinishedBooks'
  | 'sleepyNudges'
>;

const modesName = 'mode-settings';

/** The hours for the child's age today, or the usual ones while no birthday is known. */
async function hoursForChild(): Promise<DayHours> {
  const { birthMonth, birthYear } = FamilyProfile.process(
    (await getFamilyProfile()) as Partial<FamilyProfile>,
  );
  return birthMonth && birthYear
    ? usualHoursAt(ageOn(new Date(), birthMonth, birthYear))
    : usualHours;
}

/** The hours a grown-up never picked follow the child's age: fetch again when the birthday changes. */
export const getModeSettings = new Endpoint(
  async () => ({
    id: 'modes',
    ...(await hoursForChild()),
    ...loadSaved<Partial<ModeSettingsValues>>(modesName),
  }),
  { schema: ModeSettings, name: 'getModeSettings' },
);

/** Saves the settings given and keeps the rest. */
export const saveModeSettings = new Endpoint(
  async (changes: Partial<ModeSettingsValues>) => {
    const values = { ...loadSaved<Partial<ModeSettingsValues>>(modesName), ...changes };
    save(modesName, values);
    return { id: 'modes', ...(await hoursForChild()), ...values };
  },
  { schema: ModeSettings, name: 'saveModeSettings', sideEffect: true },
);

/** How many Night mode stories the child finished tonight, and whether they said they're sleepy. */
export class Tonight extends Entity {
  readonly id = 'tonight';
  /** Which night: see `nightOf`. */
  readonly night: string = '';
  readonly finished: number = 0;
  /** The child said yes to "Are you tired yet?": the stories sleep until tomorrow night. */
  readonly sleepy: boolean = false;

  static override key = 'Tonight';

  static override process(input: Partial<Tonight>): Partial<Tonight> {
    const valid =
      typeof input.night === 'string' && Number.isInteger(input.finished) && input.finished! >= 0;
    return valid
      ? {
          id: 'tonight',
          night: input.night,
          finished: input.finished,
          sleepy: input.sleepy === true,
        }
      : { id: 'tonight', night: '', finished: 0, sleepy: false };
  }
}

type TonightValues = Pick<Tonight, 'night' | 'finished' | 'sleepy'>;

/** Whether tonight's stories are over, by the grown-up's number or the child's own yes. */
export const storiesAsleep = (
  { finished, sleepy }: Pick<Tonight, 'finished' | 'sleepy'>,
  { storiesPerNight }: Pick<ModeSettings, 'storiesPerNight'>,
): boolean => sleepy || finished >= storiesPerNight;

const tonightKey = 'tonight';

/**
 * Names the night a moment belongs to, by the day the evening started: half
 * past one in the morning still counts as the night before. A night ends when
 * Night mode's hours do, so a whole day counts as one night when a grown-up
 * keeps Night on.
 */
export function nightOf(now: Date, dayFrom: number = usualHours.dayFrom): string {
  const evening = new Date(now.getTime() - dayFrom * 60 * 60 * 1000);
  return `${evening.getFullYear()}-${evening.getMonth() + 1}-${evening.getDate()}`;
}

function savedTonight(night: string): TonightValues {
  const saved = Tonight.process({ ...loadSaved<Partial<Tonight>>(tonightKey) });
  return saved.night === night
    ? { night, finished: saved.finished!, sleepy: saved.sleepy! }
    : { night, finished: 0, sleepy: false };
}

export const getTonight = new Endpoint(
  async ({ night }: { night: string }) => ({ id: 'tonight', ...savedTonight(night) }),
  { schema: Tonight, name: 'getTonight' },
);

/** Counts one more story finished tonight. */
export const finishNightStory = new Endpoint(
  async ({ night }: { night: string }) => {
    const done = savedTonight(night);
    const next = { ...done, finished: done.finished + 1 };
    save(tonightKey, next);
    return { id: 'tonight', ...next };
  },
  { schema: Tonight, name: 'finishNightStory', sideEffect: true },
);

/** The child is sleepy: tonight's stories are done. */
export const sleepTonight = new Endpoint(
  async ({ night }: { night: string }) => {
    const next = { ...savedTonight(night), sleepy: true };
    save(tonightKey, next);
    return { id: 'tonight', ...next };
  },
  { schema: Tonight, name: 'sleepTonight', sideEffect: true },
);
