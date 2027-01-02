import { useController } from '@data-client/react';
import { Button, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { useGlobalSearchParams, usePathname, useRouter } from 'expo-router';
import { useEffect, useReducer, useState } from 'react';
import { Platform, StyleSheet } from 'react-native';

import { PasswordField } from '@/account/PasswordField';
import {
  type Account,
  accountsReady,
  confirmPassword,
  googleReady,
  remembersLogin,
  startGoogle,
} from '@/account/session';
import { useKnownAccount } from '@/account/useSignedIn';
import type { Language } from '@/language/language';
import { useSubmit } from '@/ui/useSubmit';

import {
  checkPin,
  hasPin,
  mayPickPin,
  pinOwner,
  resettingPin,
  setPin,
  startPinReset,
  waitLeft,
} from './pin';
import { usePinVersion } from './pinChanges';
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
  'use no memo';
  usePinVersion();
  const hasOne = hasPin();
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
  onNewPin = onPass,
}: {
  readonly title?: string;
  readonly onPass: () => void;
  /** After Forgot, once the new PIN is picked; `onPass` unless said. */
  readonly onNewPin?: () => void;
}) {
  'use no memo';
  usePinVersion();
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

  if (forgot) return <ForgotPin onBack={() => setForgot(false)} onPass={onNewPin} />;
  // The PIN went away (another tab): a new one is picked, as on a device without.
  if (!hasPin()) return <MakePin onDone={onNewPin} />;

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
  const pathname = usePathname();
  const here = withQuery(pathname, useGlobalSearchParams());
  // Setup picks up where it was once back (`from=account`), not from the start.
  return pathname.startsWith('/welcome') ? '/welcome?from=account' : here;
}

/** A device with no PIN yet: a grown-up who just signed in picks one; anyone else proves it first. */
function NoPinYet({ onDone }: { readonly onDone: () => void }) {
  'use no memo';
  usePinVersion();
  const account = useKnownAccount();
  return account === undefined ? null : <MakePin onDone={onDone} />;
}

/** A device with no PIN yet: the grown-up signs in, then picks one, so a child can't. */
export function SignInFirst({ title }: { readonly title?: string }) {
  const w = usePinWords();
  const router = useRouter();
  const here = useHere();
  return (
    <Stack gap="4" align="center">
      <Heading level="2" size="md" style={styles.center}>
        {title ?? w.makeTitle}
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
 * A grown-up still signed in from before types their password (or signs in
 * with Google again), without logging out, so a child on a phone left signed
 * in can't pick the PIN.
 */
function ShowItsYou({
  account,
  onDone,
  beforeLeaving,
}: {
  readonly account: Account;
  readonly onDone: () => void;
  /** Runs before the grown-up shows it's them (their password, Google or logging in). */
  readonly beforeLeaving?: () => void;
}) {
  const w = usePinWords();
  const ctrl = useController();
  const router = useRouter();
  const here = useHere();
  const [password, setPassword] = useState('');
  const [note, setNote] = useState('');
  const [check, busy] = useSubmit(async () => {
    setNote('');
    try {
      beforeLeaving?.();
      await ctrl.fetch(confirmPassword, { password });
    } catch (error) {
      setNote(w.notPassword);
      throw error;
    }
    onDone();
  });
  // The login page, with this login kept until a new one works.
  const logInAgain = () => {
    beforeLeaving?.();
    router.push({ pathname: '/login', params: { next: here, again: '1' } });
  };
  const [toGoogle, leaving] = useSubmit(async () => {
    beforeLeaving?.();
    // The same Remember me the grown-up picked when they logged in.
    await startGoogle({ next: here, rememberMe: remembersLogin() });
  });
  return (
    <Stack gap="4" align="center">
      <Heading level="2" size="md" style={styles.center}>
        {w.confirmTitle}
      </Heading>
      <Text role="body" tone="secondary" style={styles.center}>
        {account.hasPassword ? w.confirmPassword(account.email) : w.confirmGoogle(account.email)}
      </Text>
      {account.hasPassword ? (
        <Stack gap="3" style={styles.wide}>
          <PasswordField
            id="grown-up-password"
            label={w.password}
            value={password}
            onChange={setPassword}
            onSubmit={() => void check()}
          />
          <Button tone="accent" size="lg" disabled={busy || password === ''} onPress={check}>
            {w.confirm}
          </Button>
        </Stack>
      ) : null}
      <Inline gap="3" justify="center" wrap="wrap">
        {googleReady && onWeb ? (
          <Button
            variant={account.hasPassword ? 'soft' : 'solid'}
            tone="accent"
            size="lg"
            disabled={leaving}
            onPress={toGoogle}
          >
            {w.google}
          </Button>
        ) : null}
        {/* Forgot the password too: the login page has the other ways in. */}
        <Button variant="ghost" tone="neutral" size="lg" onPress={logInAgain}>
          {w.logInAgain}
        </Button>
      </Inline>
      {note ? <PinNote>{note}</PinNote> : null}
    </Stack>
  );
}

/**
 * A grown-up who forgot their PIN shows it's them with the account that made
 * it (their password, Google, or logging in), then picks a new PIN. Their
 * child's things stay on the device.
 */
function ForgotPin({
  onBack,
  onPass,
}: {
  readonly onBack: () => void;
  readonly onPass: () => void;
}) {
  'use no memo';
  usePinVersion();
  const account = useKnownAccount();
  const router = useRouter();
  const w = usePinWords();
  const here = useHere();
  const owner = pinOwner();
  const [leaving, setLeaving] = useState(false);
  const [shown, setShown] = useState(false);

  if (account === undefined) return null;
  const signedIn = accountsReady && account.signedIn;
  const theirs = signedIn && (!owner || owner === account.email.toLowerCase());
  if (shown) return <MakePin onDone={onPass} />;
  return (
    <Stack gap="4" align="center">
      <Heading level="2" size="md" style={styles.center}>
        {w.forgot}
      </Heading>
      {theirs ? (
        <ShowItsYou account={account} beforeLeaving={startPinReset} onDone={() => setShown(true)} />
      ) : (
        <Text role="body" tone="secondary" style={styles.center}>
          {!accountsReady ? w.forgotNoAccounts : owner ? w.forgotOwner : w.forgotSignedOut}
        </Text>
      )}
      <Inline gap="3" justify="center" wrap="wrap">
        <Button variant="soft" tone="neutral" size="lg" onPress={onBack}>
          {w.back}
        </Button>
        {accountsReady && !theirs ? (
          <Button
            tone="accent"
            size="lg"
            disabled={leaving}
            onPress={async () => {
              setLeaving(true);
              startPinReset();
              if (!signedIn) return router.replace({ pathname: '/signup', params: { next: here } });
              // Signed in with some other account: the one that made the PIN logs in in its place,
              // and this login stays until then.
              router.push({ pathname: '/login', params: { next: here, again: '1' } });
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
  'use no memo';
  usePinVersion();
  const w = usePinWords();
  const account = useKnownAccount();
  const [first, setFirst] = useState<string>();
  const [note, setNote] = useState('');
  const [, recheck] = useReducer((n: number) => n + 1, 0);
  // A pad left open under another page, after a PIN was picked there, asks for that PIN instead.
  const email = account?.signedIn ? account.email : undefined;
  // Changing it needs the old PIN and, with accounts open, a signed-in grown-up too.
  const allowed = () =>
    (replacing && (!accountsReady || email !== undefined)) || mayPickPin(accountsReady, email);
  if (!allowed()) {
    const owner = pinOwner();
    const theirs = !owner || owner === account?.email.toLowerCase();
    // Signed in from before, with no PIN or after Forgot: they show it's them first.
    if (accountsReady && account?.signedIn && theirs && (!hasPin() || resettingPin()))
      return <ShowItsYou account={account} onDone={recheck} />;
    return hasPin() ? <EnterPin onPass={onDone} /> : <SignInFirst />;
  }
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

/** Google sign-in works on the website only. */
const onWeb = Platform.OS === 'web';

const styles = StyleSheet.create({
  wide: { alignSelf: 'stretch' },
  center: { textAlign: 'center' },
  middle: { alignSelf: 'center' },
});
