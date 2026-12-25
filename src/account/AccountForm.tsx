import { useController } from '@data-client/react';
import { Button, Inline, Input, Stack, Text } from '@reactive/silk-native';
import { useRef, useState } from 'react';

import { ParentOk } from '@/family/PromiseList';

import { AccountProblem, logIn, passwordMinLength, signUp, somethingWentWrong } from './session';

export type AccountMode = 'signup' | 'login';

const emailShape = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Email and password, to make a parent account or log in to one. Sign-up
 * asks the parent's OK to the privacy promise unless they gave it just
 * before, at `consentedAt`.
 */
export function AccountForm({
  mode,
  consentedAt = '',
  onDone,
}: {
  readonly mode: AccountMode;
  readonly consentedAt?: string;
  readonly onDone: () => void;
}) {
  const ctrl = useController();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [ticked, setTicked] = useState(false);
  const running = useRef(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');

  const signingUp = mode === 'signup';
  const consented = consentedAt !== '';
  const ready =
    emailShape.test(email.trim()) &&
    password.length >= (signingUp ? passwordMinLength : 1) &&
    (!signingUp || consented || ticked);

  async function submit() {
    if (!ready || running.current) return;
    running.current = true;
    setBusy(true);
    setProblem('');
    try {
      if (signingUp)
        await ctrl.fetch(signUp, { email, password, consentedAt: consentedAt || undefined });
      else await ctrl.fetch(logIn, { email, password });
      onDone();
    } catch (error) {
      setProblem(error instanceof AccountProblem ? error.message : somethingWentWrong);
    } finally {
      running.current = false;
      setBusy(false);
    }
  }

  return (
    <Stack gap="4">
      <Stack gap="2">
        <Text role="label" nativeID="account-email">
          Your email
        </Text>
        <Input
          size="lg"
          value={email}
          onChangeText={setEmail}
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
          {signingUp ? `Make a password (${passwordMinLength}+ letters or numbers)` : 'Password'}
        </Text>
        <Input
          size="lg"
          value={password}
          onChangeText={setPassword}
          onSubmitEditing={submit}
          placeholder="Password"
          accessibilityLabelledBy="account-password"
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete={signingUp ? 'new-password' : 'current-password'}
        />
      </Stack>
      {signingUp && !consented ? <ParentOk checked={ticked} onChange={setTicked} /> : null}
      {problem ? (
        <Text role="bodySm" tone="secondary" testID="account-problem">
          {problem}
        </Text>
      ) : null}
      <Inline justify="end">
        <Button tone="accent" size="lg" disabled={!ready || busy} onPress={submit}>
          {signingUp ? 'Create account' : 'Log in'}
        </Button>
      </Inline>
    </Stack>
  );
}
