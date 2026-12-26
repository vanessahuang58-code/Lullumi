import { useSuspense } from '@data-client/react';
import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { hush, say } from '@/reading/speech';
import { getVocab, levelOf } from '@/reading/vocab';

import { pictureRound, topics, type Topic } from './categories';
import type { Grade } from './content';
import { playful } from '@/theme/palette';
import { buttonGlow } from '@/ui/buttonGlow';
import { GameShell, RoundDone } from './GameShell';
import type { GameInfo } from './games';
import { useRound } from './useRound';

/** What Dream says while the child picks a topic. */
const pickTopic = { text: 'Pick a topic, and let’s play!', good: false } as const;

/** Picture Match: pick a topic, like Animals, then match each picture to its word. */
export function PictureMatch({ game, grade }: { readonly game: GameInfo; readonly grade: Grade }) {
  const [topic, setTopic] = useState<Topic | undefined>(undefined);
  useEffect(() => hush, []);
  if (!topic) {
    return (
      <GameShell game={game} at={0} of={0} feedback={pickTopic}>
        <Stack gap="4" align="center">
          <Inline gap="3" justify="center" wrap="wrap">
            {topics.map((choice) => (
              <Button
                key={choice.id}
                tone="accent"
                variant="soft"
                size="lg"
                style={[styles.topic, buttonGlow.bright]}
                accessibilityLabel={choice.title}
                onPress={() => setTopic(choice)}
              >
                <Stack gap="1" align="center">
                  <Text role="headingXl" accessible={false}>
                    {choice.icon}
                  </Text>
                  <Text role="body">{choice.title}</Text>
                </Stack>
              </Button>
            ))}
          </Inline>
        </Stack>
      </GameShell>
    );
  }
  return (
    <TopicRound
      key={topic.id}
      game={game}
      grade={grade}
      topic={topic}
      onTopics={() => setTopic(undefined)}
    />
  );
}

function TopicRound({
  game,
  grade,
  topic,
  onTopics,
}: {
  readonly game: GameInfo;
  readonly grade: Grade;
  readonly topic: Topic;
  readonly onTopics: () => void;
}) {
  const vocab = useSuspense(getVocab);
  const met = new Set(vocab.met.map((entry) => entry.word));
  const round = useRound(() => pictureRound(topic, levelOf(vocab, grade), met), { words: true });
  const question = round.question;
  const title = { ...game, title: `${game.title}: ${topic.title}` };

  if (!question) {
    return (
      <GameShell game={title} at={round.of} of={round.of}>
        <Stack gap="3">
          <RoundDone stars={round.stars ?? 0} onAgain={round.again} />
          <Button variant="ghost" tone="accent" size="lg" onPress={onTopics}>
            🔀 Pick another topic
          </Button>
        </Stack>
      </GameShell>
    );
  }
  const { answer, choices } = question;
  return (
    <GameShell game={title} at={round.at} of={round.of} feedback={round.feedback}>
      <Stack gap="5" align="center">
        <View style={styles.halo}>
          <Text role="headingXl" style={styles.picture} accessibilityLabel="Which word is this?">
            {answer.picture}
          </Text>
        </View>
        <Inline gap="3" justify="center" wrap="wrap">
          {choices.map((choice) => (
            <Button
              key={choice.word}
              tone="accent"
              variant="soft"
              size="lg"
              style={[styles.word, buttonGlow.bright]}
              disabled={round.cheering}
              onPress={() => {
                if (choice === answer) {
                  say(answer.word);
                  round.correct();
                  return;
                }
                round.miss(`That says “${choice.word}”. Try another!`);
                say(choice.word);
              }}
            >
              <Text role="headingSm" style={styles.playful}>
                {choice.word}
              </Text>
            </Button>
          ))}
        </Inline>
        {round.canSkip ? (
          <Button variant="ghost" tone="neutral" onPress={round.skip}>
            {`It was “${answer.word}”. Next one →`}
          </Button>
        ) : (
          <Button variant="ghost" tone="accent" size="lg" onPress={() => say(answer.word)}>
            🔊 Help me
          </Button>
        )}
      </Stack>
    </GameShell>
  );
}

const styles = StyleSheet.create({
  playful: { fontFamily: playful },
  topic: { minWidth: 132, minHeight: 112, justifyContent: 'center' },
  picture: { fontSize: 88, lineHeight: 112 },
  // The picture sits in a soft circle of light, like a moon.
  halo: {
    width: 168,
    height: 168,
    borderRadius: 84,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(230, 236, 255, 0.35)',
    borderWidth: 1.5,
    borderColor: 'rgba(170, 190, 255, 0.85)',
    boxShadow: '0 0 28px 6px rgba(150, 170, 255, 0.45)',
  },
  word: { minWidth: 140, minHeight: 72, justifyContent: 'center' },
});
