import { Button, Heading, Inline, Spinner, Stack, Text } from '@reactive/silk-native';
import { useEffect, useRef, useState } from 'react';

import {
  hearingSupport,
  listen,
  prepareHearing,
  type Hearing,
  type Listener,
} from '@/reading/listen';
import { hush, say } from '@/reading/speech';
import { soundParts } from '@/reading/words';

import type { Grade } from './content';
import { Feedback, GameShell, RoundDone } from './GameShell';
import type { GameInfo } from './games';
import { sayRound, saidWord } from './rounds';
import { useRound } from './useRound';

/** Misses before "Next one" shows, so nobody gets stuck. */
const missesBeforeSkip = 3;

/**
 * Say It!: read a word out loud. Unlike the stories, where any real try
 * counts, the listener has to hear the word itself for the ding.
 */
export function SayIt({ game, grade }: { readonly game: GameInfo; readonly grade: Grade }) {
  const round = useRound(() => sayRound(grade));
  const word = round.question;
  const [hearing, setHearing] = useState<Hearing | undefined>(undefined);
  const [listening, setListening] = useState(false);
  const listener = useRef<Listener | undefined>(undefined);
  const heardIt = useRef(false);

  useEffect(() => {
    let live = true;
    void hearingSupport().then((support) => live && setHearing(support));
    return () => {
      live = false;
      listener.current?.cancel();
      hush();
    };
  }, []);

  if (!word || round.stars !== undefined) {
    return (
      <GameShell game={game} at={round.of} of={round.of}>
        <RoundDone stars={round.stars ?? 0} onAgain={round.again} />
      </GameShell>
    );
  }

  async function start(target: string) {
    hush();
    if (hearing === 'needs-download') {
      const ready = await prepareHearing();
      setHearing(ready ? 'ready' : 'unavailable');
      if (!ready) return;
    }
    heardIt.current = false;
    setListening(true);
    listener.current = listen({
      onHeard: (transcript) => {
        if (heardIt.current || !saidWord(target, transcript)) return;
        heardIt.current = true;
        listener.current?.cancel();
        listener.current = undefined;
        setListening(false);
        round.correct();
      },
      onEnd: (failed) => {
        listener.current = undefined;
        setListening(false);
        if (failed) setHearing('unavailable');
        else if (!heardIt.current) round.miss('So close! Tap 🔊 to hear it, then try again.');
      },
    });
  }

  return (
    <GameShell game={game} at={round.at} of={round.of}>
      <Stack gap="5" align="center">
        <Heading level="2" size="xl">
          {word}
        </Heading>
        <Inline gap="3" justify="center" wrap="wrap">
          <Button
            tone="accent"
            variant="soft"
            size="lg"
            accessibilityLabel={`Hear ${word}`}
            onPress={() => say(word)}
          >
            🔊
          </Button>
          <Button
            tone="accent"
            variant="soft"
            size="lg"
            accessibilityLabel={`Sound out ${word}`}
            onPress={() => say(soundParts(word).join(' … '), { slow: true })}
          >
            🐢 Slowly
          </Button>
          {hearing === undefined ? (
            <Spinner size="lg" />
          ) : hearing === 'unavailable' ? null : listening ? (
            <Button tone="accent" size="lg" onPress={() => listener.current?.stop()}>
              👂 Listening… tap when done
            </Button>
          ) : (
            <Button
              tone="accent"
              size="lg"
              accessibilityLabel={`Say ${word}`}
              disabled={round.feedback?.good}
              onPress={() => void start(word)}
            >
              🎤 Say it!
            </Button>
          )}
        </Inline>
        {hearing === 'unavailable' ? (
          <Text role="body" tone="secondary">
            This device can’t listen privately. Try the iPhone app or Chrome on a computer.
          </Text>
        ) : null}
        {round.feedback ? <Feedback {...round.feedback} /> : null}
        {round.misses >= missesBeforeSkip && !round.feedback?.good ? (
          <Button variant="ghost" tone="neutral" onPress={round.skip}>
            Next one →
          </Button>
        ) : null}
      </Stack>
    </GameShell>
  );
}
