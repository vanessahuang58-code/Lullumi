import { useController } from '@data-client/react';
import { Button, Heading, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet } from 'react-native';

import { ConsentStep } from '@/account/ConsentStep';
import { nextPage } from '@/account/nextPage';
import {
  AccountProblem,
  dropPendingConsent,
  finishGoogle,
  getAccount,
  somethingWentWrong,
} from '@/account/session';
import { afterSignIn } from '@/grownUpPin/afterSignIn';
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
  const [step, setStep] = useState<Step>(cancelled ? 'problem' : 'working');
  const [problem, setProblem] = useState(
    cancelled ? 'Sign-in was stopped before it finished.' : '',
  );
  // The one-time code works once, so it is never sent twice.
  const started = useRef(false);
  // A parent who leaves while this runs stays where they went.
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (cancelled) {
      // The OK ticked before leaving belongs to that trip only.
      dropPendingConsent();
      return;
    }
    // Without a code (a reload, once the code is used) the saved login says where to go.
    const finished = code ? ctrl.fetch(finishGoogle, { code }) : ctrl.fetch(getAccount);
    finished.then(
      (account) => {
        if (!mounted.current) return;
        if (!account.signedIn) {
          setStep('problem');
        } else if (account.consented) {
          router.replace(afterSignIn(next) as never);
        } else {
          // The code is used up, so a reload doesn't try it again.
          if (code) router.setParams({ code: undefined });
          setStep('consent');
        }
      },
      (error: unknown) => {
        if (!mounted.current) return;
        setProblem(error instanceof AccountProblem ? error.message : somethingWentWrong);
        setStep('problem');
      },
    );
  }, [code, cancelled, ctrl, next, router]);

  if (step === 'working') return <Waiting text="Signing you in…" />;
  if (step === 'consent')
    return (
      <ConsentStep
        onDone={() => router.replace(afterSignIn(next) as never)}
        onDeleted={() => router.replace('/')}
      />
    );
  return (
    <Stack gap="4" align="center">
      <Text role="body" testID="google-problem" style={styles.center}>
        ⚠️ {problem || 'That sign-in didn’t finish. Please try again.'}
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
