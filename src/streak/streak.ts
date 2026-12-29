import { Endpoint, Entity } from '@data-client/endpoint';

import { dayNumber } from '@/family/days';
import { changePrizes, Prizes } from '@/prizes/prizes';
import { loadSaved, save } from '@/storage/device';

/** Stars in one sky: a new, empty one follows each full one, for as long as the child reads. */
export const starsInSky = 5;

/** The star that brings a sticker. The last one brings a mystery prize and an extra new story. */
export const stickerStar = 3;

/** A child who comes back after this many whole days away finds a present, at most this often. */
const daysAway = 3;
const daysBetweenWelcomes = 7;

/** A present with a sticker in it, waiting to be opened: for the third star, or for coming back. */
export type Present = 'star' | 'welcome';
const presents: readonly Present[] = ['star', 'welcome'];

/**
 * The child's reading stars: one for each day in a row they finish a book. After a
 * missed day they go on from their last gift, never from further back (Vanessa,
 * 12-29: "start from where they got the last gift"). One sky per device for now.
 */
export class Streak extends Entity {
  readonly id = 'streak';
  /** The last day read, as `dayOf` names it; empty before the first. */
  readonly day: string = '';
  /** Stars lit in the sky on that day. */
  readonly lit: number = 0;
  /** The last day the app was open. */
  readonly seen: string = '';
  /** The last day they were welcomed back. */
  readonly welcomed: string = '';
  readonly waiting: readonly Present[] = [];
  /** Whether an extra new story waits to be made. A second one never adds up. */
  readonly extra: boolean = false;
  /** Whether the book just finished lit a star. Not saved. */
  readonly justLit: boolean = false;

  static override key = 'Streak';

  /** Drops saved values this version of the app can't read. */
  static override process(input: Partial<Streak>): Partial<Streak> {
    const day = (value: unknown) =>
      typeof value === 'string' && Number.isFinite(dayNumber(value)) ? value : '';
    const readable =
      !!day(input.day) && Number.isInteger(input.lit) && input.lit! > 0 && input.lit! <= starsInSky;
    return {
      id: 'streak',
      ...(readable ? { day: input.day, lit: input.lit } : { day: '', lit: 0 }),
      seen: day(input.seen),
      welcomed: day(input.welcomed),
      waiting: Array.isArray(input.waiting)
        ? input.waiting.filter((one) => presents.includes(one))
        : [],
      extra: input.extra === true,
      justLit: input.justLit === true,
    };
  }
}

export type StreakValues = Pick<Streak, 'day' | 'lit' | 'seen' | 'welcomed' | 'waiting' | 'extra'>;

/** Whether the star of the day `on` is lit. An earlier day counts too: a trip west can bring a date twice. */
const isLit = ({ day }: Pick<StreakValues, 'day'>, on: string) =>
  day !== '' && dayNumber(day) >= dayNumber(on);

/** The stars that shine on the day `on`: a full sky for that day only, then a new one. */
export function shining(now: Pick<StreakValues, 'day' | 'lit'>, on: string): number {
  if (isLit(now, on)) return now.lit;
  if (now.day === '' || now.lit === starsInSky) return 0;
  const missed = dayNumber(on) - dayNumber(now.day) > 1;
  if (!missed) return now.lit;
  return now.lit >= stickerStar ? stickerStar : 0;
}

/** The stars after a book finished on the day `on`: the day's first lights one. */
export function afterReading(now: StreakValues, on: string): StreakValues {
  if (isLit(now, on)) return now;
  const lit = shining(now, on) + 1;
  return {
    ...now,
    day: on,
    lit,
    waiting: lit === stickerStar ? [...now.waiting, 'star'] : now.waiting,
    extra: now.extra || lit === starsInSky,
  };
}

/** The stars after the app is opened on the day `on`: a child who was away may find a present. */
export function afterOpening(now: StreakValues, on: string): StreakValues {
  if (now.seen === on) return now;
  const since = (day: string) => dayNumber(on) - dayNumber(day);
  const welcome =
    now.day !== '' &&
    now.seen !== '' &&
    since(now.seen) > daysAway &&
    (now.welcomed === '' || since(now.welcomed) >= daysBetweenWelcomes);
  return {
    ...now,
    seen: on,
    ...(welcome && { welcomed: on, waiting: [...now.waiting, 'welcome' as const] }),
  };
}

const savedName = 'streak';

export function savedStreak(): StreakValues {
  const {
    id: _,
    justLit: __,
    ...values
  } = Streak.process({ ...loadSaved<Partial<Streak>>(savedName) }) as Streak;
  return values;
}

/** Changes the stars as last saved, so two quick changes both stick. */
function changeStreak(next: (now: StreakValues) => StreakValues) {
  const values = next(savedStreak());
  save(savedName, values);
  return { id: 'streak', ...values };
}

export const getStreak = new Endpoint(async () => ({ id: 'streak', ...savedStreak() }), {
  schema: Streak,
  name: 'getStreak',
});

/** Counts a book finished on the day `on`, and gives what its star brings. */
export const lightStar = new Endpoint(
  async ({ on }: { on: string }) => {
    const before = savedStreak().day;
    const streak = changeStreak((now) => afterReading(now, on));
    const justLit = streak.day !== before;
    const prize = justLit && streak.lit === starsInSky;
    return {
      streak: { ...streak, justLit },
      prizes: changePrizes((now) =>
        prize ? { ...now, waiting: [...now.waiting, 'streak'] } : now,
      ),
    };
  },
  { schema: { streak: Streak, prizes: Prizes }, name: 'lightStar', sideEffect: true },
);

/** Notices that the app is open on the day `on`. */
export const noticeOpen = new Endpoint(
  async ({ on }: { on: string }) => changeStreak((now) => afterOpening(now, on)),
  { schema: Streak, name: 'noticeOpen', sideEffect: true },
);

/** Takes the first present waiting, once its sticker is in the book. */
export const openPresent = new Endpoint(
  async () => changeStreak((now) => ({ ...now, waiting: now.waiting.slice(1) })),
  { schema: Streak, name: 'openPresent', sideEffect: true },
);

/** Marks the extra story as made. */
export const spendExtra = () => changeStreak((now) => ({ ...now, extra: false }));

/** Lets days go by, by moving what is saved into the past. Only the test site does. */
export const pretendDaysPass = new Endpoint(
  async ({ days }: { days: number }) =>
    changeStreak((now) => {
      const back = (day: string) =>
        day && new Date((dayNumber(day) - days) * 86_400_000).toISOString().slice(0, 10);
      return process.env.EXPO_PUBLIC_PREVIEW
        ? { ...now, day: back(now.day), seen: back(now.seen), welcomed: back(now.welcomed) }
        : now;
    }),
  { schema: Streak, name: 'pretendDaysPass', sideEffect: true },
);
