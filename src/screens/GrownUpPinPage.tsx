import { Stack, Text } from '@reactive/silk-native';
import { Stack as Screen, useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet } from 'react-native';

import { nextPage } from '@/account/nextPage';
import { accountsReady } from '@/account/session';
import { useKnownAccount } from '@/account/useSignedIn';
import { PaintedFriend } from '@/avatar/PaintedFriend';
import { EnterPin, GrownUpGate, MakePin, SignInFirst } from '@/grownUpPin/GrownUpGate';
import { hasPin, mayPickPin, pinOwner, resettingPin } from '@/grownUpPin/pin';
import { usePinVersion } from '@/grownUpPin/pinChanges';
import { BackButton } from '@/ui/BackButton';
import { Page } from '@/ui/Page';
import { useHydrated } from '@/ui/useHydrated';
import { Waiting } from '@/ui/Waiting';

/**
 * Where a parent picks the grown-up PIN right after signing in, when this
 * device has none or they forgot theirs and logged in again; then on to
 * `next`. Anyone else types the old PIN first, so it changes it.
 */
export function GrownUpPinPage() {
  'use no memo';
  usePinVersion();
  const hydrated = useHydrated();
  const account = useKnownAccount();
  const router = useRouter();
  const params = useLocalSearchParams<{ next?: string }>();
  const next = nextPage(params.next);
  const [oldTyped, setOldTyped] = useState(false);
  // Was a reset waiting when the page came into view? "Forgot" tapped here keeps its own screen.
  const [arrivedResetting, setArrivedResetting] = useState(() => resettingPin());
  useFocusEffect(
    useCallback(() => {
      setArrivedResetting(resettingPin());
      // Leaving the page locks it again, like the grown-ups area.
      return () => setOldTyped(false);
    }, []),
  );

  const done = () => router.replace(next as never);
  // Saved PINs and logins are read once the page runs.
  const known = hydrated && account !== undefined;
  const email = known && account.signedIn ? account.email : undefined;
  const pickNew = known && (mayPickPin(accountsReady, email) || oldTyped);
  const owner = pinOwner();
  const reset = known && hasPin() && resettingPin() && email !== undefined;
  // Signed in with some other account than the one that made the PIN.
  const otherAccount = reset && !pickNew && owner !== undefined && owner !== email.toLowerCase();
  // After Forgot, signed in from before with the right account: they show it's them first.
  const showItsYou = reset && arrivedResetting && !pickNew && !otherAccount;
  return (
    <Page>
      <Screen.Screen options={{ title: 'Your grown-up PIN' }} />
      <Stack gap="5">
        <BackButton fallback={next as never} style={styles.back} />
        <PaintedFriend pet="fox" label="Lumi the fox" size={120} style={styles.middle} />
        {!known ? (
          <Waiting text="One moment…" />
        ) : pickNew || showItsYou ? (
          <MakePin onDone={done} replacing={oldTyped} />
        ) : accountsReady && email === undefined && hasPin() ? (
          // Changing the PIN needs the grown-up signed in, like picking one.
          <SignInFirst title="Change your grown-up PIN" />
        ) : !hasPin() ? (
          // No PIN and nobody signed in: they sign in first.
          <GrownUpGate onPass={done} />
        ) : (
          <>
            {otherAccount ? (
              <Text role="body" tone="secondary" style={styles.center}>
                This PIN was made with a different grown-up account. To pick a new one, log in with
                that account.
              </Text>
            ) : null}
            <EnterPin
              title="Change your grown-up PIN"
              onPass={() => setOldTyped(true)}
              onNewPin={done}
            />
          </>
        )}
      </Stack>
    </Page>
  );
}

const styles = StyleSheet.create({
  middle: { alignSelf: 'center' },
  back: { alignSelf: 'flex-start' },
  center: { textAlign: 'center' },
});
