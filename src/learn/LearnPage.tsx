import { Button, Heading, Inline, Progress, Stack, Text } from '@reactive/silk-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { GlowFrame } from '@/games/GlowFrame';
import type { Picture } from '@/reader/books';
import { MovingPicture } from '@/reader/MovingPicture';
import type { MovingDetails } from '@/reader/moving/types';
import { ReadAloudSteps } from '@/reader/ReadAloudTurn';
import { PageWords } from '@/reader/WordHelp';
import { bitsToSay, echoBits, type EchoBit, type EchoWait } from '@/reading/echo';
import { meanings } from '@/reading/meanings';
import { useRecorded, useRecordings } from '@/reading/useStoryteller';
import { soundParts, tokens } from '@/reading/words';
import { wordToRead } from '@/theme/palette';
import { buttonGlow } from '@/ui/buttonGlow';
import { PageTitle } from '@/ui/PageTitle';
import { useWide } from '@/ui/wide';

import type { LevelId } from './levels';
import { glowingBit, RepeatAfterMe, Saying, type EchoPhase } from './RepeatAfterMe';
import type { Ears } from './useEars';
import type { PageWord } from './words';

const intro = 'Listen first, then say it after me.';

/** One page of a level: its picture, its words, and what the child does with them. */
export function LearnPage({
  title,
  name,
  level,
  picture,
  details,
  page,
  pages,
  hard,
  fresh,
  wait,
  explained,
  onExplained,
  ears,
  onDone,
  onStop,
}: {
  readonly title: string;
  readonly name: string;
  readonly level: LevelId;
  readonly picture: Picture;
  readonly details: MovingDetails | undefined;
  readonly page: number;
  /** The words of every page. */
  readonly pages: readonly string[];
  /** The page's hard words. */
  readonly hard: readonly PageWord[];
  /** The new word the page teaches, if it has one. */
  readonly fresh: PageWord | undefined;
  readonly wait: EchoWait;
  /** Whether the child was told before how repeating goes. */
  readonly explained: boolean;
  readonly onExplained: () => void;
  readonly ears: Ears;
  /** The page is done, and whether the child said all of it out loud. */
  readonly onDone: (saidIt: boolean) => void;
  readonly onStop: () => void;
}) {
  const wide = useWide();
  const text = pages[page]!;
  // So the next page's voice starts at once.
  useRecordings(pages[page + 1] ?? '');
  const shown = { text, name };
  return (
    <Stack gap="4">
      {/* On a phone the page itself needs the room, so the buttons stay in view. */}
      {wide ? (
        <PageTitle back="/learn" backLabel="Pick another book">
          {title}
        </PageTitle>
      ) : (
        <Heading level="1" size="sm">
          {title}
        </Heading>
      )}
      <Progress
        value={((page + 1) / pages.length) * 100}
        accessibilityLabel={`Page ${page + 1} of ${pages.length}`}
      />
      <GlowFrame>
        <View style={wide ? styles.beside : styles.stacked}>
          <View style={wide && styles.half}>
            <MovingPicture
              picture={picture}
              details={details}
              label={`Page ${page + 1} of ${pages.length}`}
              night={false}
              playful
            />
          </View>
          <View style={[styles.words, wide && styles.half]}>
            {level === 'read' ? (
              <ReadAloudSteps
                {...shown}
                what="page"
                title="page"
                // A game asks for most of the words; the ones missed are practiced together.
                passLevel="close"
                cheer
                onPass={onDone}
              />
            ) : level === 'quiz' ? (
              <MeetWord text={text} fresh={fresh} onDone={() => onDone(false)} />
            ) : (
              <Repeat
                text={text}
                hard={level === 'hard' ? hard : undefined}
                wait={wait}
                explained={explained}
                onExplained={onExplained}
                ears={ears}
                // Saying a few hard words isn't reading the page out loud.
                onSaid={() => onDone(level === 'few')}
              />
            )}
          </View>
        </View>
      </GlowFrame>
      <Inline justify="center">
        <Button tone="neutral" variant="ghost" size="lg" onPress={onStop}>
          ◼ Stop for now
        </Button>
      </Inline>
    </Stack>
  );
}

/** The page's words, said back a few at a time, or only its hard ones once it was read. */
function Repeat({
  text,
  hard,
  wait,
  explained,
  onExplained,
  ears,
  onSaid,
}: {
  readonly text: string;
  readonly hard: readonly PageWord[] | undefined;
  readonly wait: EchoWait;
  readonly explained: boolean;
  readonly onExplained: () => void;
  readonly ears: Ears;
  readonly onSaid: () => void;
}) {
  const recorded = useRecorded(
    hard === undefined ? echoBits(text).map((bit) => bit.say) : hard.map((word) => word.say),
  );
  const [phase, setPhase] = useState<EchoPhase>(() => ({
    at: !explained ? 'intro' : hard === undefined ? 'listen' : 'story',
    bit: 0,
  }));
  // What was recorded decides where the page is cut, so nothing starts before it is known.
  if (recorded === undefined)
    return <PageWords text={text} onWord={undefined} markNewWords={false} />;
  const bits: readonly EchoBit[] =
    hard === undefined
      ? bitsToSay(text, recorded)
      : hard.map(({ say, at }) => ({ say, from: at, to: at + 1 }));
  const glow = glowingBit(phase, bits);
  return (
    <>
      <PageWords
        text={text}
        onWord={undefined}
        markNewWords={false}
        glowing={tokens(text).map((_, at) => glow !== undefined && at >= glow.from && at < glow.to)}
        turn={phase.at === 'turn'}
        follow
      />
      {hard !== undefined && glow !== undefined ? <BigWord word={glow.say} /> : null}
      <RepeatAfterMe
        intro={intro}
        story={hard === undefined ? undefined : text}
        bits={bits}
        wait={wait}
        ears={ears}
        phase={phase}
        onPhase={(next) => {
          if (phase.at === 'intro' && next.at !== 'paused') onExplained();
          setPhase(next);
        }}
        onSaid={onSaid}
      />
    </>
  );
}

/** A word, big enough to read together, and the parts it is sounded out in. */
function BigWord({ word }: { readonly word: string }) {
  const parts = soundParts(word.toLowerCase());
  return (
    <Stack gap="2" align="center">
      <Text role="headingXl" style={wordToRead}>
        {word}
      </Text>
      {parts.length > 1 ? (
        <Text role="headingSm" tone="secondary" accessible={false}>
          {parts.join(' · ')}
        </Text>
      ) : null}
    </Stack>
  );
}

/** Where a page of the quiz level is: read to the child, then its new word and what it means. */
type Meeting = 'story' | 'word' | 'meaning' | 'met';

/** The page is read to the child; if it has a new word, that is told next. */
function MeetWord({
  text,
  fresh,
  onDone,
}: {
  readonly text: string;
  readonly fresh: PageWord | undefined;
  readonly onDone: () => void;
}) {
  const [at, setAt] = useState<Meeting>('story');
  // Another voice cut in; it goes on from the same step at a tap.
  const [paused, setPaused] = useState(false);
  const pause = () => setPaused(true);
  const meaning = fresh?.base === undefined ? '' : meanings[fresh.base]!;
  const told = fresh !== undefined && at !== 'story';
  return (
    <>
      <PageWords
        text={text}
        onWord={undefined}
        markNewWords={false}
        glowing={tokens(text).map((_, word) => told && word === fresh.at)}
      />
      {told ? (
        <Stack gap="2" align="center">
          <Text role="label" tone="accent">
            ⭐ New word
          </Text>
          <BigWord word={fresh.say} />
          <Text role="body" style={styles.center}>
            {meaning}
          </Text>
        </Stack>
      ) : null}
      {paused ? (
        <Inline justify="center">
          <Button tone="accent" size="lg" onPress={() => setPaused(false)}>
            ▶ Keep going
          </Button>
        </Inline>
      ) : at === 'story' ? (
        <Saying
          key="story"
          words={text}
          onRead={() => (fresh === undefined ? onDone() : setAt('word'))}
          onCut={pause}
        />
      ) : at === 'word' ? (
        <Saying key="word" words={fresh!.say} onRead={() => setAt('meaning')} onCut={pause} />
      ) : at === 'meaning' ? (
        <Saying key="meaning" words={meaning} onRead={() => setAt('met')} onCut={pause} />
      ) : (
        <Inline gap="3" justify="center" wrap="wrap">
          <Button tone="accent" size="lg" style={buttonGlow.bright} onPress={onDone}>
            Got it! →
          </Button>
          <Button tone="accent" variant="soft" size="lg" onPress={() => setAt('word')}>
            🔊 Hear it again
          </Button>
        </Inline>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  stacked: { gap: 16 },
  beside: { flexDirection: 'row', gap: 28, alignItems: 'center' },
  half: { flex: 1 },
  words: { gap: 24 },
  center: { textAlign: 'center' },
});
