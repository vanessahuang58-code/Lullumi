import { useSuspense } from '@data-client/react';
import { Redirect } from 'expo-router';
import type { ReactNode } from 'react';

import { Loaded } from '@/ui/Loaded';

import { accountsReady, getAccount } from './session';

/** Where setup sends a family that skipped the account: the try-it-first page. */
export const startWithoutAccount = '/try';

/**
 * Shows `children` only to a signed-in grown-up who gave their OK, while accounts
 * are open; anyone else goes to sign-up, which asks for what is missing, and
 * comes back to `next` after. With
 * accounts off, everyone sees `children`.
 */
export function RequireAccount({
  next,
  children,
}: {
  /** This page's path, to come back to after sign-up. */
  readonly next: string;
  readonly children: ReactNode;
}) {
  if (!accountsReady) return children;
  return (
    <Loaded>
      <SignedInOnly next={next}>{children}</SignedInOnly>
    </Loaded>
  );
}

function SignedInOnly({ next, children }: { readonly next: string; readonly children: ReactNode }) {
  const account = useSuspense(getAccount);
  if (!account.signedIn || !account.consented)
    return <Redirect href={{ pathname: '/signup', params: { next } }} />;
  return children;
}
