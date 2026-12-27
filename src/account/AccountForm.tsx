import { useController } from '@data-client/react';
import { Button, Inline, Input, Stack, Text } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { useEffect, useRef, useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';

import googleG from '@/assets/account/google-g.svg';
import { ParentOk } from '@/family/PromiseList';

import {
  AccountProblem,
  googleReady,
  logIn,
  passwordMinLength,
  signUp,
  somethingWentWrong,
  startGoogle,
} from './session';

export type AccountMode = 'signup' | 'login';

const emailShape = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** "Continue with Google" shows on the website once it is switched on. */
const withGoogle = googleReady && Platform.OS === 'web';

const tickFirst = 'Please tick the box to say you’re the parent or guardian and agree.';

/**
 * Google, or email and password, to make a parent account or log in to one.
 * Sign-up asks the parent's OK to the privacy promise unless they gave it
 * just before, at `consentedAt`. After Google the parent comes back to the
 * signed-in page, which goes on to `next`.
 */
export function AccountForm({
  mode,
  consentedAt = '',
  next = '/',
  onDone,
}: {
  readonly mode: AccountMode;
  readonly consentedAt?: string;
  readonly next?: string;
  readonly onDone: () => void;
}) {
  const ctrl = useController();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [ticked, setTicked] = useState(false);
  const running = useRef(false);
  // A parent who leaves while the form is still sending stays where they went.
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');
  // Coming back from Google with the browser's Back button brings the page back
  // as it was when it left, with the buttons still busy.
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const restored = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      running.current = false;
      setBusy(false);
    };
    globalThis.addEventListener('pageshow', restored);
    return () => globalThis.removeEventListener('pageshow', restored);
  }, []);

  const signingUp = mode === 'signup';
  const consented = consentedAt !== '';
  // What the parent still has to do, said in words, so the button never just sits there.
  const missing = !emailShape.test(email.trim())
    ? 'Please type your email, like you@example.com.'
    : signingUp && password.length < passwordMinLength
      ? `Please make a password with at least ${passwordMinLength} characters.`
      : password.length === 0
        ? 'Please type your password.'
        : signingUp && !consented && !ticked
          ? tickFirst
          : '';

  const [googleProblem, setGoogleProblem] = useState('');
  async function google() {
    if (running.current) return;
    if (signingUp && !consented && !ticked) {
      setGoogleProblem(tickFirst);
      return;
    }
    running.current = true;
    setBusy(true);
    setGoogleProblem('');
    try {
      // The browser leaves for Google, so the button stays busy.
      await startGoogle({
        next,
        consentedAt: signingUp ? consentedAt || new Date().toISOString() : undefined,
      });
    } catch (error) {
      setGoogleProblem(error instanceof AccountProblem ? error.message : somethingWentWrong);
      running.current = false;
      setBusy(false);
    }
  }
  const parentOk =
    signingUp && !consented ? (
      <ParentOk
        checked={ticked}
        onChange={(checked) => {
          setTicked(checked);
          setProblem('');
          setGoogleProblem('');
        }}
      />
    ) : null;

  async function submit() {
    if (running.current) return;
    if (missing) {
      setProblem(missing);
      return;
    }
    running.current = true;
    setBusy(true);
    setProblem('');
    try {
      if (signingUp)
        await ctrl.fetch(signUp, { email, password, consentedAt: consentedAt || undefined });
      else await ctrl.fetch(logIn, { email, password });
      if (mounted.current) onDone();
    } catch (error) {
      setProblem(error instanceof AccountProblem ? error.message : somethingWentWrong);
    } finally {
      running.current = false;
      setBusy(false);
    }
  }

  return (
    <Stack gap="4">
      {withGoogle ? (
        <>
          {parentOk}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Continue with Google"
            accessibilityState={{ disabled: busy }}
            disabled={busy}
            onPress={google}
            style={({ pressed }) => [styles.google, pressed && styles.pressed, busy && styles.busy]}
          >
            <Image source={googleG} style={styles.g} accessible={false} />
            <Text role="body" style={styles.googleText}>
              Continue with Google
            </Text>
          </Pressable>
          {googleProblem ? (
            <Text role="body" testID="google-problem" aria-live="polite">
              ⚠️ {googleProblem}
            </Text>
          ) : null}
          <Inline gap="3" align="center" wrap="nowrap">
            <View style={styles.rule} />
            <Text role="bodySm" tone="secondary">
              or use your email
            </Text>
            <View style={styles.rule} />
          </Inline>
        </>
      ) : null}
      <Stack gap="2">
        <Text role="label" nativeID="account-email">
          Your email
        </Text>
        <Input
          size="lg"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            setProblem('');
          }}
          placeholder="you@example.com"
          accessibilityLabelledBy="account-email"
          inputMode="email"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
        />
      </Stack>
      <Stack gap="2">
        <Text role="label" nativeID="account-password">
          {signingUp ? `Make a password (${passwordMinLength} or more characters)` : 'Password'}
        </Text>
        <Input
          size="lg"
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setProblem('');
          }}
          onSubmitEditing={submit}
          placeholder="Password"
          accessibilityLabelledBy="account-password"
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete={signingUp ? 'new-password' : 'current-password'}
        />
      </Stack>
      {withGoogle ? null : parentOk}
      {problem ? (
        <Text role="body" testID="account-problem" aria-live="polite">
          ⚠️ {problem}
        </Text>
      ) : null}
      <Inline justify="end">
        <Button tone="accent" size="lg" disabled={busy} onPress={submit}>
          {signingUp ? 'Create account' : 'Log in'}
        </Button>
      </Inline>
    </Stack>
  );
}

const styles = StyleSheet.create({
  google: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    minHeight: 52,
    paddingHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#7477',
    backgroundColor: '#fff',
  },
  pressed: { backgroundColor: '#f2f2f2' },
  busy: { opacity: 0.6 },
  g: { width: 20, height: 20 },
  googleText: { color: '#1f1f1f', fontWeight: '600' },
  rule: { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: '#8885' },
});
