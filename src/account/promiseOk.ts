import { agreedToPromise, getFamilyProfile, type FamilyProfile } from '@/family/profile';

import { getAccount, type Account } from './session';

/**
 * A grown-up's OK to the privacy promise is kept in two places: on the device
 * by the welcome steps, and with the account by sign-up. Either one counts.
 */
type DeviceOk = Pick<FamilyProfile, 'consentVersion'>;
type AccountOk = Pick<Account, 'consented' | 'consentVersion'>;

/** Whether a grown-up agreed to today's promise. */
export const agreedToToday = (family: DeviceOk, account: AccountOk) =>
  agreedToPromise(family) || agreedToPromise(account);

/** Whether a grown-up agreed to an earlier promise and hasn't seen today's yet. */
export function agreedToOlderPromise(family: DeviceOk, account: AccountOk): boolean {
  return (family.consentVersion !== '' || account.consented) && !agreedToToday(family, account);
}

/** Which privacy promise a grown-up last agreed to: today's, an earlier one, or none yet. */
export type FamilyOk = 'today' | 'earlier' | 'none' | 'unknown';

/** This family's OK, wherever it is kept; `unknown` when that can't be read. */
export async function familyOk(): Promise<FamilyOk> {
  try {
    const { consentVersion = '' } = await getFamilyProfile();
    // The device's own answer first: the account service can be slow.
    if (agreedToPromise({ consentVersion })) return 'today';
    const account = await getAccount();
    if (agreedToPromise(account)) return 'today';
    return agreedToOlderPromise({ consentVersion }, account) ? 'earlier' : 'none';
  } catch {
    return 'unknown';
  }
}
