import { Button, Inline, Input, Stack, Text } from '@reactive/silk-native';
import { useState } from 'react';

import { EnterPin } from '@/grownUpPin/GrownUpGate';
import { hasPin } from '@/grownUpPin/pin';
import { useGrownUpQuestion } from '@/grownUpPin/useGrownUpQuestion';
import { SettingLabel } from '@/ui/InfoTip';

/** What the question says, in one language. */
export interface GrownUpQuestionWords {
  /** Asks a sum such as "12 × 3". */
  readonly ask: (sum: string) => string;
  readonly open: string;
  readonly notQuite: string;
}

export const englishGrownUpQuestion: GrownUpQuestionWords = {
  ask: (sum) => `Grown-ups only: what is ${sum}?`,
  open: 'Open',
  notQuite: 'Not quite. Here is a new one.',
};

type Asking = {
  readonly onPass: () => void;
  /** Why a grown-up is needed, behind an ⓘ. */
  readonly about?: string;
  readonly words?: GrownUpQuestionWords;
};

/** Asks for the grown-up PIN, or a question only a grown-up can answer where there is none, then calls `onPass`. */
export function GrownUpQuestion(props: Asking) {
  const [pin] = useState(hasPin);
  return pin ? <EnterPin onPass={props.onPass} /> : <SumQuestion {...props} />;
}

function SumQuestion({ onPass, about, words = englishGrownUpQuestion }: Asking) {
  const { question, answer, setAnswer, wrong, check } = useGrownUpQuestion(onPass);

  return (
    <Stack gap="3">
      <SettingLabel label={words.ask(question)} about={about} nativeID="grown-up-question" />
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
          {words.open}
        </Button>
      </Inline>
      {wrong ? (
        <Text role="bodySm" tone="secondary" testID="wrong-answer">
          {words.notQuite}
        </Text>
      ) : null}
    </Stack>
  );
}
