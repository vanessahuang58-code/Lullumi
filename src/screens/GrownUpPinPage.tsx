import { Stack } from '@reactive/silk-native';
import { Stack as Screen, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { nextPage } from '@/account/nextPage';
import { useKnownAccount } from '@/account/useSignedIn';
import { PaintedFriend } from '@/avatar/PaintedFriend';
import { EnterPin, MakePin } from '@/grownUpPin/GrownUpGate';
import { hasPin, resettingPin } from '@/grownUpPin/pin';
import { Page } from '@/ui/Page';
import { useHydrated } from '@/ui/useHydrated';
import { Waiting } from '@/ui/Waiting';

/**
 * Where a parent picks the grown-up PIN right after signing in, when this
 * device has none or they forgot theirs and logged in again; then on to
 * `next`. Anyone else types the old PIN first, so it changes it.
 */
export function GrownUpPinPage() {
  const hydrated = useHydrated();
  const account = useKnownAccount();
  const router = useRouter();
  const params = useLocalSearchParams<{ next?: string }>();
  const next = nextPage(params.next);
  const [oldTyped, setOldTyped] = useState(false);

  const done = () => router.replace(next as never);
  // Saved PINs and logins are read once the page runs.
  const known = hydrated && account !== undefined;
  const pickNew = known && (!hasPin() || (resettingPin() && account.signedIn) || oldTyped);
  return (
    <Page>
      <Screen.Screen options={{ title: 'Your grown-up PIN' }} />
      <Stack gap="5">
        <PaintedFriend pet="fox" label="Lumi the fox" size={120} style={styles.middle} />
        {!known ? (
          <Waiting text="One moment…" />
        ) : pickNew ? (
          <MakePin onDone={done} />
        ) : (
          <EnterPin title="Change your grown-up PIN" onPass={() => setOldTyped(true)} />
        )}
      </Stack>
    </Page>
  );
}

const styles = StyleSheet.create({ middle: { alignSelf: 'center' } });
