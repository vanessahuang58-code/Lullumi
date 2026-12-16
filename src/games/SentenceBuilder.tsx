import { Button, Card, Inline, Stack, Text } from '@reactive/silk-native';
import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';

import { say } from '@/reading/speech';

import type { Grade } from './content';
import { Feedback, GameShell, RoundDone } from './GameShell';
import type { GameInfo } from './games';
import { sentenceRound, sentenceWords, shuffle } from './rounds';
import { useRound } from './useRound';

/** Misses before "Next one" shows, so nobody gets stuck. */
const missesBeforeSkip = 2;

/** Sentence Builder: hear a sentence, then tap its word tiles in order. */
export function SentenceBuilder({
  game,
  grade,
}: {
  readonly game: GameInfo;
  readonly grade: Grade;
}) {
  const round = useRound(() => sentenceRound(grade));
  const sentence = round.question;

  useEffect(() => {
    if (sentence) say(sentence);
  }, [sentence]);

  if (!sentence || round.stars !== undefined) {
    return (
      <GameShell game={game} at={round.of} of={round.of}>
        <RoundDone stars={round.stars ?? 0} onAgain={round.again} />
      </GameShell>
    );
  }
  return (
    <GameShell game={game} at={round.at} of={round.of}>
      <Tiles
        key={`${round.at}:${sentence}`}
        sentence={sentence}
        onRight={round.correct}
        onWrong={() => round.miss('Almost! Listen again and fix the order.')}
      />
      {round.feedback ? <Feedback {...round.feedback} /> : null}
      {round.misses >= missesBeforeSkip && !round.feedback?.good ? (
        <Button variant="ghost" tone="neutral" onPress={round.skip}>
          {`It was: “${sentence}” Next one →`}
        </Button>
      ) : null}
    </GameShell>
  );
}

/** The word tiles of one sentence: tap one to place it, tap a placed one to take it back. */
function Tiles({
  sentence,
  onRight,
  onWrong,
}: {
  readonly sentence: string;
  readonly onRight: () => void;
  readonly onWrong: () => void;
}) {
  const words = sentenceWords(sentence);
  // Tiles are told apart by place, since a sentence can use a word twice.
  const [order] = useState(() => shuffle(words.map((_, i) => i)));
  const [placed, setPlaced] = useState<readonly number[]>([]);
  const [done, setDone] = useState(false);

  function place(tile: number) {
    const next = [...placed, tile];
    setPlaced(next);
    if (next.length < words.length) return;
    if (next.map((i) => words[i]).join(' ') === words.join(' ')) {
      setDone(true);
      onRight();
    } else {
      onWrong();
      setPlaced([]);
    }
  }

  return (
    <Stack gap="5" align="center">
      <Button tone="accent" size="lg" onPress={() => say(sentence)}>
        🔊 Hear the sentence
      </Button>
      <Card padding="4" radius="lg" style={styles.answer}>
        <Inline gap="2" wrap="wrap" align="center">
          {placed.length === 0 ? (
            <Text role="body" tone="secondary">
              Tap the words in order
            </Text>
          ) : (
            placed.map((tile, i) => (
              <Button
                key={tile}
                tone="accent"
                size="lg"
                disabled={done}
                accessibilityLabel={`Take back ${words[tile]}`}
                onPress={() => setPlaced(placed.filter((_, at) => at !== i))}
              >
                {words[tile]!}
              </Button>
            ))
          )}
        </Inline>
      </Card>
      <Inline gap="3" justify="center" wrap="wrap">
        {order
          .filter((tile) => !placed.includes(tile))
          .map((tile) => (
            <Button
              key={tile}
              tone="accent"
              variant="soft"
              size="lg"
              onPress={() => {
                say(words[tile]!);
                place(tile);
              }}
            >
              {words[tile]!}
            </Button>
          ))}
      </Inline>
    </Stack>
  );
}

const styles = StyleSheet.create({
  answer: { width: '100%', minHeight: 80, justifyContent: 'center' },
});
