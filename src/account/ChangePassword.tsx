import { useController } from '@data-client/react';
import { Button, Inline, Input, Stack, Text } from '@reactive/silk-native';
import { useRef, useState } from 'react';

import { AccountProblem, changePassword, passwordMinLength, somethingWentWrong } from './session';

/** A new password for the signed-in parent, who types the one they have now first. */
export function ChangePassword({ onClose }: { readonly onClose: () => void }) {
  const ctrl = useController();
  const [current, setCurrent] = useState('');
  const [password, setPassword] = useState('');
  const [problem, setProblem] = useState('');
  const [busy, setBusy] = useState(false);
  const [changed, setChanged] = useState(false);
  const running = useRef(false);

  async function submit() {
    if (running.current) return;
    if (current === '') return setProblem('Please type the password you have now.');
    if (password.length < passwordMinLength)
      return setProblem(
        `Please make a new password with at least ${passwordMinLength} characters.`,
      );
    running.current = true;
    setBusy(true);
    setProblem('');
    try {
      await ctrl.fetch(changePassword, { current, password });
      setChanged(true);
    } catch (error) {
      setProblem(error instanceof AccountProblem ? error.message : somethingWentWrong);
    } finally {
      running.current = false;
      setBusy(false);
    }
  }

  if (changed) {
    return (
      <Inline gap="3" align="center" wrap="wrap">
        <Text role="body" aria-live="polite">
          ✓ Your password is changed.
        </Text>
        <Button variant="soft" tone="neutral" size="sm" onPress={onClose}>
          Done
        </Button>
      </Inline>
    );
  }

  return (
    <Stack gap="3">
      <Text role="label" nativeID="current-password">
        The password you have now
      </Text>
      <Input
        size="lg"
        value={current}
        onChangeText={(text) => {
          setCurrent(text);
          setProblem('');
        }}
        accessibilityLabelledBy="current-password"
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="current-password"
      />
      <Text role="label" nativeID="new-password">
        {`New password (${passwordMinLength} or more characters)`}
      </Text>
      <Input
        size="lg"
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          setProblem('');
        }}
        onSubmitEditing={submit}
        accessibilityLabelledBy="new-password"
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="new-password"
      />
      {problem ? (
        <Text role="body" testID="password-problem" aria-live="polite">
          ⚠️ {problem}
        </Text>
      ) : null}
      <Inline gap="3" wrap="wrap">
        <Button variant="soft" tone="neutral" size="sm" disabled={busy} onPress={onClose}>
          Cancel
        </Button>
        <Button tone="accent" size="sm" disabled={busy} onPress={submit}>
          Save new password
        </Button>
      </Inline>
    </Stack>
  );
}
