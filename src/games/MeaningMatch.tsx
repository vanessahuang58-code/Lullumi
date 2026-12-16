import { Button, Heading, Stack } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import { say } from '@/reading/speech';

import type { Grade } from './content';
import { Feedback, GameShell, RoundDone } from './GameShell';
import type { GameInfo } from './games';
import { meaningRound } from './rounds';
import { useRound } from './useRound';

/** Misses before "Next one" shows, so nobody gets stuck. */
const missesBeforeSkip = 2;

/** Meaning Match: read a word, then pick what it means. */
export function MeaningMatch({ game, grade }: { readonly game: GameInfo; readonly grade: Grade }) {
  const round = useRound(() => meaningRound(grade));
  const question = round.question;
  if (!question || round.stars !== undefined) {
    return (
      <GameShell game={game} at={round.of} of={round.of}>
        <RoundDone stars={round.stars ?? 0} onAgain={round.again} />
      </GameShell>
    );
  }
  const { answer, choices } = question;
  return (
    <GameShell game={game} at={round.at} of={round.of}>
      <Stack gap="5" align="center">
        <Button
          variant="ghost"
          tone="accent"
          size="lg"
          accessibilityLabel={`Hear ${answer.word}`}
          onPress={() => say(answer.word)}
        >
          <Heading level="2" size="xl">
            {answer.word}
          </Heading>
        </Button>
        <Stack gap="3" style={styles.choices}>
          {choices.map((choice) => (
            <Button
              key={choice.word}
              tone="accent"
              variant="soft"
              size="lg"
              style={styles.choice}
              onPress={() => {
                if (choice === answer) round.correct();
                else round.miss(`Hmm, that one means “${choice.word}”. Try another!`);
              }}
            >
              {choice.meaning}
            </Button>
          ))}
        </Stack>
        {round.feedback ? <Feedback {...round.feedback} /> : null}
        {round.misses >= missesBeforeSkip && !round.feedback?.good ? (
          <Button variant="ghost" tone="neutral" onPress={round.skip}>
            {`It means: ${answer.meaning} Next one →`}
          </Button>
        ) : null}
      </Stack>
    </GameShell>
  );
}

const styles = StyleSheet.create({
  choices: { width: '100%', maxWidth: 520 },
  choice: { minHeight: 64, justifyContent: 'flex-start' },
});
