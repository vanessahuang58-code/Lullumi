import { useController } from '@data-client/react';
import { Button, Heading, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet } from 'react-native';

import { ConsentStep } from '@/account/ConsentStep';
import { nextPage } from '@/account/nextPage';
import { AccountProblem, finishGoogle, somethingWentWrong } from '@/account/session';
import { Loaded } from '@/ui/Loaded';
import { Page } from '@/ui/Page';
import { Waiting } from '@/ui/Waiting';

/** Where Google sends a parent back after they pick their Google account. */
export function BackFromGoogle() {
  return (
    <Page>
      <Screen.Screen options={{ title: 'Signing you in' }} />
      <Stack gap="5">
        <Text role="body" style={styles.fox} accessible={false}>
          🦊
        </Text>
        <Heading level="1" size="lg" style={styles.center}>
          Welcome, grown-up
        </Heading>
        <Loaded text="Signing you in…">
          <Finish />
        </Loaded>
      </Stack>
    </Page>
  );
}

type Step = 'working' | 'consent' | 'problem';

function Finish() {
  const ctrl = useController();
  const router = useRouter();
  const params = useLocalSearchParams<{ next?: string; code?: string; error?: string }>();
  const next = nextPage(params.next);
  const code = typeof params.code === 'string' ? params.code : '';
  const cancelled = typeof params.error === 'string';
  const [step, setStep] = useState<Step>(code && !cancelled ? 'working' : 'problem');
  const [problem, setProblem] = useState(
    cancelled ? 'Google sign-in was stopped before it finished.' : '',
  );
  // The one-time code works once, so it is never sent twice.
  const started = useRef(false);

  useEffect(() => {
    if (started.current || !code || cancelled) return;
    started.current = true;
    ctrl.fetch(finishGoogle, { code }).then(
      (account) => {
        if (account.consented) router.replace(next as never);
        else setStep('consent');
      },
      (error: unknown) => {
        setProblem(error instanceof AccountProblem ? error.message : somethingWentWrong);
        setStep('problem');
      },
    );
  }, [code, cancelled, ctrl, next, router]);

  if (step === 'working') return <Waiting text="Signing you in…" />;
  if (step === 'consent')
    return (
      <ConsentStep
        onDone={() => router.replace(next as never)}
        onDeleted={() => router.replace('/')}
      />
    );
  return (
    <Stack gap="4" align="center">
      <Text role="body" testID="google-problem" style={styles.center}>
        ⚠️ {problem || 'That Google sign-in didn’t finish. Please try again.'}
      </Text>
      <Link href={{ pathname: '/login', params: { next } }} replace asChild>
        <Button tone="accent" size="lg">
          Try again
        </Button>
      </Link>
      <Link href="/" replace asChild>
        <Button variant="ghost" tone="neutral" size="lg">
          Back home
        </Button>
      </Link>
    </Stack>
  );
}

const styles = StyleSheet.create({
  fox: { fontSize: 72, lineHeight: 84, textAlign: 'center' },
  center: { textAlign: 'center' },
});
