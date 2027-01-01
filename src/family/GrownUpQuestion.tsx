import { Button, Inline, Input, Stack, Text } from '@reactive/silk-native';

import { SettingLabel } from '@/ui/InfoTip';

import { useGrownUpQuestion } from './useGrownUpQuestion';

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

/** Asks a question only a grown-up can answer, then calls `onPass`. */
export function GrownUpQuestion({
  onPass,
  about,
  words = englishGrownUpQuestion,
}: {
  readonly onPass: () => void;
  /** Why a grown-up is needed, behind an ⓘ. */
  readonly about?: string;
  readonly words?: GrownUpQuestionWords;
}) {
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
