import { useController } from '@data-client/react';
import { Button, Card, Checkbox, Inline, Input, Stack, Text } from '@reactive/silk-native';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { brand } from '@/theme/palette';

import { AccountProblem, logIn, passwordMinLength, signUp } from './session';

export type AccountMode = 'signup' | 'login';

const emailShape = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Email and password, to make a parent account or log in to one. Sign-up
 * asks the parent's OK to the privacy promise unless they gave it just
 * before (`consented`).
 */
export function AccountForm({
  mode,
  consented = false,
  onDone,
}: {
  readonly mode: AccountMode;
  readonly consented?: boolean;
  readonly onDone: () => void;
}) {
  const ctrl = useController();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(consented);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');

  const signingUp = mode === 'signup';
  const ready =
    emailShape.test(email.trim()) &&
    password.length >= (signingUp ? passwordMinLength : 1) &&
    (!signingUp || agreed);

  async function submit() {
    if (!ready || busy) return;
    setBusy(true);
    setProblem('');
    try {
      await ctrl.fetch(signingUp ? signUp : logIn, { email, password });
      onDone();
    } catch (error) {
      setProblem(
        error instanceof AccountProblem
          ? error.message
          : 'Something went wrong. Please check your connection and try again.',
      );
    } finally {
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
      {signingUp && !consented ? (
        <Card padding="4" radius="lg" style={[styles.agree, agreed && styles.agreeOn]}>
          <Checkbox checked={agreed} onCheckedChange={(c) => setAgreed(c === true)}>
            <Text role="body" style={styles.shrink}>
              I’m my child’s parent or legal guardian, and I agree to Lullumi’s privacy promise and
              terms.
            </Text>
          </Checkbox>
        </Card>
      ) : null}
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

const styles = StyleSheet.create({
  agree: { borderWidth: 2, borderColor: 'transparent' },
  agreeOn: { borderColor: brand.honey },
  shrink: { flexShrink: 1, flexGrow: 1 },
});
