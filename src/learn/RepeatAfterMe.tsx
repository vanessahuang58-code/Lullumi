import { Button, Inline, Progress, Stack, Text } from '@reactive/silk-native';
import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { voicePromise } from '@/family/promise';
import { echoTurnMs, type EchoBit, type EchoWait } from '@/reading/echo';
import { listen, type Listener } from '@/reading/listen';
import { heardWords, passes } from '@/reading/match';
import { say } from '@/reading/speech';
import { tokens } from '@/reading/words';
import { buttonGlow } from '@/ui/buttonGlow';
import { ReadToMe } from '@/ui/ReadToMe';
import { useInFront } from '@/ui/useInFront';

import type { Ears } from './useEars';

/**
 * Where a page being repeated is: what to do, the whole page read first, a bit
 * read or said back, the end, or stopped by another voice.
 */
export type EchoPhase =
  | { readonly at: 'intro' | 'story' | 'check' }
  | { readonly at: 'listen' | 'turn'; readonly bit: number }
  /** Stopped, to go on from there. */
  | { readonly at: 'paused'; readonly from: EchoPhase };

const check = 'Did you say it out loud?';

/** How long the child must be quiet, in milliseconds, before a bit counts as said to its end. */
const quietMs = 2000;
/** How often one turn starts listening again, so a listener that keeps ending can't spin. */
const mostReopened = 3;
/** The listener writes words down a moment after they are said, so a turn it hears lasts longer. */
const listenerLagMs = 1500;
/** The least time for a turn, so one word is not a rush. */
const leastTurnMs = 3000;

/**
 * The storyteller says a bit of the page, then the child says it back, until
 * the page is done. It goes by itself. Where the device can hear on its own,
 * Lullumi listens and any real try goes on; elsewhere a turn ends by itself or
 * at a tap. As everywhere, words nobody recorded are said in the device's voice.
 */
export function RepeatAfterMe({
  intro,
  story,
  bits,
  wait,
  ears,
  phase,
  onPhase,
  onSaid,
}: {
  /** What the child is told to do first. */
  readonly intro: string;
  /** The whole page, when it is read before its bits. */
  readonly story: string | undefined;
  readonly bits: readonly EchoBit[];
  readonly wait: EchoWait;
  readonly ears: Pick<Ears, 'hearing' | 'lose'>;
  readonly phase: EchoPhase;
  readonly onPhase: (phase: EchoPhase) => void;
  /** The child said every bit out loud. */
  readonly onSaid: () => void;
}) {
  /** The bits the child was heard saying, or said they did. */
  const tried = useRef(new Set<number>());
  const listenTo = (bit: number) => (bit < bits.length ? onPhase({ at: 'listen', bit }) : end());
  const end = () => {
    if (tried.current.size * 2 >= bits.length) onSaid();
    else onPhase({ at: 'check' });
  };
  const again = () => {
    tried.current.clear();
    listenTo(0);
  };
  // Keeps the place, so the child goes on from the bit they were on.
  const pause = () => {
    if (phase.at === 'paused') return;
    const from = phase.at === 'turn' ? ({ at: 'listen', bit: phase.bit } as const) : phase;
    onPhase({ at: 'paused', from });
  };
  // Never talks or listens once another page is over it.
  useInFront(pause);

  switch (phase.at) {
    case 'intro':
      return (
        <Saying
          words={intro}
          onRead={() => (story === undefined ? listenTo(0) : onPhase({ at: 'story' }))}
          onCut={pause}
        />
      );
    case 'story':
      return <Saying key="story" words={story ?? ''} onRead={() => listenTo(0)} onCut={pause} />;
    case 'listen':
      return (
        <Saying
          key={phase.bit}
          words={bits[phase.bit]!.say}
          onRead={() => onPhase({ at: 'turn', bit: phase.bit })}
          onCut={pause}
        />
      );
    case 'turn':
      return (
        <Stack gap="3" align="center">
          <ChildsTurn
            key={phase.bit}
            words={bits[phase.bit]!.say}
            ms={Math.max(leastTurnMs, echoTurnMs(bits[phase.bit]!, wait))}
            listens={ears.hearing === 'ready'}
            onDeaf={ears.lose}
            onAgain={() => listenTo(phase.bit)}
            onDone={(said) => {
              if (said) tried.current.add(phase.bit);
              listenTo(phase.bit + 1);
            }}
          />
          {ears.hearing === 'ready' || ears.hearing === 'needs-download' ? (
            <Text role="bodySm" tone="secondary" style={styles.center}>
              {voicePromise.beside}
            </Text>
          ) : null}
        </Stack>
      );
    case 'check':
      return (
        <Stack gap="3" align="center">
          <Inline gap="3" align="center" wrap="nowrap">
            <ReadToMe size="small" text={check} />
            <Text role="headingSm" style={styles.shrink}>
              {check}
            </Text>
          </Inline>
          <Inline gap="3" justify="center" wrap="wrap">
            <Button tone="accent" size="lg" style={buttonGlow.bright} onPress={onSaid}>
              ⭐ We said it!
            </Button>
            <Button tone="accent" variant="soft" size="lg" onPress={again}>
              ↺ Again
            </Button>
          </Inline>
        </Stack>
      );
    case 'paused':
      return (
        <Inline justify="center">
          <Button
            tone="accent"
            size="lg"
            style={buttonGlow.bright}
            onPress={() => onPhase(phase.from)}
          >
            ▶ Keep going
          </Button>
        </Inline>
      );
  }
}

/** The words glowing in a phase, of a page whose bits these are. */
export function glowingBit(phase: EchoPhase, bits: readonly EchoBit[]): EchoBit | undefined {
  return phase.at === 'listen' || phase.at === 'turn' ? bits[phase.bit] : undefined;
}

/** Says some words as it appears. Another voice, such as 🔊, cuts it off. */
export function Saying({
  words,
  onRead,
  onCut,
}: {
  readonly words: string;
  readonly onRead: () => void;
  readonly onCut: () => void;
}) {
  const done = useEffectEvent((how: 'said' | 'cut') => (how === 'said' ? onRead() : onCut()));
  useEffect(() => {
    let live = true;
    const stop = say(words, { onDone: (how) => live && done(how) });
    return () => {
      live = false;
      stop();
    };
  }, [words]);
  return (
    <Text role="heading" style={styles.center}>
      👂 Listen…
    </Text>
  );
}

/**
 * The child's turn to say it. A bar fills, and it goes on by itself or at a
 * tap; while Lullumi listens, also as soon as the child has said it.
 */
function ChildsTurn({
  words,
  ms,
  listens,
  onDeaf,
  onAgain,
  onDone,
}: {
  readonly words: string;
  readonly ms: number;
  /** Whether Lullumi can hear the child; otherwise the turn goes by time alone. */
  readonly listens: boolean;
  /** Listening failed, such as when the microphone was not allowed. */
  readonly onDeaf: () => void;
  readonly onAgain: () => void;
  /** The turn is over, and whether the child was heard trying or says they did. */
  readonly onDone: (said: boolean) => void;
}) {
  // Kept from the turn's start, so a download that ends midway doesn't restart it.
  const [ears, setEars] = useState<'off' | 'opening' | 'open'>(listens ? 'opening' : 'off');
  const [limit] = useState(listens ? ms + listenerLagMs : ms);
  const [gone, setGone] = useState(0);
  /** When the child was last heard trying. */
  const heardAt = useRef<number>(undefined);
  const listener = useRef<Listener>(undefined);
  const reopened = useRef(0);
  const done = useEffectEvent(onDone);

  const open = useEffectEvent(() => {
    if (ears === 'off') return;
    const expected = tokens(words)
      .map(({ word }) => word)
      .filter(Boolean);
    const start = () => {
      listener.current = listen({
        onStart: () => setEars('open'),
        onHeard: (said) => {
          const flags = heardWords(expected, said);
          if (!passes('try', flags, said)) return;
          heardAt.current = Date.now();
          if (!flags.every(Boolean)) return;
          listener.current?.cancel();
          done(true);
        },
        onEnd: (failed) => {
          listener.current = undefined;
          // Browsers stop listening after some quiet: a slow starter is still heard.
          if (!failed && heardAt.current === undefined && ++reopened.current <= mostReopened) {
            start();
            return;
          }
          setEars('off');
          if (failed) onDeaf();
        },
      });
    };
    start();
  });
  useEffect(() => {
    open();
    return () => listener.current?.cancel();
  }, []);

  // The bar waits while the browser asks a grown-up about the microphone.
  const waiting = ears === 'opening';
  useEffect(() => {
    if (waiting) return;
    const started = Date.now();
    const timer = setInterval(() => {
      const now = Date.now();
      const passed = now - started;
      setGone(Math.min(1, passed / limit));
      // A child still saying it is not cut off, but talk in the room can't hold the page forever.
      const talking = heardAt.current !== undefined && passed < 2 * limit;
      if (talking ? now - heardAt.current! < quietMs : passed < limit) return;
      clearInterval(timer);
      done(heardAt.current !== undefined);
    }, 100);
    return () => clearInterval(timer);
  }, [waiting, limit]);

  return (
    <Stack gap="3" align="center" style={styles.turn}>
      <Text role="heading">{ears === 'open' ? '🎤 Your turn!' : '🗣️ Your turn!'}</Text>
      <View style={styles.bar}>
        <Progress value={gone * 100} accessibilityLabel="Time to say it" />
      </View>
      <Inline gap="3" justify="center" wrap="wrap">
        <Button tone="accent" size="lg" style={buttonGlow.bright} onPress={() => onDone(true)}>
          ✓ I said it!
        </Button>
        <Button tone="accent" variant="soft" size="lg" onPress={onAgain}>
          🔊 Hear it again
        </Button>
      </Inline>
    </Stack>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  shrink: { flexShrink: 1 },
  turn: { width: '100%' },
  bar: { width: '80%', maxWidth: 320 },
});
