import { Button, Inline, Progress, Stack, Text } from '@reactive/silk-native';
import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { echoTurnMs, type EchoBit, type EchoWait } from '@/reading/echo';
import { EarsNote } from '@/reading/EarsNote';
import { listen, type Deafness, type Listener } from '@/reading/listen';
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
  /** `nudge`: the microphone was on but heard nothing, so the bit is said once more. */
  | { readonly at: 'listen' | 'turn' | 'nudge'; readonly bit: number }
  /** Stopped, to go on from there. */
  | { readonly at: 'paused'; readonly from: EchoPhase };

const check = 'Did you say it out loud?';
const nudge = 'I didn’t hear you. Let’s try that one again!';
/** The most a page asks again for bits it heard nothing of, so a quiet child isn't nagged. */
const mostNudges = 2;

/** How long the child must be quiet, in milliseconds, before a bit counts as said to its end. */
const quietMs = 2000;
/** An allowed microphone opens sooner than this, in milliseconds. */
const askingMs = 1200;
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
  readonly ears: Ears;
  readonly phase: EchoPhase;
  readonly onPhase: (phase: EchoPhase) => void;
  /** The child said every bit out loud. */
  readonly onSaid: () => void;
}) {
  /** The bits the child was heard saying, or said they did. */
  const tried = useRef(new Set<number>());
  /** The bits already asked for again. */
  const nudged = useRef(new Set<number>());
  /** The microphone was on for a whole turn, and nothing came through. */
  const [silent, setSilent] = useState(false);
  const listenTo = (bit: number) => (bit < bits.length ? onPhase({ at: 'listen', bit }) : end());
  const end = () => {
    if (tried.current.size * 2 >= bits.length) onSaid();
    else onPhase({ at: 'check' });
  };
  const again = () => {
    tried.current.clear();
    nudged.current.clear();
    listenTo(0);
  };
  // Keeps the place, so the child goes on from the bit they were on.
  const pause = () => {
    if (phase.at === 'paused') return;
    const from =
      phase.at === 'turn' || phase.at === 'nudge'
        ? ({ at: 'listen', bit: phase.bit } as const)
        : phase;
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
    case 'nudge':
      return (
        <Stack gap="3" align="center">
          <Saying key="nudge" words={nudge} onRead={() => listenTo(phase.bit)} onCut={pause} />
          <Text role="heading" style={styles.center}>
            {nudge}
          </Text>
        </Stack>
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
            onDone={(how) => {
              const { bit } = phase;
              setSilent(how === 'silent');
              if (how === 'said') tried.current.add(bit);
              if (
                how === 'silent' &&
                !nudged.current.has(bit) &&
                nudged.current.size < mostNudges
              ) {
                nudged.current.add(bit);
                onPhase({ at: 'nudge', bit });
              } else listenTo(bit + 1);
            }}
          />
          {silent && ears.hearing === 'ready' ? (
            <Text role="bodySm" style={styles.center}>
              Grown-ups: if Lullumi keeps missing your child’s voice, check that the computer’s
              microphone isn’t muted, and that the browser uses the right one.
            </Text>
          ) : null}
          <EarsNote
            hearing={ears.hearing}
            downloading={ears.hearing === 'needs-download'}
            onRetry={() => {
              void ears.wake();
              // A turn opens the microphone only as it starts, so the bit starts over.
              listenTo(phase.bit);
            }}
          />
        </Stack>
      );
    case 'check':
      return (
        <Stack gap="3" align="center">
          <Inline gap="3" align="center" wrap="nowrap">
            <Text role="headingSm" style={styles.shrink}>
              {check}
            </Text>
            <ReadToMe size="small" text={check} />
          </Inline>
          <Inline gap="3" justify="center" wrap="wrap">
            <Button tone="accent" size="lg" onPress={onSaid}>
              ⭐ We said it!
            </Button>
            <Button tone="accent" size="lg" variant="soft" onPress={again}>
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
  return phase.at === 'listen' || phase.at === 'turn' || phase.at === 'nudge'
    ? bits[phase.bit]
    : undefined;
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
  readonly onDeaf: (why: Deafness) => void;
  readonly onAgain: () => void;
  /**
   * The turn is over: the child was heard trying or says they did, the
   * microphone was on and heard nothing, or nobody listened.
   */
  readonly onDone: (how: 'said' | 'silent' | 'unheard') => void;
}) {
  // Kept from the turn's start, so a download that ends midway doesn't restart it.
  const [ears, setEars] = useState<'off' | 'opening' | 'open'>(listens ? 'opening' : 'off');
  const [limit] = useState(listens ? ms + listenerLagMs : ms);
  const [gone, setGone] = useState(0);
  const [heard, setHeard] = useState(false);
  /** The browser takes a while to turn on the microphone: it is asking a grown-up. */
  const [asking, setAsking] = useState(false);
  const opened = useRef(false);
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
        onStart: () => {
          opened.current = true;
          setEars('open');
        },
        onHeard: (said) => {
          const flags = heardWords(expected, said);
          if (!passes('try', flags, said)) return;
          heardAt.current = Date.now();
          setHeard(true);
          if (!flags.every(Boolean)) return;
          listener.current?.cancel();
          done('said');
        },
        onEnd: (failed) => {
          listener.current = undefined;
          // Browsers stop listening after some quiet: a slow starter is still heard.
          if (!failed && heardAt.current === undefined && ++reopened.current <= mostReopened) {
            start();
            return;
          }
          setEars('off');
          if (!failed) return;
          // Not the child's silence, so it isn't asked for again.
          opened.current = false;
          onDeaf(failed);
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
    if (!waiting) return;
    const timer = setTimeout(() => setAsking(true), askingMs);
    return () => clearTimeout(timer);
  }, [waiting]);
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
      done(heardAt.current !== undefined ? 'said' : opened.current ? 'silent' : 'unheard');
    }, 100);
    return () => clearInterval(timer);
  }, [waiting, limit]);

  return (
    <Stack gap="3" align="center" style={styles.turn}>
      <Text role="heading">
        {heard
          ? '👂 I hear you!'
          : ears === 'open'
            ? '🎤 Your turn! I’m listening…'
            : waiting && asking
              ? '🎤 Tap “Allow” so I can hear you!'
              : '🗣️ Your turn!'}
      </Text>
      <View style={styles.bar}>
        <Progress value={gone * 100} accessibilityLabel="Time to say it" />
      </View>
      <Inline gap="3" justify="center" wrap="wrap">
        <Button tone="accent" size="lg" onPress={() => onDone('said')}>
          ✓ I said it!
        </Button>
        <Button tone="accent" size="lg" variant="soft" onPress={onAgain}>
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
