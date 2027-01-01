import { useSuspense } from '@data-client/react';
import { Suspense } from 'react';

import { LightsUp } from '@/ui/LightsUp';
import { SparkLink } from '@/ui/SparkLink';
import { useHydrated } from '@/ui/useHydrated';

import { MyBubble } from './MyBubble';
import { accountsReady, getAccount } from './session';

/**
 * Log in and sign up for grown-ups, in a page's top row; for a family with an
 * account, its child's bubble instead. Nothing until accounts open.
 */
export function AccountBar() {
  const hydrated = useHydrated();
  if (!accountsReady) return null;
  // Who is signed in is only read once the page runs.
  if (!hydrated) return <SignUpLinks />;
  return (
    <Suspense fallback={<SignUpLinks />}>
      <SignedInOr />
    </Suspense>
  );
}

function SignedInOr() {
  const account = useSuspense(getAccount);
  if (!account.signedIn) return <SignUpLinks />;
  if (account.consented) return <MyBubble account={account} />;
  return (
    <LightsUp light="white">
      <SparkLink silver snug href="/signup">
        Finish signing up
      </SparkLink>
    </LightsUp>
  );
}

function SignUpLinks() {
  return (
    <>
      <LightsUp light="white">
        <SparkLink soft snug href="/login">
          Log in
        </SparkLink>
      </LightsUp>
      {/* Setup makes the account, then the child's own character. */}
      <LightsUp light="white">
        <SparkLink silver snug href="/welcome">
          Sign up free
        </SparkLink>
      </LightsUp>
    </>
  );
}
