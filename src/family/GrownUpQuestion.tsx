import { Button, Inline, Input, Stack, Text } from '@reactive/silk-native';

import { useGrownUpQuestion } from './useGrownUpQuestion';

/** The quick question that keeps little hands out, with its answer box. */
export function GrownUpQuestion({ onPass }: { readonly onPass: () => void }) {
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
