import { Endpoint, Entity } from '@data-client/endpoint';

import { loadSaved, save } from '@/storage/device';

/** Whether a first visit's tips were seen or closed on this device, so they show by themselves only once. */
export class TipsSeen extends Entity {
  readonly id = 'tips';
  readonly seen: boolean = false;

  static override key = 'TipsSeen';
}

/** What it is saved under. */
export const tipsSeen = 'dashboardTipsSeen';

export const getTipsSeen = new Endpoint(
  async () => ({ id: 'tips', seen: loadSaved<boolean>(tipsSeen) === true }),
  { schema: TipsSeen, name: 'getTipsSeen' },
);

export const markTipsSeen = new Endpoint(
  async () => {
    save(tipsSeen, true);
    return { id: 'tips', seen: true };
  },
  { schema: TipsSeen, name: 'markTipsSeen', sideEffect: true },
);
