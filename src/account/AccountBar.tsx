import { useSuspense } from '@data-client/react';
import { Button, Inline } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { Suspense } from 'react';
import { StyleSheet } from 'react-native';

import { LightsUp } from '@/ui/LightsUp';
import { SparkLink } from '@/ui/SparkLink';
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
    <Inline gap="4" justify="end" align="center" wrap="wrap" style={styles.bar}>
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
      <LightsUp light="white">
        <SparkLink soft href="/login">
          Log in
        </SparkLink>
      </LightsUp>
      {/* Setup makes the account, then the child's own character. */}
      <LightsUp light="white">
        <SparkLink silver href="/welcome">
          Sign up free
        </SparkLink>
      </LightsUp>
    </>
  );
}

// Clear of the corner's own buttons.
const styles = StyleSheet.create({ bar: { marginTop: 14 } });
