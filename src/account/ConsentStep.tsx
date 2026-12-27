import { useController } from '@data-client/react';
import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet } from 'react-native';

import { ParentOk, PromiseList } from '@/family/PromiseList';

import { AccountProblem, deleteAccount, giveConsent, somethingWentWrong } from './session';

/**
 * For a parent signed in without their OK to the privacy promise yet (a
 * first Google sign-in from the login page): they give it, or say no thanks,
 * which deletes the account Google just made.
 */
export function ConsentStep({
  onDone,
  onDeleted,
}: {
  readonly onDone: () => void;
  readonly onDeleted: () => void;
}) {
  const ctrl = useController();
  const [ticked, setTicked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');
  const [askingToRemove, setAskingToRemove] = useState(false);
  const running = useRef(false);
  // A parent who leaves while this runs stays where they went.
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  async function run(work: () => Promise<unknown>, then: () => void) {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    setProblem('');
    try {
      await work();
      if (mounted.current) then();
    } catch (error) {
      setProblem(error instanceof AccountProblem ? error.message : somethingWentWrong);
    } finally {
      running.current = false;
      setBusy(false);
    }
  }

  function finish() {
    if (!ticked) {
      setProblem('Please tick the box to say you’re the parent or guardian and agree.');
      return;
    }
    void run(() => ctrl.fetch(giveConsent), onDone);
  }

  return (
    <Stack gap="5">
      <Text role="body" style={styles.center}>
        One last step: here’s what we keep and why. Tap any line for more.
      </Text>
      <PromiseList />
      <ParentOk
        checked={ticked}
        onChange={(checked) => {
          setTicked(checked);
          setProblem('');
        }}
      />
      {problem ? (
        <Text role="body" testID="consent-problem" aria-live="polite">
          ⚠️ {problem}
        </Text>
      ) : null}
      {askingToRemove ? (
        <Stack gap="3">
          <Text role="body">
            Remove the account you just made? Your email goes away, and you can still use Lullumi
            without an account.
          </Text>
          <Inline gap="3" justify="end" wrap="wrap">
            <Button
              variant="soft"
              tone="neutral"
              size="lg"
              disabled={busy}
              onPress={() => setAskingToRemove(false)}
            >
              Go back
            </Button>
            <Button
              tone="accent"
              size="lg"
              disabled={busy}
              onPress={() => void run(() => ctrl.fetch(deleteAccount), onDeleted)}
            >
              Yes, remove it
            </Button>
          </Inline>
        </Stack>
      ) : (
        <Inline gap="3" justify="end" wrap="wrap">
          <Button
            variant="ghost"
            tone="neutral"
            size="lg"
            disabled={busy}
            onPress={() => setAskingToRemove(true)}
          >
            No thanks, remove my account
          </Button>
          <Button tone="accent" size="lg" disabled={busy} onPress={finish}>
            Finish
          </Button>
        </Inline>
      )}
    </Stack>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
});
