import { useSuspense } from '@data-client/react';
import { Button, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet } from 'react-native';

import { AccountForm, type AccountMode } from '@/account/AccountForm';
import { ConsentStep } from '@/account/ConsentStep';
import { nextPage } from '@/account/nextPage';
import { accountsReady, getAccount } from '@/account/session';
import { PaintedFriend } from '@/avatar/PaintedFriend';
import { PromiseList } from '@/family/PromiseList';
import { afterSignIn } from '@/grownUpPin/afterSignIn';
import { Loaded } from '@/ui/Loaded';
import { Page } from '@/ui/Page';
import { withEmail } from '@/ui/withEmail';

const titles: Readonly<Record<AccountMode, string>> = {
  signup: 'Create your grown-up account',
  login: 'Welcome back, grown-up',
};

/** The sign-up page: a free parent account, so the family can make more stories. */
export function SignUp() {
  return <AccountPage mode="signup" />;
}

/** The login page, for a parent who already has an account. */
export function LogIn() {
  return <AccountPage mode="login" />;
}

function AccountPage({ mode }: { readonly mode: AccountMode }) {
  return (
    <Page>
      <Screen.Screen options={{ title: titles[mode] }} />
      <Stack gap="5">
        <Link href="/" asChild>
          <Button
            variant="ghost"
            tone="neutral"
            size="lg"
            accessibilityLabel="Back home"
            style={styles.back}
          >
            ←
          </Button>
        </Link>
        <PaintedFriend pet="fox" label="Lumi the fox" size={120} style={styles.middle} />
        <Heading level="1" size="lg" style={styles.center}>
          {titles[mode]}
        </Heading>
        <Loaded>
          <AccountBody mode={mode} />
        </Loaded>
      </Stack>
    </Page>
  );
}

function AccountBody({ mode }: { readonly mode: AccountMode }) {
  const router = useRouter();
  const params = useLocalSearchParams<{ next?: string }>();
  const next = nextPage(params.next);
  const account = useSuspense(getAccount);
  // Signed in: on to `next`, by way of the child's details and the grown-up PIN when this device has none.
  const leave = () => router.replace(afterSignIn(next) as never);

  if (!accountsReady)
    return (
      <Stack gap="4" align="center">
        <Text role="body" tone="secondary" style={styles.center}>
          Grown-up accounts open very soon. Until then, everything works without one.
        </Text>
        <Button tone="accent" size="lg" onPress={() => router.replace(next as never)}>
          Keep going
        </Button>
      </Stack>
    );

  if (account.signedIn && !account.consented)
    return <ConsentStep onDone={leave} onDeleted={() => router.replace('/')} />;

  if (account.signedIn)
    return (
      <Stack gap="4" align="center">
        <Text role="body" style={styles.center}>
          You’re signed in as {account.email}.
        </Text>
        <Button tone="accent" size="lg" onPress={leave}>
          Keep going
        </Button>
      </Stack>
    );

  const other: AccountMode = mode === 'signup' ? 'login' : 'signup';
  return (
    <Stack gap="5">
      {mode === 'signup' ? (
        <>
          <Text role="body" tone="secondary" style={styles.center}>
            It’s free, and lets your family make more stories. Here’s what we keep and why. Tap any
            line for more.
          </Text>
          <PromiseList />
          <Link href="/privacy" asChild>
            <Button variant="ghost" tone="accent" size="sm">
              Read our full privacy policy
            </Button>
          </Link>
        </>
      ) : null}
      <AccountForm mode={mode} next={next} onDone={leave} />
      {mode === 'login' ? (
        <Text role="bodySm" tone="secondary" style={styles.center}>
          {withEmail(forgotPassword)}
        </Text>
      ) : null}
      <Inline gap="2" justify="center" align="center" wrap="wrap">
        <Text role="bodySm" tone="secondary">
          {mode === 'signup' ? 'Already have an account?' : 'New to Lullumi?'}
        </Text>
        <Link
          // A new family with nowhere to go back to gets the whole setup: their child, then a character.
          href={
            other === 'signup' && !params.next
              ? '/welcome'
              : { pathname: other === 'signup' ? '/signup' : '/login', params: { next } }
          }
          replace
          asChild
        >
          <Button variant="soft" tone="accent" size="lg">
            {other === 'signup' ? 'Create an account' : 'Log in'}
          </Button>
        </Link>
      </Inline>
    </Stack>
  );
}

/**
 * What a parent who forgot their password can do until we can send reset
 * emails: Google sign-in joins the same account, and otherwise we delete the
 * account by hand so they can sign up again. It holds only their email and
 * OK; their child's things stay on the device.
 */
export const forgotPassword =
  'Forgot your password? If your email is a Google one, use “Continue with Google”. Or write to support@lullumi.app from that email and we’ll clear your account so you can sign up again. Your child’s stories stay on this device.';

const styles = StyleSheet.create({
  back: { alignSelf: 'flex-start' },
  center: { textAlign: 'center' },
  middle: { alignSelf: 'center' },
});
