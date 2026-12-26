import { Button, Inline, Input, Stack, Text } from '@reactive/silk-native';
import { useState } from 'react';

/** A number from `low` to `high`. */
const randomFrom = (low: number, high: number) =>
  low + Math.floor(Math.random() * (high - low + 1));
const newFactors = () => [randomFrom(12, 19), randomFrom(3, 9)] as const;

/** A two-digit multiplication: a quick sum for a grown-up, past a young child's times tables. */
export function GrownUpQuestion({ onPass }: { readonly onPass: () => void }) {
  const [[a, b], setFactors] = useState(newFactors);
  const [answer, setAnswer] = useState('');
  const [wrong, setWrong] = useState(false);

  function check() {
    if (Number(answer.trim()) === a * b) return onPass();
    setWrong(true);
    setAnswer('');
    setFactors(newFactors());
  }

  return (
    <Stack gap="3">
      <Text role="label" nativeID="grown-up-question">
        Grown-ups only: what is {a} × {b}?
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
