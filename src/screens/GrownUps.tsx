import { Button, Inline, Input, Stack, Text } from '@reactive/silk-native';
import { Stack as Screen } from 'expo-router';
import { Suspense, useState } from 'react';

import { useGrownUpQuestion } from '@/family/useGrownUpQuestion';
import { ParentControls } from '@/parents/ParentControls';
import { Glass } from '@/ui/Glass';
import { SkyPage } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';
import { useHydrated } from '@/ui/useHydrated';
import { Waiting } from '@/ui/Waiting';

const opening = 'Opening the settings…';

/**
 * Parent controls: what suits the child, bedtime, and safety and the parent's
 * account, behind a quick question a young child can't answer.
 */
export function GrownUps() {
  const hydrated = useHydrated();
  const [open, setOpen] = useState(false);
  return (
    <SkyPage wide>
      <Screen.Screen options={{ title: 'Parent controls' }} />
      {open ? (
        <Suspense fallback={<Waiting text={opening} />}>
          <ParentControls />
        </Suspense>
      ) : (
        <Glass>
          <Stack gap="5">
            <PageTitle replace>Parent controls</PageTitle>
            {/* The question is random, so it waits for the page to run. */}
            {hydrated ? (
              <GrownUpQuestion onPass={() => setOpen(true)} />
            ) : (
              <Waiting text={opening} />
            )}
          </Stack>
        </Glass>
      )}
    </SkyPage>
  );
}

function GrownUpQuestion({ onPass }: { readonly onPass: () => void }) {
  const { question, answer, setAnswer, wrong, check } = useGrownUpQuestion(onPass);

  return (
    <Stack gap="3">
      <Text role="label" nativeID="grown-up-question">
        Grown-ups only: what is {question}?
      </Text>
      <Inline gap="3" align="center" wrap="wrap">
        <Input
          size="lg"
          value={answer}
          onChangeText={setAnswer}
          onSubmitEditing={check}
          inputMode="numeric"
          accessibilityLabelledBy="grown-up-question"
          autoComplete="off"
          maxLength={3}
        />
        <Button tone="accent" size="lg" disabled={!answer.trim()} onPress={check}>
          Open
        </Button>
      </Inline>
      {wrong ? (
        <Text role="bodySm" tone="secondary" testID="wrong-answer">
          Not quite. Here is a new one.
        </Text>
      ) : null}
    </Stack>
  );
}
