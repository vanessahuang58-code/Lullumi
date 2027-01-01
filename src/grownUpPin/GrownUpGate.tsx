import { useController } from '@data-client/react';
import { Button, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { useGlobalSearchParams, usePathname, useRouter } from 'expo-router';
import { useEffect, useReducer, useState } from 'react';
import { StyleSheet } from 'react-native';

import { accountsReady, logOut } from '@/account/session';
import { useKnownAccount } from '@/account/useSignedIn';
import type { Language } from '@/language/language';

import { checkPin, hasPin, mayPickPin, pinOwner, setPin, startPinReset, waitLeft } from './pin';
import { PinNote, PinPad } from './PinPad';
import { PinLanguage, usePinWords, waitWords } from './pinWords';

/**
 * What stands before settings and anything else little hands shouldn't
 * change: the grown-up PIN. A device with none yet (its family came before
 * PINs) has the grown-up sign in first, then pick one here.
 */
export function GrownUpGate({
  onPass,
  title,
  about,
  language = 'en',
}: {
  readonly onPass: () => void;
  /** The language the pad speaks, for a book in another one. */
  readonly language?: Language;
  /** A heading over the pad, where the page has none that says it. */
  readonly title?: string;
  /** Why a grown-up is needed here, in a line over the pad. */
  readonly about?: string;
}) {
  const [hasOne] = useState(hasPin);
  return (
    <PinLanguage value={language}>
      <Stack gap="3">
        {about ? (
          <Text role="bodySm" tone="secondary" style={styles.center}>
            {about}
          </Text>
        ) : null}
        {hasOne ? <EnterPin title={title} onPass={onPass} /> : <NoPinYet onDone={onPass} />}
      </Stack>
    </PinLanguage>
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
  const w = usePinWords();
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
        label={w.type}
        disabled={waitMs > 0}
        onComplete={(pin) => {
          const check = checkPin(pin);
          if (check.ok) return onPass();
          setWaitMs(check.waitMs);
          setNote(check.waitMs > 0 ? '' : w.notQuite(check.triesLeft));
        }}
      />
      {waitMs > 0 ? (
        <PinNote>{w.tooMany(waitWords(w, waitMs))}</PinNote>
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
        {w.forgot}
      </Button>
    </Stack>
  );
}

/** `here` as an address to come back to, with its book (?book=) and the like. */
function useHere(): string {
  return withQuery(usePathname(), useGlobalSearchParams());
}

/** A device with no PIN yet: a signed-in grown-up picks one; anyone else signs in first. */
function NoPinYet({ onDone }: { readonly onDone: () => void }) {
  const account = useKnownAccount();
  if (account === undefined) return null;
  return accountsReady && !account.signedIn ? <SignInFirst /> : <MakePin onDone={onDone} />;
}

/** A device with no PIN yet: the grown-up signs in, then picks one, so a child can't. */
function SignInFirst() {
  const w = usePinWords();
  const router = useRouter();
  const here = useHere();
  return (
    <Stack gap="4" align="center">
      <Heading level="2" size="md" style={styles.center}>
        {w.makeTitle}
      </Heading>
      <Text role="body" tone="secondary" style={styles.center}>
        {w.signInFirst}
      </Text>
      <Button
        tone="accent"
        size="lg"
        onPress={() => router.push({ pathname: '/signup', params: { next: here } })}
      >
        {w.logInOrSignUp}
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
  const w = usePinWords();
  const here = useHere();
  const owner = pinOwner();
  const [leaving, setLeaving] = useState(false);

  if (account === undefined) return null;
  const signedIn = accountsReady && account.signedIn;
  return (
    <Stack gap="4" align="center">
      <Heading level="2" size="md" style={styles.center}>
        {w.forgot}
      </Heading>
      <Text role="body" tone="secondary" style={styles.center}>
        {!accountsReady
          ? w.forgotNoAccounts
          : owner
            ? w.forgotOwner
            : signedIn
              ? w.forgotSignedIn(account.email)
              : w.forgotSignedOut}
      </Text>
      <Inline gap="3" justify="center" wrap="wrap">
        <Button variant="soft" tone="neutral" size="lg" onPress={onBack}>
          {w.back}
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
            {signedIn ? w.logInAgain : w.logInOrSignUp}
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
  replacing = false,
}: {
  readonly onDone: () => void;
  readonly onBack?: () => void;
  /** The old PIN was just typed, so it may be replaced. */
  readonly replacing?: boolean;
}) {
  const w = usePinWords();
  const account = useKnownAccount();
  const [first, setFirst] = useState<string>();
  const [note, setNote] = useState('');
  const [, recheck] = useReducer((n: number) => n + 1, 0);
  // A pad left open under another page, after a PIN was picked there, asks for that PIN instead.
  const email = account?.signedIn ? account.email : undefined;
  const allowed = () => replacing || mayPickPin(accountsReady, email);
  if (!allowed()) return hasPin() ? <EnterPin onPass={onDone} /> : <SignInFirst />;
  return (
    <Stack gap="4" align="center">
      <Heading level="2" size="md" style={styles.center}>
        {first === undefined ? w.pick : w.again}
      </Heading>
      <Text role="body" tone="secondary" style={styles.center}>
        {first === undefined ? w.pickAbout : w.againAbout}
      </Text>
      <PinPad
        key={first === undefined ? 'first' : 'again'}
        label={first === undefined ? w.newPin : w.newPinAgain}
        onComplete={(pin) => {
          if (!allowed()) {
            // Draws again, as the pad for the PIN picked since.
            recheck();
            return;
          }
          if (first === undefined) {
            setFirst(pin);
            setNote('');
            return;
          }
          if (pin !== first) {
            setFirst(undefined);
            setNote(w.mismatch);
            return;
          }
          setPin(pin, email);
          onDone();
        }}
      />
      {note ? <PinNote>{note}</PinNote> : null}
      {onBack ? (
        <Button variant="soft" tone="neutral" size="lg" onPress={onBack}>
          {w.back}
        </Button>
      ) : null}
    </Stack>
  );
}

/** `path` with its search params, as an address to come back to. */
export function withQuery(
  path: string,
  params: Readonly<Record<string, string | string[] | undefined>>,
): string {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params))
    for (const one of Array.isArray(value) ? value : value === undefined ? [] : [value])
      query.append(key, one);
  const text = query.toString();
  return text ? `${path}?${text}` : path;
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  middle: { alignSelf: 'center' },
});
