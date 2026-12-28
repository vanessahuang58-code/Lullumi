import { Button, Dialog, Heading, Inline, Spinner, Stack, Text } from '@reactive/silk-native';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet } from 'react-native';

import { voicePromise } from '@/family/promise';
import {
  hearingSupport,
  listen,
  prepareHearing,
  type Hearing,
  type Listener,
} from '@/reading/listen';
import { heardWords, passes, type PassLevel } from '@/reading/match';
import { hush, say } from '@/reading/speech';
import { isNameWord, isNewWord, soundParts, tokens } from '@/reading/words';
import { wordToRead } from '@/theme/palette';
import { useInFront } from '@/ui/useInFront';

import type { ReadAloudWhat } from './settings';
import { PageWords, SoundParts } from './WordHelp';

/** Words a child practises after a read that didn't pass, at most. */
const practiceAtMost = 3;

type Phase =
  | { readonly at: 'ask'; readonly note?: string }
  | { readonly at: 'readying' }
  | { readonly at: 'listening' }
  | { readonly at: 'practice'; readonly words: readonly string[]; readonly word: number }
  | { readonly at: 'passed' };

/**
 * The child's turn to read before the next page opens. Lullumi listens where
 * the device can hear on its own; elsewhere a grown-up taps "We read it!". A
 * real try counts, "Read it together" and "Skip for now" are always there, and
 * nothing ever scolds.
 */
export function ReadAloudTurn({
  onClose,
  ...turn
}: Omit<ReadAloudStepsProps, 'title'> & {
  /** Put the turn away without turning the page. */
  readonly onClose: () => void;
}) {
  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Content placement="bottom">
        <ReadAloudSteps {...turn} title="dialog" />
      </Dialog.Content>
    </Dialog.Root>
  );
}

interface ReadAloudStepsProps {
  readonly name: string;
  /** The page's words. */
  readonly text: string;
  readonly what: ReadAloudWhat;
  readonly passLevel: PassLevel;
  /** Open the next page: the child read it (`true`), or skipped it. */
  readonly onPass: (read: boolean) => void;
  /** Lumi cheers a good read: Day mode's playful touch. */
  readonly cheer?: boolean;
  /** Whether it names the dialog it is in, or is a heading on a page. */
  readonly title: 'dialog' | 'page';
}

/** The turn itself: the words to read, the microphone, and practice of what was missed. */
export function ReadAloudSteps({
  name,
  text,
  what,
  passLevel,
  onPass,
  title,
  cheer = false,
}: ReadAloudStepsProps) {
  const Title = title === 'dialog' ? DialogTitle : PageHeading;
  const target = what === 'word' ? trickiestWord(text, name) : text;
  const printed = tokens(target);
  // Marks alone, like "—", are not words to read.
  const words = printed.map((token) => token.word).filter(Boolean);
  const [hearing, setHearing] = useState<Hearing | undefined>(undefined);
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

  function finish(failed: boolean) {
    listener.current = undefined;
    if (failed) {
      setHearing('unavailable');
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
        setHearing('unavailable');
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
          <Title>{`Beautiful reading, ${name}!`}</Title>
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
          title={Title}
          name={name}
          word={phase.words[phase.word]!}
          onSaidIt={() => nextPractice(phase)}
          onAgain={() => void start()}
        />
      ) : (
        <>
          <Title>
            {phase.at === 'listening'
              ? 'Lumi is listening…'
              : canListen || hearing === undefined
                ? `Your turn, ${name}!`
                : `Read to your grown-up, ${name}!`}
          </Title>
          {phase.at === 'ask' && phase.note ? (
            <Text role="body" tone="secondary" style={styles.center}>
              {phase.note}
            </Text>
          ) : null}
          {what === 'word' ? (
            <Text role="headingXl" style={[styles.center, wordToRead]}>
              {target}
            </Text>
          ) : (
            <PageWords
              text={target}
              onWord={undefined}
              markNewWords={false}
              glowing={phase.at === 'listening' ? glowing(printed, heard) : undefined}
            />
          )}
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
          {canListen ? (
            <Text role="caption" tone="secondary" style={styles.center}>
              {voicePromise.beside}
            </Text>
          ) : null}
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
            onPress={() => say(target)}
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

function DialogTitle({ children }: { readonly children: string }) {
  return (
    <Dialog.Title size="lg" style={styles.center}>
      {children}
    </Dialog.Title>
  );
}

function PageHeading({ children }: { readonly children: string }) {
  return (
    <Heading level="2" size="lg" style={styles.center}>
      {children}
    </Heading>
  );
}

/** A missed word, sounded out together, then said by the child. */
function Practice({
  title: Title,
  name,
  word,
  onSaidIt,
  onAgain,
}: {
  readonly title: typeof DialogTitle;
  readonly name: string;
  readonly word: string;
  readonly onSaidIt: () => void;
  readonly onAgain: () => void;
}) {
  return (
    <>
      <Title>{`So close, ${name}! Let’s try this one together.`}</Title>
      <Text role="headingXl" style={wordToRead}>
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

/** The word on a page most worth practising: the longest new word, else the longest word. */
export function trickiestWord(text: string, name: string): string {
  const all = tokens(text)
    .map((token) => token.word)
    .filter(Boolean);
  // A page that is only the child's name still has a word to read: the name.
  const notName = all.filter((word) => !isNameWord(word, name));
  const words = notName.length > 0 ? notName : all;
  const fresh = words.filter(isNewWord);
  const pool = fresh.length > 0 ? fresh : words;
  return pool.reduce((best, word) => (word.length > best.length ? word : best), pool[0] ?? text);
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  wide: { width: '100%', maxWidth: 360 },
});
