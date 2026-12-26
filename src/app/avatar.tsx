import { RequireAccount } from '@/account/RequireAccount';
import { AvatarBuilder } from '@/screens/AvatarBuilder';

/** The full character builder is for families with a free account. */
export default function AvatarPage() {
  return (
    <RequireAccount next="/avatar">
      <AvatarBuilder />
    </RequireAccount>
  );
}
