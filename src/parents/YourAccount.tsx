import { useController, useSuspense } from '@data-client/react';
import { Button, Inline, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ChangePassword } from '@/account/ChangePassword';
import { accountsReady, deleteAccount, getAccount, logOut, type Account } from '@/account/session';
import { PrivacyLink } from '@/privacy/PrivacyLink';
import { useSubmit } from '@/ui/useSubmit';

import { Group, OpenRow, Row, titleInset } from './controls';

/** The parent's account: who is signed in, and a way out; or ways in. Hidden until accounts open. */
export function YourAccount() {
  const account = useSuspense(getAccount);
  if (!accountsReady) return null;
  return (
    <>
      <Group title="Account">
        {account.signedIn ? <SignedIn account={account} /> : <WaysIn />}
      </Group>
      <View style={styles.link}>
        <PrivacyLink />
      </View>
    </>
  );
}

function SignedIn({ account }: { readonly account: Account }) {
  const ctrl = useController();
  const [signOut, signingOut, signOutFailed] = useSubmit(async () => {
    await ctrl.fetch(logOut);
  });
  const [remove, removing, removeFailed] = useSubmit(async () => {
    await ctrl.fetch(deleteAccount);
  });
  // Opening the row again after a change starts it fresh.
  const [changes, setChanges] = useState(0);
  const busy = signingOut || removing;
  return (
    <>
      {/* Nothing sells the paid plan yet. */}
      <Row label="Free plan" help={`Signed in as ${account.email}`}>
        <Button variant="soft" tone="neutral" disabled={busy} onPress={signOut}>
          Log out
        </Button>
      </Row>
      {account.consented ? null : (
        <Row label="One step is left">
          <Link href={{ pathname: '/signup', params: { next: '/grown-ups' } }} asChild>
            <Button tone="accent" size="sm">
              Finish signing up
            </Button>
          </Link>
        </Row>
      )}
      {account.hasPassword ? (
        <OpenRow key={changes} label="Password" value="Change">
          <ChangePassword onClose={() => setChanges(changes + 1)} />
        </OpenRow>
      ) : null}
      <OpenRow label="Delete my account" value="Open">
        <Text role="body">
          Delete your account for good? Your email and your OK go away and can’t be brought back.
          Stories and settings on this device stay.
        </Text>
        <Inline>
          <Button tone="danger" variant="soft" disabled={busy} onPress={remove}>
            Yes, delete it
          </Button>
        </Inline>
      </OpenRow>
      {signOutFailed || removeFailed ? <Row label="That didn’t work. Please try again." /> : null}
    </>
  );
}

function WaysIn() {
  return (
    <Row label="No account yet" help="A free account makes more stories." under>
      <Inline gap="3" align="center" wrap="wrap">
        <Link href={{ pathname: '/signup', params: { next: '/grown-ups' } }} asChild>
          <Button tone="accent">Create a free account</Button>
        </Link>
        <Link href={{ pathname: '/login', params: { next: '/grown-ups' } }} asChild>
          <Button variant="soft" tone="neutral">
            Log in
          </Button>
        </Link>
      </Inline>
    </Row>
  );
}

const styles = StyleSheet.create({ link: { marginLeft: titleInset } });
