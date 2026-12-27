import { useController } from '@data-client/react';
import { Button, Inline, Input, Stack, Text } from '@reactive/silk-native';
import { useEffect, useRef, useState } from 'react';

import { ParentOk } from '@/family/PromiseList';

import { PasswordField } from './PasswordField';
import { logIn, passwordMinLength, signUp } from './session';
import { useAccountSubmit } from './useAccountSubmit';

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
  // A parent who leaves while the form is still sending stays where they went.
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const { send, busy, problem, setProblem } = useAccountSubmit();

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
          ? 'Please tick the box to say you’re the parent or guardian and agree.'
          : '';

  function submit() {
    if (missing) {
      setProblem(missing);
      return;
    }
    void send(async () => {
      if (signingUp)
        await ctrl.fetch(signUp, { email, password, consentedAt: consentedAt || undefined });
      else await ctrl.fetch(logIn, { email, password });
      if (mounted.current) onDone();
    });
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
      <PasswordField
        isNew={signingUp}
        id="account-password"
        label={signingUp ? `Make a password (${passwordMinLength} or more characters)` : 'Password'}
        value={password}
        onChange={(text) => {
          setPassword(text);
          setProblem('');
        }}
        onSubmit={submit}
      />
      {signingUp && !consented ? <ParentOk checked={ticked} onChange={setTicked} /> : null}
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
