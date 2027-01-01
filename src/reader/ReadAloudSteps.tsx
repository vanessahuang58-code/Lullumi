import { Button, Heading, Inline, Spinner, Stack, Text } from '@reactive/silk-native';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet } from 'react-native';

import { EarsNote } from '@/reading/EarsNote';
import {
  hearingSupport,
  listen,
  prepareHearing,
  type Deafness,
  type Hearing,
  type Listener,
} from '@/reading/listen';
import { heardWords, passes, type PassLevel } from '@/reading/match';
import { hush, say } from '@/reading/speech';
import { isNewWord, soundParts, tokens } from '@/reading/words';
import { useWordToRead } from '@/ui/useWordToRead';
import { useInFront } from '@/ui/useInFront';

import { PageWords, SoundParts } from './WordHelp';

/** Words a child practises after a read that didn't pass, at most. */
const practiceAtMost = 3;

type Phase =
  | { readonly at: 'ask'; readonly note?: string }
  | { readonly at: 'readying' }
  | { readonly at: 'listening' }
  | { readonly at: 'practice'; readonly words: readonly string[]; readonly word: number }
  | { readonly at: 'passed' };

interface ReadAloudStepsProps {
  readonly name: string;
  /** The page's words. */
  readonly text: string;
  readonly passLevel: PassLevel;
  /** Open the next page: the child read it (`true`), or skipped it. */
  readonly onPass: (read: boolean) => void;
  /** Lumi cheers a good read: Day mode's playful touch. */
  readonly cheer?: boolean;
}

/**
 * The child's turn to read out loud: the words, the microphone, and practice of
 * what was missed. Lullumi listens where the device can hear on its own;
 * elsewhere a grown-up taps "We read it!". A real try counts, "Read it
 * together" and "Skip for now" are always there, and nothing ever scolds.
 */
export function ReadAloudSteps({
  name,
  text,
  passLevel,
  onPass,
  cheer = false,
}: ReadAloudStepsProps) {
  const printed = tokens(text);
  // Marks alone, like "—", are not words to read.
  const words = printed.map((token) => token.word).filter(Boolean);
  const [hearing, setHearing] = useState<Hearing | Deafness | undefined>(undefined);
  const [phase, setPhase] = useState<Phase>({ at: 'ask' });
  const [heard, setHeard] = useState<readonly boolean[]>(() => words.map(() => false));
  const transcript = useRef('');
  const listener = useRef<Listener | undefined>(undefined);

  useEffect(() => {
    let live = true;
    void hearingSupport().then((support) => live && setHearing(support));
    return () => {
      live = false;
    };
  }, []);

  // Never listens, or talks, once the turn is put away or another page is open.
  const inFront = useInFront(() => {
    listener.current?.cancel();
    listener.current = undefined;
    setPhase({ at: 'ask' });
    hush();
  });

  function finish(failed: Deafness | false) {
    listener.current = undefined;
    if (failed) {
      setHearing(failed);
      setPhase({ at: 'ask' });
      return;
    }
    const said = transcript.current;
    const result = readResult(words, said, passLevel);
    setHeard(result.heard);
    setPhase(result.phase);
  }

  async function start() {
    if (listener.current || phase.at === 'readying') return;
    // The app's own voice must not be heard as the child reading.
    hush();
    if (hearing === 'needs-download') {
      setPhase({ at: 'readying' });
      const prepared = await prepareHearing();
      // The turn was put away during the download: don't start listening.
      if (!inFront.current) return;
      if (!prepared) {
        setHearing('broken');
        setPhase({ at: 'ask' });
        return;
      }
      setHearing('ready');
    }
    transcript.current = '';
    setHeard(words.map(() => false));
    setPhase({ at: 'listening' });
    listener.current = listen({
      onHeard: (said) => {
        transcript.current = said;
        const flags = heardWords(words, said);
        setHeard(flags);
        if (flags.every(Boolean)) listener.current?.stop();
      },
      onEnd: finish,
    });
  }

  function nextPractice(phase: Extract<Phase, { at: 'practice' }>) {
    setPhase(
      phase.word + 1 < phase.words.length ? { ...phase, word: phase.word + 1 } : { at: 'passed' },
    );
  }

  const canListen = hearing === 'ready' || hearing === 'needs-download';

  return (
    <Stack gap="4" align="center">
      {phase.at === 'passed' ? (
        <>
          <Text role="headingXl" accessible={false}>
            ⭐
          </Text>
          <TurnTitle>{`Beautiful reading, ${name}!`}</TurnTitle>
          {cheer ? (
            <Text role="body" style={styles.center}>
              🦊 Lumi does a happy spin!
            </Text>
          ) : null}
          <Button tone="accent" size="lg" style={styles.wide} onPress={() => onPass(true)}>
            Next page →
          </Button>
        </>
      ) : phase.at === 'practice' ? (
        <Practice
          name={name}
          word={phase.words[phase.word]!}
          onSaidIt={() => nextPractice(phase)}
          onAgain={() => void start()}
        />
      ) : (
        <>
          <TurnTitle>
            {phase.at === 'listening'
              ? 'Lumi is listening…'
              : canListen || hearing === undefined
                ? `Your turn, ${name}!`
                : `Read to your grown-up, ${name}!`}
          </TurnTitle>
          {phase.at === 'ask' && phase.note ? (
            <Text role="body" tone="secondary" style={styles.center}>
              {phase.note}
            </Text>
          ) : null}
          <PageWords
            text={text}
            onWord={undefined}
            markNewWords={false}
            glowing={phase.at === 'listening' ? glowing(printed, heard) : undefined}
          />
          {phase.at === 'readying' ? (
            <Inline gap="2" align="center">
              <Spinner size="sm" />
              <Text role="bodySm" tone="secondary">
                Getting Lumi’s ears ready…
              </Text>
            </Inline>
          ) : phase.at === 'listening' ? (
            <Button
              tone="accent"
              size="lg"
              style={styles.wide}
              onPress={() => listener.current?.stop()}
            >
              ✋ I’m done reading
            </Button>
          ) : hearing === undefined ? (
            <Spinner size="sm" />
          ) : canListen ? (
            <Button tone="accent" size="lg" style={styles.wide} onPress={() => void start()}>
              🎤 Start reading
            </Button>
          ) : (
            <Button
              tone="accent"
              size="lg"
              style={styles.wide}
              accessibilityHint="For a grown-up to tap once the child has read"
              onPress={() => setPhase({ at: 'passed' })}
            >
              ⭐ We read it!
            </Button>
          )}
          {/* A download starts at the button, and says so itself. */}
          <EarsNote
            hearing={hearing === 'needs-download' ? 'ready' : hearing}
            onRetry={() => void hearingSupport().then(setHearing)}
          />
        </>
      )}
      {phase.at === 'passed' || phase.at === 'listening' ? null : (
        <Inline gap="2" justify="center" wrap="wrap">
          <Button
            tone="neutral"
            variant="soft"
            size="md"
            // Listening starts by itself after a download, and must not hear the app's voice.
            disabled={phase.at === 'readying'}
            onPress={() => say(text)}
          >
            📖 Read it together
          </Button>
          <Button tone="neutral" variant="ghost" size="md" onPress={() => onPass(false)}>
            Skip for now
          </Button>
        </Inline>
      )}
    </Stack>
  );
}

function TurnTitle({ children }: { readonly children: string }) {
  return (
    <Heading level="2" size="lg" style={styles.center}>
      {children}
    </Heading>
  );
}

/** A missed word, sounded out together, then said by the child. */
function Practice({
  name,
  word,
  onSaidIt,
  onAgain,
}: {
  readonly name: string;
  readonly word: string;
  readonly onSaidIt: () => void;
  readonly onAgain: () => void;
}) {
  const wordStyle = useWordToRead(word);
  return (
    <>
      <TurnTitle>{`So close, ${name}! Let’s try this one together.`}</TurnTitle>
      <Text role="headingXl" style={wordStyle}>
        {word}
      </Text>
      <Inline gap="2" wrap="wrap" justify="center">
        <SoundParts parts={soundParts(word)} />
        <Button
          tone="accent"
          variant="soft"
          size="lg"
          accessibilityLabel={`Hear ${word}`}
          onPress={() => say(word)}
        >
          🔊
        </Button>
      </Inline>
      <Button tone="accent" size="lg" style={styles.wide} onPress={onSaidIt}>
        🗣️ I said it!
      </Button>
      <Button tone="accent" variant="soft" size="md" onPress={onAgain}>
        🎤 Try again
      </Button>
    </>
  );
}

/**
 * How a read went: the words heard, and what comes next. Nothing heard asks
 * again; a pass opens the page; otherwise the missed words, new ones first,
 * are practised together.
 */
export function readResult(
  words: readonly string[],
  said: string,
  passLevel: PassLevel,
): { readonly heard: readonly boolean[]; readonly phase: Phase } {
  const heard = heardWords(words, said);
  if (!said.trim()) {
    return {
      heard,
      phase: { at: 'ask', note: 'Lumi didn’t hear anything. Try again, a little louder?' },
    };
  }
  if (passes(passLevel, heard, said)) return { heard, phase: { at: 'passed' } };
  const missed = [...new Set(words.filter((word, at) => word && !heard[at]))].sort(
    (a, b) => Number(isNewWord(b)) - Number(isNewWord(a)),
  );
  return { heard, phase: { at: 'practice', words: missed.slice(0, practiceAtMost), word: 0 } };
}

/** Which printed words glow: each word heard so far, never a mark alone. */
function glowing(printed: readonly { readonly word: string }[], heard: readonly boolean[]) {
  let next = 0;
  return printed.map((token) => (token.word ? heard[next++] === true : false));
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  wide: { width: '100%', maxWidth: 360 },
});
