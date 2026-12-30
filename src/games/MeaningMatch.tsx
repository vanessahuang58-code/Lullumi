import { Button, Heading, Inline, Stack } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import { say } from '@/reading/speech';
import { isPracticeWord } from '@/reading/vocab';

import type { Grade } from './content';
import { buttonGlow } from '@/ui/buttonGlow';
import { ReadToMe } from '@/ui/ReadToMe';
import { useWordToRead } from '@/ui/useWordToRead';
import { GameShell, RoundDone } from './GameShell';
import type { GameInfo } from './games';
import { meaningRound, type MeaningQuestion } from './rounds';
import { usePractice } from './usePractice';
import { useRound, type Round } from './useRound';

/** Meaning Match: read a word, then pick what it means. */
export function MeaningMatch({ game, grade }: { readonly game: GameInfo; readonly grade: Grade }) {
  const practice = usePractice(grade, isPracticeWord);
  const round = useRound(() => meaningRound(practice()), { words: true });
  const question = round.question;
  if (!question) {
    return (
      <GameShell game={game} at={round.of} of={round.of}>
        <RoundDone stars={round.stars ?? 0} onAgain={round.again} />
      </GameShell>
    );
  }
  return (
    <GameShell game={game} at={round.at} of={round.of} feedback={round.feedback}>
      <PickMeaning round={round} question={question} />
    </GameShell>
  );
}

/** A word, and the meanings to pick from. */
export function PickMeaning({
  round,
  question: { answer, choices },
}: {
  readonly round: Round<MeaningQuestion>;
  readonly question: MeaningQuestion;
}) {
  const wordStyle = useWordToRead(answer.word);
  return (
    <Stack gap="5" align="center">
      <Button
        variant="ghost"
        tone="accent"
        size="lg"
        style={styles.word}
        accessibilityLabel={`Hear ${answer.word}`}
        onPress={() => say(answer.word)}
      >
        <Heading level="2" size="xl" style={wordStyle}>
          {answer.word}
        </Heading>
      </Button>
      <Stack gap="3" style={styles.choices}>
        {choices.map((choice) => (
          // Hearing a meaning doesn't give the answer away, so each one has a speaker.
          <Inline key={choice.word} gap="3" align="center" wrap="nowrap">
            <Button
              tone="accent"
              variant="soft"
              size="lg"
              style={[styles.choice, buttonGlow.bright]}
              disabled={round.cheering}
              onPress={() => {
                if (choice === answer) round.correct();
                else round.miss(`Hmm, that one means “${choice.word}”. Try another!`);
              }}
            >
              {choice.meaning}
            </Button>
            <ReadToMe size="small" text={choice.meaning} />
          </Inline>
        ))}
      </Stack>
      {round.canSkip ? (
        <Button variant="ghost" tone="neutral" onPress={round.skip}>
          {`It means: ${answer.meaning} Next one →`}
        </Button>
      ) : null}
    </Stack>
  );
}

const styles = StyleSheet.create({
  word: { alignSelf: 'center' },
  choices: { width: '100%', maxWidth: 520 },
  choice: { flex: 1, minHeight: 64, justifyContent: 'flex-start' },
});
