import { useSuspense } from '@data-client/react';
import { Button, Inline } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { Suspense } from 'react';

import { useHydrated } from '@/ui/useHydrated';

import { accountsReady, getAccount } from './session';

/**
 * Sign up and log in for grown-ups, at the top of the front page; for a family
 * with an account, its character and its account instead. Nothing until accounts open.
 */
export function AccountBar() {
  const hydrated = useHydrated();
  if (!accountsReady) return null;
  return (
    <Inline gap="2" justify="end" align="center" wrap="wrap">
      {/* Who is signed in is only read once the page runs. */}
      {hydrated ? (
        <Suspense fallback={<SignUpLinks />}>
          <SignedInOr />
        </Suspense>
      ) : (
        <SignUpLinks />
      )}
    </Inline>
  );
}

function SignedInOr() {
  const account = useSuspense(getAccount);
  if (!account.signedIn) return <SignUpLinks />;
  return (
    <>
      <Link href="/avatar" asChild>
        <Button variant="soft" tone="accent" size="sm">
          🧒 My character
        </Button>
      </Link>
      <Link href="/grown-ups" asChild>
        <Button variant="ghost" tone="neutral" size="sm">
          ⚙️ Account settings
        </Button>
      </Link>
    </>
  );
}

function SignUpLinks() {
  return (
    <>
      <Link href="/login" asChild>
        <Button variant="ghost" tone="neutral" size="sm">
          Log in
        </Button>
      </Link>
      {/* Setup makes the account, then the child's own character. */}
      <Link href="/welcome" asChild>
        <Button tone="accent" variant="soft" size="sm">
          Sign up free
        </Button>
      </Link>
    </>
  );
}
