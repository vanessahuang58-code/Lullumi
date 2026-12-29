import { Endpoint, Entity } from '@data-client/endpoint';

import { dayNumber } from '@/family/days';
import { loadSaved, save } from '@/storage/device';

/** The days a signed-in family opened Lullumi. One count per device for now. */
export class Visits extends Entity {
  readonly id = 'visits';
  /** The last day counted, as `dayOf` names it; empty before the first. */
  readonly day: string = '';
  /** Days counted so far. A missed day adds nothing and takes nothing away. */
  readonly days: number = 0;

  static override key = 'Visits';

  /** Drops saved values this version of the app can't read. */
  static override process(input: Partial<Visits>): Partial<Visits> {
    const { day, days } = input;
    const readable = typeof day === 'string' && Number.isInteger(days) && days! > 0;
    return { id: 'visits', ...(readable ? { day, days } : { day: '', days: 0 }) };
  }
}

export type VisitValues = Pick<Visits, 'day' | 'days'>;

const visitsName = 'visits';

export function savedVisits(): VisitValues {
  const { day = '', days = 0 } = Visits.process({ ...loadSaved<VisitValues>(visitsName) });
  return { day, days };
}

/** Days visited with the day `on`, whether that is counted yet or not. */
export const daysVisited = ({ day, days }: VisitValues, on: string) =>
  isCounted(day, on) ? days : days + 1;

/** An earlier day is counted too: a trip west can bring the same date twice. */
const isCounted = (last: string, on: string) => dayNumber(last) >= dayNumber(on);

export const getVisits = new Endpoint(async () => ({ id: 'visits', ...savedVisits() }), {
  schema: Visits,
  name: 'getVisits',
});

/** Counts a visit on the day `on`, once however often it is asked. */
export const countVisit = new Endpoint(
  async ({ on }: { on: string }) => {
    const saved = savedVisits();
    const visits = isCounted(saved.day, on) ? saved : { day: on, days: saved.days + 1 };
    save(visitsName, visits);
    return { id: 'visits', ...visits };
  },
  { schema: Visits, name: 'countVisit', sideEffect: true },
);
