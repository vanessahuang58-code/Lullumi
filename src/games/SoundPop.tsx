import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { useEffect } from 'react';
import { StyleSheet } from 'react-native';

import { say } from '@/reading/speech';

import type { Grade } from './content';
import { Feedback, GameShell, RoundDone } from './GameShell';
import type { GameInfo } from './games';
import { soundRound } from './rounds';
import { playClip } from './sounds';
import { useRound } from './useRound';

/** Misses before "Next one" shows, so nobody gets stuck. */
const missesBeforeSkip = 2;

/** Sound Pop: hear a letter's sound, then pop the bubble with that letter. */
export function SoundPop({ game, grade }: { readonly game: GameInfo; readonly grade: Grade }) {
  const round = useRound(() => soundRound(grade));
  const question = round.question;

  useEffect(() => {
    if (question) playClip(question.answer.clip);
  }, [question]);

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
          tone="accent"
          size="lg"
          accessibilityLabel="Hear the sound again"
          onPress={() => playClip(answer.clip)}
        >
          🔊 Hear the sound
        </Button>
        <Inline gap="4" justify="center" wrap="wrap">
          {choices.map((choice) => (
            <Button
              key={choice.letters}
              tone="accent"
              variant="soft"
              size="lg"
              style={styles.bubble}
              accessibilityLabel={`Letter ${choice.letters}`}
              onPress={() => {
                if (choice === answer) {
                  round.correct();
                  return;
                }
                round.miss(`Not quite! Listen: it starts “${answer.like}”.`);
                playClip(answer.clip);
                say(answer.like);
              }}
            >
              <Text role="headingXl">{choice.letters}</Text>
            </Button>
          ))}
        </Inline>
        {round.feedback ? <Feedback {...round.feedback} /> : null}
        {round.misses >= missesBeforeSkip && !round.feedback?.good ? (
          <Button variant="ghost" tone="neutral" onPress={round.skip}>
            {`It was “${answer.letters}”. Next one →`}
          </Button>
        ) : null}
      </Stack>
    </GameShell>
  );
}

const styles = StyleSheet.create({
  bubble: { width: 96, height: 96, borderRadius: 48, justifyContent: 'center' },
});
