import { useController } from '@data-client/react';
import { Button, Checkbox, Inline, Input, Stack, Text } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { createElement, type ReactNode, useEffect, useRef, useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';

import appleLogo from '@/assets/account/apple-logo.svg';
import googleG from '@/assets/account/google-g.svg';
import { ParentOk } from '@/family/PromiseList';

import {
  AccountProblem,
  appleReady,
  googleReady,
  logIn,
  passwordMinLength,
  rememberedEmail,
  remembersLogin,
  signUp,
  type SignInCompany,
  somethingWentWrong,
  startGoogle,
} from './session';

export type AccountMode = 'signup' | 'login';

const emailShape = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** "Continue with Google" and "Continue with Apple" show on the website once switched on. */
const onWeb = Platform.OS === 'web';
const withGoogle = googleReady && onWeb;
const withApple = appleReady && onWeb;
const withCompany = withGoogle || withApple;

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
  const [email, setEmail] = useState(rememberedEmail);
  const [rememberMe, setRememberMe] = useState(remembersLogin);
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
  async function google(company: SignInCompany) {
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
        company,
        next,
        rememberMe,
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
        await ctrl.fetch(signUp, {
          email,
          password,
          consentedAt: consentedAt || undefined,
          rememberMe,
        });
      else await ctrl.fetch(logIn, { email, password, rememberMe });
      if (rememberMe) void offerToSavePassword(email, password);
      if (mounted.current) onDone();
    } catch (error) {
      setProblem(error instanceof AccountProblem ? error.message : somethingWentWrong);
    } finally {
      running.current = false;
      setBusy(false);
    }
  }

  // It applies to Google and Apple too, so with them it sits above all the ways in.
  const rememberBox = (
    <Checkbox checked={rememberMe} onCheckedChange={(c) => setRememberMe(c === true)}>
      <Text role="body">Remember me on this device</Text>
    </Checkbox>
  );

  return (
    <PasswordForm onSubmit={submit}>
      <Stack gap="4">
        {withCompany ? (
          <>
            {parentOk}
            {rememberBox}
            {withApple ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Continue with Apple"
                accessibilityState={{ disabled: busy }}
                disabled={busy}
                onPress={() => google('apple')}
                style={({ pressed }) => [
                  styles.company,
                  styles.apple,
                  pressed && styles.applePressed,
                  busy && styles.busy,
                ]}
              >
                <Image source={appleLogo} style={styles.logo} accessible={false} />
                <Text role="body" style={styles.appleText}>
                  Continue with Apple
                </Text>
              </Pressable>
            ) : null}
            {withGoogle ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Continue with Google"
                accessibilityState={{ disabled: busy }}
                disabled={busy}
                onPress={() => google('google')}
                style={({ pressed }) => [
                  styles.company,
                  styles.google,
                  pressed && styles.pressed,
                  busy && styles.busy,
                ]}
              >
                <Image source={googleG} style={styles.logo} accessible={false} />
                <Text role="body" style={styles.googleText}>
                  Continue with Google
                </Text>
              </Pressable>
            ) : null}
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
            autoComplete="username"
            textContentType="username"
            nativeID="account-email-box"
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
            textContentType={signingUp ? 'newPassword' : 'password'}
            nativeID="account-password-box"
          />
        </Stack>
        {withCompany ? null : rememberBox}
        {withCompany ? null : parentOk}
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
    </PasswordForm>
  );
}

const styles = StyleSheet.create({
  company: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    minHeight: 52,
    paddingHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1,
  },
  google: { borderColor: '#7477', backgroundColor: '#fff' },
  apple: { borderColor: '#000', backgroundColor: '#000' },
  applePressed: { backgroundColor: '#333' },
  appleText: { color: '#fff', fontWeight: '600' },
  pressed: { backgroundColor: '#f2f2f2' },
  busy: { opacity: 0.6 },
  logo: { width: 20, height: 20 },
  googleText: { color: '#1f1f1f', fontWeight: '600' },
  rule: { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: '#8885' },
});

/**
 * On the web, a real form around the email and password, so the browser's
 * password saver notices them, offers to save them and fills them in next
 * time. Lullumi never keeps the password itself.
 */
function PasswordForm({
  onSubmit,
  children,
}: {
  readonly onSubmit: () => void;
  readonly children: ReactNode;
}) {
  if (Platform.OS !== 'web') return children;
  return createElement(
    'form',
    {
      style: { display: 'contents' },
      onSubmit: (event: { preventDefault: () => void }) => {
        event.preventDefault();
        onSubmit();
      },
    },
    children,
  );
}

/** Asks browsers that can (Chrome, Edge, Android) to offer saving the password right away. */
async function offerToSavePassword(email: string, password: string): Promise<void> {
  const PasswordCredential = (globalThis as { PasswordCredential?: new (data: object) => unknown })
    .PasswordCredential;
  if (!PasswordCredential || !globalThis.navigator?.credentials) return;
  try {
    await navigator.credentials.store(
      new PasswordCredential({ id: email.trim(), password }) as Credential,
    );
  } catch {
    // The parent can still save it from the browser's own prompt.
  }
}
