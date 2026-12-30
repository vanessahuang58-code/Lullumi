import { useController } from '@data-client/react';
import { Button, Heading, Inline, Input, Stack, Text } from '@reactive/silk-native';
import { usePathname, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { accountsReady, logOut } from '@/account/session';
import { useKnownAccount } from '@/account/useSignedIn';

import { checkPin, hasPin, setPin, startPinReset, waitInWords, waitLeft } from './pin';
import { PinNote, PinPad } from './PinPad';
import { useGrownUpQuestion } from './useGrownUpQuestion';

/**
 * What stands before settings and anything else little hands shouldn't
 * change: the grown-up PIN. A family that has none yet (it came before PINs)
 * answers the grown-up question once and picks one.
 */
export function GrownUpGate({
  onPass,
  title,
}: {
  readonly onPass: () => void;
  /** A heading over the pad, where the page has none that says it. */
  readonly title?: string;
}) {
  const [hasOne] = useState(hasPin);
  const [asked, setAsked] = useState(false);
  if (hasOne) return <EnterPin title={title} onPass={onPass} />;
  if (!asked)
    return (
      <GrownUpQuestion
        intro="First, a quick question only a grown-up can answer. Then you’ll pick your grown-up PIN."
        onPass={() => setAsked(true)}
      />
    );
  return <MakePin onDone={onPass} />;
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

  if (forgot) return <ForgotPin onNewPin={onPass} onBack={() => setForgot(false)} />;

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
 * A grown-up who forgot their PIN: with an account, they log in again and
 * pick a new one; without, they answer a harder grown-up question.
 */
function ForgotPin({
  onNewPin,
  onBack,
}: {
  readonly onNewPin: () => void;
  readonly onBack: () => void;
}) {
  const account = useKnownAccount();
  const ctrl = useController();
  const router = useRouter();
  const here = usePathname();
  const [answered, setAnswered] = useState(false);
  const [leaving, setLeaving] = useState(false);

  if (account === undefined) return null;
  if (accountsReady && account.signedIn)
    return (
      <Stack gap="4" align="center">
        <Heading level="2" size="md" style={styles.center}>
          Forgot your PIN?
        </Heading>
        <Text role="body" tone="secondary" style={styles.center}>
          Log in again to your grown-up account ({account.email}), then pick a new PIN. Your child’s
          stories stay on this device.
        </Text>
        <Inline gap="3" justify="center" wrap="wrap">
          <Button variant="soft" tone="neutral" size="lg" onPress={onBack}>
            Back
          </Button>
          <Button
            tone="accent"
            size="lg"
            disabled={leaving}
            onPress={async () => {
              setLeaving(true);
              startPinReset();
              try {
                await ctrl.fetch(logOut);
              } finally {
                router.replace({ pathname: '/login', params: { next: here } });
              }
            }}
          >
            Log in again
          </Button>
        </Inline>
      </Stack>
    );
  if (answered) return <MakePin onDone={onNewPin} />;
  return (
    <GrownUpQuestion
      hard
      intro="Answer this grown-up question to pick a new PIN. A free grown-up account lets you get back in with your login instead."
      onPass={() => setAnswered(true)}
      onBack={onBack}
    />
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

/** The multiplication only a grown-up can answer, for where no PIN can be asked. */
function GrownUpQuestion({
  intro,
  hard = false,
  onPass,
  onBack,
}: {
  readonly intro: string;
  readonly hard?: boolean;
  readonly onPass: () => void;
  readonly onBack?: () => void;
}) {
  const { question, answer, setAnswer, wrong, check } = useGrownUpQuestion(onPass, { hard });
  return (
    <Stack gap="3" align="center">
      <Text role="body" tone="secondary" style={styles.center}>
        {intro}
      </Text>
      <Text role="label" nativeID="grown-up-question" style={styles.sum}>
        What is {question}?
      </Text>
      <Inline gap="3" align="center" justify="center" wrap="wrap">
        <View style={styles.narrowField}>
          <Input
            size="lg"
            value={answer}
            onChangeText={(text) => setAnswer(text.replace(/[^0-9]/g, ''))}
            onSubmitEditing={check}
            inputMode="numeric"
            keyboardType="number-pad"
            accessibilityLabelledBy="grown-up-question"
            autoComplete="off"
            maxLength={3}
          />
        </View>
        <Button tone="accent" size="lg" disabled={answer === ''} onPress={check}>
          Check
        </Button>
      </Inline>
      {wrong ? <PinNote>Not quite. Here is a new one.</PinNote> : null}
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
  sum: { fontSize: 24, lineHeight: 32, textAlign: 'center' },
  narrowField: { width: 140 },
});
