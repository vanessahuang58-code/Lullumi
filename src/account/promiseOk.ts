import { agreedToPromise, getFamilyProfile, type FamilyProfile } from '@/family/profile';

import { getAccount, type Account } from './session';

/**
 * A grown-up's OK to the privacy promise is kept in two places: on the device
 * by the welcome steps, and with the account by sign-up. Either one counts.
 */
type DeviceOk = Pick<FamilyProfile, 'consentVersion'>;
type AccountOk = Pick<Account, 'consented' | 'consentVersion'>;

const isCurrent = (family: DeviceOk, account: AccountOk) =>
  agreedToPromise(family) || agreedToPromise(account);

/** Whether a grown-up agreed to an earlier promise and hasn't seen today's yet. */
export function agreedToOlderPromise(family: DeviceOk, account: AccountOk): boolean {
  return (family.consentVersion !== '' || account.consented) && !isCurrent(family, account);
}

/** Whether this family's OK covers today's promise. When that can't be read, it doesn't. */
export async function familyAgrees(): Promise<boolean> {
  try {
    const { consentVersion = '' } = await getFamilyProfile();
    // The device's own answer first: the account service can be slow.
    return agreedToPromise({ consentVersion }) || agreedToPromise(await getAccount());
  } catch {
    return false;
  }
}
