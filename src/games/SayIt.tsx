import { Button, Heading, Inline, Spinner, Stack, Text, Tooltip } from '@reactive/silk-native';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { EarsNote } from '@/reading/EarsNote';
import {
  hearingSupport,
  listen,
  prepareHearing,
  type Deafness,
  type Hearing,
  type Listener,
} from '@/reading/listen';
import { hush, say } from '@/reading/speech';
import { useWordToRead } from '@/ui/useWordToRead';
import { useInFront } from '@/ui/useInFront';

import type { Grade } from './content';
import { GameShell, RoundDone } from './GameShell';
import type { GameInfo } from './games';
import { sayRound, saidWord } from './rounds';
import { usePractice } from './usePractice';
import { useRound } from './useRound';

/** Where the listener is: off, getting the device's listener ready, or listening. */
type Mic = 'off' | 'readying' | 'listening';

/**
 * Say It!: read a word out loud. Unlike the stories, where any real try
 * counts, the listener has to hear the word itself for the ding.
 */
export function SayIt({ game, grade }: { readonly game: GameInfo; readonly grade: Grade }) {
  // Reading a word aloud is harder than tapping, so one more try before "Next one".
  const practice = usePractice(grade);
  const round = useRound(() => sayRound(practice()), { missesBeforeSkip: 3, words: true });
  const word = round.question;
  const wordStyle = useWordToRead(word ?? '');
  const [hearing, setHearing] = useState<Hearing | Deafness | undefined>(undefined);
  const [mic, setMic] = useState<Mic>('off');
  const listener = useRef<Listener | undefined>(undefined);

  useEffect(() => {
    let live = true;
    void hearingSupport().then((support) => live && setHearing(support));
    return () => {
      live = false;
    };
  }, []);

  // Never listens, or talks, once the child is on another page.
  const inFront = useInFront(() => {
    listener.current?.cancel();
    listener.current = undefined;
    setMic('off');
    hush();
  });

  // A new word (or leaving) stops any listening for the last one, so late speech can't count.
  useEffect(
    () => () => {
      listener.current?.cancel();
      listener.current = undefined;
      setMic('off');
    },
    [word],
  );

  if (!word) {
    return (
      <GameShell game={game} at={round.of} of={round.of}>
        <RoundDone stars={round.stars ?? 0} onAgain={round.again} />
      </GameShell>
    );
  }

  async function start(target: string) {
    hush();
    setMic('readying');
    if (hearing === 'needs-download') {
      const ready = await prepareHearing();
      setHearing(ready ? 'ready' : 'broken');
      // The child left during the download: don't start listening.
      if (!ready || !inFront.current) {
        setMic('off');
        return;
      }
    }
    let heardIt = false;
    let saidSomething = false;
    setMic('listening');
    listener.current = listen({
      onHeard: (transcript) => {
        saidSomething ||= transcript.trim() !== '';
        if (heardIt || !saidWord(target, transcript)) return;
        heardIt = true;
        listener.current?.cancel();
        listener.current = undefined;
        setMic('off');
        round.correct();
      },
      onEnd: (failed) => {
        listener.current = undefined;
        setMic('off');
        if (failed) setHearing(failed);
        // Silence isn't a miss: the child just hasn't read yet.
        else if (!heardIt && saidSomething) {
          round.miss('So close! Tap the speaker to hear it, then try again.');
        }
      },
    });
  }

  // While the mic is open the speaker stays quiet, so the app can't hear its own voice.
  const quiet = mic !== 'off';
  // Anything else that stops it is said in the note below, which can try again.
  const canListen = hearing === 'ready' || hearing === 'needs-download';
  return (
    <GameShell game={game} at={round.at} of={round.of} feedback={round.feedback}>
      <Stack gap="5" align="center">
        <Heading level="2" size="xl" style={wordStyle}>
          {word}
        </Heading>
        <Inline gap="3" justify="center" wrap="wrap">
          <Button
            tone="accent"
            variant="soft"
            size="lg"
            disabled={quiet}
            accessibilityLabel={`Hear ${word}`}
            onPress={() => say(word)}
          >
            🔊
          </Button>
          <Button
            tone="accent"
            variant="soft"
            size="lg"
            disabled={quiet}
            accessibilityLabel={`Hear ${word} slowly`}
            onPress={() => say(word, { slow: true })}
          >
            🐢
          </Button>
          {hearing === undefined || mic === 'readying' ? (
            <Spinner size="lg" />
          ) : hearing === 'unavailable' ? (
            <CantListen />
          ) : !canListen ? null : mic === 'listening' ? (
            <Button tone="accent" size="lg" onPress={() => listener.current?.stop()}>
              👂 Listening…
            </Button>
          ) : (
            <Button
              tone="accent"
              size="lg"
              accessibilityLabel={`Say ${word}`}
              disabled={round.cheering}
              onPress={() => void start(word)}
            >
              🎤 Say it!
            </Button>
          )}
        </Inline>
        <EarsNote
          without="play another game"
          hearing={hearing === 'needs-download' ? 'ready' : hearing}
          onRetry={() => void hearingSupport().then(setHearing)}
        />
        {round.canSkip && mic === 'off' ? (
          <Button variant="ghost" tone="neutral" onPress={round.skip}>
            Next one →
          </Button>
        ) : null}
      </Stack>
    </GameShell>
  );
}

/** The mic, shown off, where this device can't listen privately; a tap says why. */
function CantListen() {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger>
        <Button tone="accent" size="lg" disabled accessibilityLabel="Say it, needs listening">
          🎤 Say it!
        </Button>
        {/* A disabled button can swallow the tap, so a clear cover passes it to the tooltip. */}
        <View style={StyleSheet.absoluteFill} />
      </Tooltip.Trigger>
      <Tooltip.Content>
        <Text role="bodySm">
          Listening works in Chrome on a computer, where it stays on the device. The iPhone app gets
          it soon.
        </Text>
      </Tooltip.Content>
    </Tooltip.Root>
  );
}
