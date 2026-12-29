/**
 * The iPhone app can't hear a child read yet: it needs Apple's on-device
 * speech recognizer, which comes with the iPhone work. Until then the reader
 * uses a grown-up's "We read it!" tap.
 */
import { deafListener, type Hearing, type Listener, type ListenHandlers } from './listenTypes';

export type { Deafness, Hearing, Listener, ListenHandlers } from './listenTypes';

/** Whether this device has on-device listening at all; `hearingSupport` gives the full answer. */
export function mightHear(): boolean {
  return false;
}

export async function hearingSupport(): Promise<Hearing> {
  return 'unavailable';
}

export async function prepareHearing(_options?: { readonly patient: boolean }): Promise<boolean> {
  return false;
}

/** Starts listening. `onEnd` always comes later, never during this call. */
export function listen({ onEnd }: ListenHandlers): Listener {
  return deafListener(onEnd);
}
