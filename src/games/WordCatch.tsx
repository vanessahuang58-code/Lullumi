import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { useEffect } from 'react';
import { StyleSheet } from 'react-native';

import { hush, say } from '@/reading/speech';

import type { Grade } from './content';
import { playful } from '@/theme/palette';
import { buttonGlow } from '@/ui/buttonGlow';
import { GameShell, RoundDone } from './GameShell';
import type { GameInfo } from './games';
import { catchRound } from './rounds';
import { usePractice } from './usePractice';
import { useRound } from './useRound';

/** Word Catch: hear a word from the child's books, then catch the star that says it. */
export function WordCatch({ game, grade }: { readonly game: GameInfo; readonly grade: Grade }) {
  const practice = usePractice(grade);
  const round = useRound(() => catchRound(practice()), { words: true });
  const question = round.question;

  useEffect(() => {
    if (question) say(question.answer);
  }, [question]);
  useEffect(() => hush, []);

  if (!question) {
    return (
      <GameShell game={game} at={round.of} of={round.of}>
        <RoundDone stars={round.stars ?? 0} onAgain={round.again} />
      </GameShell>
    );
  }
  const { answer, choices } = question;
  return (
    <GameShell game={game} at={round.at} of={round.of} feedback={round.feedback}>
      <Stack gap="5" align="center">
        <Button
          tone="accent"
          size="lg"
          accessibilityLabel="Hear the word again"
          onPress={() => say(answer)}
        >
          🔊 Hear the word
        </Button>
        <Inline gap="4" justify="center" wrap="wrap">
          {choices.map((choice) => (
            <Button
              key={choice}
              tone="accent"
              variant="soft"
              size="lg"
              style={[styles.star, buttonGlow.bright]}
              disabled={round.cheering}
              accessibilityLabel={`Catch ${choice}`}
              onPress={() => {
                if (choice === answer) {
                  round.correct();
                  return;
                }
                round.miss(`That one says “${choice}”. Listen again!`);
                say(answer);
              }}
            >
              <Text role="headingSm" style={styles.playful}>{`⭐ ${choice}`}</Text>
            </Button>
          ))}
        </Inline>
        {round.canSkip ? (
          <Button variant="ghost" tone="neutral" onPress={round.skip}>
            {`It was “${answer}”. Next one →`}
          </Button>
        ) : null}
      </Stack>
    </GameShell>
  );
}

const styles = StyleSheet.create({
  playful: { fontFamily: playful },
  star: { minWidth: 150, minHeight: 80, justifyContent: 'center' },
});
