import { RequireAccount } from '@/account/RequireAccount';

import { AvatarBuilder } from './AvatarBuilder';

/** The full character builder is for families with a free account. */
export function Avatar() {
  return (
    <RequireAccount next="/avatar">
      <AvatarBuilder />
    </RequireAccount>
  );
}
