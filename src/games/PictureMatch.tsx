import { useSuspense } from '@data-client/react';
import { Button, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';

import { hush, say } from '@/reading/speech';
import { getVocab, levelOf } from '@/reading/vocab';

import { pictureRound, topics, type Topic } from './categories';
import type { Grade } from './content';
import { Feedback, GameShell, RoundDone } from './GameShell';
import type { GameInfo } from './games';
import { useRound } from './useRound';

/** Picture Match: pick a topic, like Animals, then match each picture to its word. */
export function PictureMatch({ game, grade }: { readonly game: GameInfo; readonly grade: Grade }) {
  const [topic, setTopic] = useState<Topic | undefined>(undefined);
  useEffect(() => hush, []);
  if (!topic) {
    return (
      <GameShell game={game} at={0} of={0}>
        <Stack gap="4" align="center">
          <Heading level="2" size="md">
            Pick a topic
          </Heading>
          <Inline gap="3" justify="center" wrap="wrap">
            {topics.map((choice) => (
              <Button
                key={choice.id}
                tone="accent"
                variant="soft"
                size="lg"
                style={styles.topic}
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
    <GameShell game={title} at={round.at} of={round.of}>
      <Stack gap="5" align="center">
        <Text role="headingXl" style={styles.picture} accessibilityLabel="Which word is this?">
          {answer.picture}
        </Text>
        <Inline gap="3" justify="center" wrap="wrap">
          {choices.map((choice) => (
            <Button
              key={choice.word}
              tone="accent"
              variant="soft"
              size="lg"
              style={styles.word}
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
              <Text role="headingSm">{choice.word}</Text>
            </Button>
          ))}
        </Inline>
        {round.feedback ? <Feedback {...round.feedback} /> : null}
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
  topic: { minWidth: 132, minHeight: 112, justifyContent: 'center' },
  picture: { fontSize: 96, lineHeight: 120 },
  word: { minWidth: 140, minHeight: 72, justifyContent: 'center' },
});
