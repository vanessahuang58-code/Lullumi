import { useController } from '@data-client/react';
import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { useState } from 'react';

import { PasswordField } from './PasswordField';
import { changePassword, passwordMinLength } from './session';
import { useAccountSubmit } from './useAccountSubmit';

/** A new password for the signed-in parent, who types the one they have now first. */
export function ChangePassword({ onClose }: { readonly onClose: () => void }) {
  const ctrl = useController();
  const [current, setCurrent] = useState('');
  const [password, setPassword] = useState('');
  const { send, busy, problem, setProblem } = useAccountSubmit();
  const [changed, setChanged] = useState(false);

  function submit() {
    if (current === '') return setProblem('Please type the password you have now.');
    if (password.length < passwordMinLength)
      return setProblem(
        `Please make a new password with at least ${passwordMinLength} characters.`,
      );
    void send(async () => {
      await ctrl.fetch(changePassword, { current, password });
      setChanged(true);
    });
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
      <PasswordField
        id="current-password"
        label="The password you have now"
        value={current}
        onChange={(text) => {
          setCurrent(text);
          setProblem('');
        }}
      />
      <PasswordField
        isNew
        id="new-password"
        label={`New password (${passwordMinLength} or more characters)`}
        value={password}
        onChange={(text) => {
          setPassword(text);
          setProblem('');
        }}
        onSubmit={submit}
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
