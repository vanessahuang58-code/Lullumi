import { useController } from '@data-client/react';
import { Button, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { usePathname, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';

import { accountsReady, logOut } from '@/account/session';
import { useKnownAccount } from '@/account/useSignedIn';

import { checkPin, hasPin, setPin, startPinReset, waitInWords, waitLeft } from './pin';
import { PinNote, PinPad } from './PinPad';

/**
 * What stands before settings and anything else little hands shouldn't
 * change: the grown-up PIN. A device with none yet (its family came before
 * PINs) has the grown-up pick one here.
 */
export function GrownUpGate({
  onPass,
  title,
  about,
}: {
  readonly onPass: () => void;
  /** A heading over the pad, where the page has none that says it. */
  readonly title?: string;
  /** Why a grown-up is needed here, in a line over the pad. */
  readonly about?: string;
}) {
  const [hasOne] = useState(hasPin);
  return (
    <Stack gap="3">
      {about ? (
        <Text role="bodySm" tone="secondary" style={styles.center}>
          {about}
        </Text>
      ) : null}
      {hasOne ? <EnterPin title={title} onPass={onPass} /> : <MakePin onDone={onPass} />}
    </Stack>
  );
}

/** Typing the PIN, with a wait after too many wrong tries and a way back in for a forgotten one. */
export function EnterPin({
  title,
  onPass,
}: {
  readonly title?: string;
  readonly onPass: () => void;
}) {
  const [note, setNote] = useState('');
  const [waitMs, setWaitMs] = useState(() => waitLeft());
  const [forgot, setForgot] = useState(false);

  // Counts the wait down, so the pad opens by itself.
  useEffect(() => {
    if (waitMs <= 0) return;
    const timer = setTimeout(() => setWaitMs(waitLeft()), Math.min(waitMs, 1000));
    return () => clearTimeout(timer);
  }, [waitMs]);

  if (forgot) return <ForgotPin onBack={() => setForgot(false)} />;

  return (
    <Stack gap="4" align="center">
      {title ? (
        <Heading level="2" size="md" style={styles.center}>
          🔒 {title}
        </Heading>
      ) : null}
      <PinPad
        label="Type your grown-up PIN"
        disabled={waitMs > 0}
        onComplete={(pin) => {
          const check = checkPin(pin);
          if (check.ok) return onPass();
          setWaitMs(check.waitMs);
          setNote(
            check.waitMs > 0
              ? ''
              : `Not quite. ${check.triesLeft} more ${check.triesLeft === 1 ? 'try' : 'tries'} before a short wait.`,
          );
        }}
      />
      {waitMs > 0 ? (
        <PinNote>{`Too many tries. Try again in ${waitInWords(waitMs)}.`}</PinNote>
      ) : note ? (
        <PinNote>{note}</PinNote>
      ) : null}
      <Button
        variant="ghost"
        tone="accent"
        size="sm"
        onPress={() => setForgot(true)}
        style={styles.middle}
      >
        Forgot your PIN?
      </Button>
    </Stack>
  );
}

/**
 * A grown-up who forgot their PIN logs in to their free grown-up account, or
 * makes one, then picks a new PIN. Their child's things stay on the device.
 */
function ForgotPin({ onBack }: { readonly onBack: () => void }) {
  const account = useKnownAccount();
  const ctrl = useController();
  const router = useRouter();
  const here = usePathname();
  const [leaving, setLeaving] = useState(false);

  if (account === undefined) return null;
  const signedIn = accountsReady && account.signedIn;
  return (
    <Stack gap="4" align="center">
      <Heading level="2" size="md" style={styles.center}>
        Forgot your PIN?
      </Heading>
      <Text role="body" tone="secondary" style={styles.center}>
        {!accountsReady
          ? 'Write to support@lullumi.app and we’ll help you pick a new one.'
          : signedIn
            ? `Log in again to your grown-up account (${account.email}), then pick a new PIN. Your child’s stories stay on this device.`
            : 'Log in to your free grown-up account, or make one, then pick a new PIN. Your child’s stories stay on this device.'}
      </Text>
      <Inline gap="3" justify="center" wrap="wrap">
        <Button variant="soft" tone="neutral" size="lg" onPress={onBack}>
          Back
        </Button>
        {accountsReady ? (
          <Button
            tone="accent"
            size="lg"
            disabled={leaving}
            onPress={async () => {
              setLeaving(true);
              startPinReset();
              if (!signedIn) return router.replace({ pathname: '/signup', params: { next: here } });
              try {
                await ctrl.fetch(logOut);
              } finally {
                router.replace({ pathname: '/login', params: { next: here } });
              }
            }}
          >
            {signedIn ? 'Log in again' : 'Log in or sign up'}
          </Button>
        ) : null}
      </Inline>
    </Stack>
  );
}

/** Picking a PIN: typed twice, the same both times. */
export function MakePin({
  onDone,
  onBack,
}: {
  readonly onDone: () => void;
  readonly onBack?: () => void;
}) {
  const [first, setFirst] = useState<string>();
  const [note, setNote] = useState('');
  return (
    <Stack gap="4" align="center">
      <Heading level="2" size="md" style={styles.center}>
        {first === undefined ? 'Pick your grown-up PIN' : 'Type it once more'}
      </Heading>
      <Text role="body" tone="secondary" style={styles.center}>
        {first === undefined
          ? 'Four numbers only you know. You’ll type them to open settings, so little hands can’t change them.'
          : 'Just to be sure you remember it.'}
      </Text>
      <PinPad
        key={first === undefined ? 'first' : 'again'}
        label={first === undefined ? 'New PIN' : 'New PIN again'}
        onComplete={(pin) => {
          if (first === undefined) {
            setFirst(pin);
            setNote('');
            return;
          }
          if (pin !== first) {
            setFirst(undefined);
            setNote('Those didn’t match. Let’s start again.');
            return;
          }
          setPin(pin);
          onDone();
        }}
      />
      {note ? <PinNote>{note}</PinNote> : null}
      {onBack ? (
        <Button variant="soft" tone="neutral" size="lg" onPress={onBack}>
          Back
        </Button>
      ) : null}
    </Stack>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  middle: { alignSelf: 'center' },
});
