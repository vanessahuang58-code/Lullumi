import { useSuspense } from '@data-client/react';
import { a11yState, Button, Inline, Stack, Text } from '@reactive/silk-native';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { topicIn } from '@/facts/topicIn';
import type { Topic } from '@/facts/types';
import { ReadToMe } from '@/ui/ReadToMe';

import { getTopics } from './endpoints';
import { MakeRow } from './StoryStart';
import type { StoryStarter } from './useStoryStarter';

/** What the child tapped, which counts until they type another topic. */
interface Tapped {
  readonly topic: string;
  /** The topic the typed words meant when they tapped. */
  readonly typedTopic: string | undefined;
  readonly wonders: readonly string[];
}

/**
 * Picks what a true book is about: a topic the child typed or tapped, and what
 * they want to know first. Then makes the book.
 */
export function TrueBookPicker({ starter }: { readonly starter: StoryStarter }) {
  const topics = useSuspense(getTopics);
  const [tapped, setTapped] = useState<Tapped>();
  const said = starter.idea.trim();
  const typed = topicIn(said, topics);
  const current =
    tapped && (!typed || typed.id === tapped.typedTopic || typed.id === tapped.topic)
      ? tapped
      : undefined;
  const topic = current ? topics.find((one) => one.id === current.topic) : typed;
  const wonders = current?.wonders ?? [];
  const pick = (id: string, next: readonly string[]) =>
    setTapped({ topic: id, typedTopic: typed?.id, wonders: next });

  return (
    <Stack gap="5">
      <Stack gap="2">
        <SpokenLabel
          text={
            said && !topic
              ? 'Lumi is still learning about that. Lumi knows lots about these:'
              : 'Lumi knows lots about these:'
          }
          options={topics.map(({ name }) => name)}
        />
        <Inline gap="2" wrap="wrap" accessibilityRole="radiogroup" accessibilityLabel="Topic">
          {topics.map((one) => {
            const selected = one === topic;
            return (
              <Button
                key={one.id}
                tone="accent"
                variant={selected ? 'solid' : 'soft'}
                accessibilityRole="radio"
                accessibilityLabel={one.name}
                {...a11yState({ checked: selected })}
                onPress={() => selected || pick(one.id, [])}
              >
                {`${one.icon} ${one.name}`}
              </Button>
            );
          })}
        </Inline>
      </Stack>
      {topic && (
        <WonderPicker topic={topic} picked={wonders} onPick={(next) => pick(topic.id, next)} />
      )}
      <MakeRow
        starter={starter}
        label="Make my true book"
        ready={topic !== undefined}
        make={() => topic && starter.makeTrue({ topic: topic.id, wonders })}
      />
    </Stack>
  );
}

/** "Bees." for "Bees", so the voice pauses after each answer. */
const asSentence = (words: string) => (/[.!?]$/.test(words) ? words : `${words}.`);

/** A question, with a speaker that reads it and its answers for children who can't. */
function SpokenLabel({
  text,
  options,
}: {
  readonly text: string;
  readonly options: readonly string[];
}) {
  return (
    <Inline gap="3" align="center" wrap="nowrap">
      <ReadToMe
        size="small"
        text={[text, ...options.map(asSentence)].join(' ')}
        label={`Read it to me: ${text}`}
      />
      <Text role="label" style={styles.shrink}>
        {text}
      </Text>
    </Inline>
  );
}

function WonderPicker({
  topic,
  picked,
  onPick,
}: {
  readonly topic: Topic;
  readonly picked: readonly string[];
  readonly onPick: (wonders: readonly string[]) => void;
}) {
  return (
    <Stack gap="2">
      <SpokenLabel
        text="What do you want to find out first?"
        options={topic.wonders.map(({ ask }) => ask)}
      />
      <Inline gap="2" wrap="wrap">
        {topic.wonders.map(({ id, ask }) => {
          const selected = picked.includes(id);
          return (
            <Button
              key={id}
              tone="accent"
              variant={selected ? 'solid' : 'soft'}
              accessibilityRole="checkbox"
              {...a11yState({ checked: selected })}
              onPress={() =>
                onPick(selected ? picked.filter((one) => one !== id) : [...picked, id])
              }
            >
              {ask}
            </Button>
          );
        })}
      </Inline>
    </Stack>
  );
}

const styles = StyleSheet.create({ shrink: { flexShrink: 1 } });
