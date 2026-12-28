import { Button, Dialog, Inline, Progress, Stack, Text } from '@reactive/silk-native';
import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { StyleSheet } from 'react-native';

import { voicePromise } from '@/family/promise';
import {
  echoBits,
  echoSizes,
  echoTurnMs,
  echoWaits,
  type EchoBit,
  type EchoSize,
  type EchoWait,
} from '@/reading/echo';
import {
  hearingSupport,
  listen,
  prepareHearing,
  type Hearing,
  type Listener,
} from '@/reading/listen';
import { heardWords, passes } from '@/reading/match';
import { say } from '@/reading/speech';
import { useRecorded } from '@/reading/useStoryteller';
import { tokens } from '@/reading/words';
import { buttonGlow } from '@/ui/buttonGlow';
import { Choices } from '@/ui/Choices';
import { ReadToMe } from '@/ui/ReadToMe';
import { useInFront } from '@/ui/useInFront';

import type { ReaderSettingsValues } from './settings';

/** Where a page being repeated is: the first question, a bit read or said back, or the end. */
export type EchoPhase =
  | { readonly at: 'ask' }
  | { readonly at: 'intro' }
  | { readonly at: 'listen' | 'turn'; readonly bit: number }
  | { readonly at: 'check' };

/** The page's words that glow: the bit being read, or being said back. */
export interface EchoGlow {
  readonly from: number;
  readonly to: number;
  readonly turn: boolean;
}

/** Which words glow in a phase, if any. */
export function echoGlow(
  phase: EchoPhase | undefined,
  text: string,
  size: EchoSize,
): EchoGlow | undefined {
  if (phase?.at !== 'listen' && phase?.at !== 'turn') return undefined;
  const bit = echoBits(text, size)[phase.bit];
  return bit && { from: bit.from, to: bit.to, turn: phase.at === 'turn' };
}

const sizeText: Readonly<Record<EchoSize, string>> = { few: 'A few words', one: 'One word' };
const waitText: Readonly<Record<EchoWait, string>> = { normal: 'Normal', longer: 'Longer' };

const intro = 'Listen first, then say it after me.';
const question =
  'Should I read a few words at a time, or one word? And how much time do you need to answer?';
const check = 'Did you say it out loud?';

/** How long the child must be quiet, in milliseconds, before a bit counts as said to its end. */
const quietMs = 2000;
/** How often one turn starts listening again, so a listener that keeps ending can't spin. */
const mostReopened = 3;
/** The listener writes words down a moment after they are said, so a turn it hears lasts longer. */
const listenerLagMs = 1500;

/**
 * Repeat after me: the storyteller reads a little bit of the page, then the
 * child says it back, until the page is done. How much at a time and how long
 * the child has are asked the first time only, and kept for every book. Where
 * the device can hear on its own, Lullumi listens and any real try goes on;
 * elsewhere a turn ends by itself or at a tap. It shows only in books whose
 * little bits were recorded. As everywhere, a bit with a name nobody recorded
 * is said in the device's voice.
 */
export function RepeatAfterMe({
  text,
  settings,
  phase,
  onPhase,
  onSettings,
  onSaid,
}: {
  /** The page's words. */
  readonly text: string;
  readonly settings: HowToRepeatValues;
  /** Left out while the page is not being repeated. */
  readonly phase: EchoPhase | undefined;
  readonly onPhase: (phase: EchoPhase | undefined) => void;
  readonly onSettings: (picked: HowToRepeatValues) => void;
  /** The child said the whole page out loud. */
  readonly onSaid: () => void;
}) {
  const { echoSize, echoWait, echoAsked } = settings;
  const bits = echoBits(text, echoSize);
  // Never talks once the book is closed or another page is over it.
  useInFront(() => onPhase(undefined));

  const [hearing, setHearing] = useState<Hearing>();
  const repeating = phase !== undefined;
  // Asked only once a page is repeated: a page just read has no use for the microphone.
  useEffect(() => {
    if (!repeating) return;
    let live = true;
    void hearingSupport().then((support) => live && setHearing(support));
    return () => {
      live = false;
    };
  }, [repeating]);
  /** The bits the child was heard saying. */
  const tried = useRef(new Set<number>());

  const recorded = useRecorded(bits.map(({ say: words }) => words));
  const leave = useEffectEvent(() => phase && onPhase(undefined));
  useEffect(() => {
    if (recorded === false) leave();
  }, [recorded]);
  if (!recorded) return null;

  /** Reads from the page's first bit, or says what to do first. */
  const begin = (at: 'intro' | 'listen') => {
    tried.current.clear();
    onPhase(at === 'intro' ? { at } : { at, bit: 0 });
  };
  /** Gets the listener ready, at a tap as browsers require. Turns go by time until then. */
  const wakeEars = async () => {
    if ((hearing ?? (await hearingSupport())) === 'needs-download') {
      setHearing((await prepareHearing()) ? 'ready' : 'unavailable');
    }
  };
  const goOn = (bit: number, heard: boolean) => {
    if (heard) tried.current.add(bit);
    if (bit + 1 < bits.length) onPhase({ at: 'listen', bit: bit + 1 });
    // Heard saying most of the page: no need to ask.
    else if (tried.current.size * 2 >= bits.length) onSaid();
    else onPhase({ at: 'check' });
  };

  if (phase === undefined || phase.at === 'ask') {
    return (
      <Inline gap="2" align="center" justify="center" style={styles.row}>
        <Button
          tone="accent"
          size="lg"
          style={buttonGlow.bright}
          onPress={() => {
            if (!echoAsked) return onPhase({ at: 'ask' });
            void wakeEars();
            begin('listen');
          }}
        >
          🗣️ Repeat after me
        </Button>
        {echoAsked ? (
          <Button
            tone="neutral"
            variant="ghost"
            size="lg"
            accessibilityLabel="Change how we repeat"
            onPress={() => onPhase({ at: 'ask' })}
          >
            ⚙️
          </Button>
        ) : null}
        {phase === undefined ? null : (
          <HowToRepeat
            settings={settings}
            listens={hearing === 'ready' || hearing === 'needs-download'}
            onStart={(picked) => {
              onSettings(picked);
              void wakeEars();
              begin('intro');
            }}
            onClose={() => onPhase(undefined)}
          />
        )}
      </Inline>
    );
  }

  if (phase.at === 'check') {
    return (
      <Inline gap="2" align="center" justify="center" wrap="wrap" style={styles.row}>
        <ReadToMe size="small" text={check} label={check} />
        <Button
          tone="accent"
          size="lg"
          style={buttonGlow.bright}
          accessibilityHint="For a grown-up to tap once the child has said the page"
          onPress={onSaid}
        >
          ⭐ We said it!
        </Button>
        <Button
          tone="neutral"
          variant="soft"
          size="lg"
          accessibilityLabel="Again"
          onPress={() => begin('listen')}
        >
          ↺
        </Button>
      </Inline>
    );
  }

  const stop = (
    <Button
      tone="neutral"
      variant="soft"
      size="lg"
      accessibilityLabel="Stop repeating"
      onPress={() => onPhase(undefined)}
    >
      ◼
    </Button>
  );

  if (phase.at === 'turn') {
    return (
      <Inline gap="3" align="center" justify="center" style={styles.row}>
        <ChildsTurn
          key={phase.bit}
          words={bits[phase.bit]!.say}
          ms={echoTurnMs(bits[phase.bit]!, echoWait)}
          listens={hearing === 'ready'}
          onDeaf={() => setHearing('unavailable')}
          onDone={(heard) => goOn(phase.bit, heard)}
        />
        {stop}
      </Inline>
    );
  }

  return (
    <Inline gap="3" align="center" justify="center" style={styles.row}>
      <Reading
        key={phase.at === 'intro' ? 'intro' : phase.bit}
        words={phase.at === 'intro' ? intro : bits[phase.bit]!.say}
        onRead={() =>
          onPhase(phase.at === 'intro' ? { at: 'listen', bit: 0 } : { at: 'turn', bit: phase.bit })
        }
        onCut={() => onPhase(undefined)}
      />
      {stop}
    </Inline>
  );
}

/** Says some words as it appears. Another voice, such as 🔊, cuts it off and ends the repeating. */
function Reading({
  words,
  onRead,
  onCut,
}: {
  readonly words: EchoBit['say'];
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
  return <Text role="label">👂 Listen…</Text>;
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
  onDone,
}: {
  readonly words: string;
  readonly ms: number;
  /** Whether Lullumi can hear the child; otherwise the turn goes by time alone. */
  readonly listens: boolean;
  /** Listening failed, such as when the microphone was not allowed. */
  readonly onDeaf: () => void;
  /** The turn is over, and whether the child was heard trying. */
  readonly onDone: (heard: boolean) => void;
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
    <>
      <Stack gap="1" style={styles.turn}>
        <Text role="label">{ears === 'open' ? '🎤 Your turn!' : '🗣️ Your turn!'}</Text>
        <Progress value={gone * 100} accessibilityLabel="Time to say it" />
      </Stack>
      <Button tone="accent" size="lg" onPress={() => onDone(heardAt.current !== undefined)}>
        ✓ I said it!
      </Button>
    </>
  );
}

type HowToRepeatValues = Pick<ReaderSettingsValues, 'echoSize' | 'echoWait' | 'echoAsked'>;

/** Asked before the first time, and from ⚙️ later: how much to read at a time, and how long to wait. */
function HowToRepeat({
  settings,
  listens,
  onStart,
  onClose,
}: {
  readonly settings: HowToRepeatValues;
  /** Whether the microphone will be used, so parents are told what it does. */
  readonly listens: boolean;
  readonly onStart: (picked: HowToRepeatValues) => void;
  readonly onClose: () => void;
}) {
  const [picked, setPicked] = useState<HowToRepeatValues>({
    echoSize: settings.echoSize,
    echoWait: settings.echoWait,
    echoAsked: true,
  });
  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Content placement="bottom">
        <Stack gap="4">
          <Inline justify="between" align="center" wrap="nowrap">
            <Dialog.Title size="lg">How should we read?</Dialog.Title>
            <ReadToMe size="small" text={question} label="Read the question to me" />
          </Inline>
          <RepeatAfterMeSettings
            settings={picked}
            onChange={(changes) => setPicked({ ...picked, ...changes })}
          />
          {listens ? (
            <Text role="bodySm" tone="secondary">
              {`🎤 ${voicePromise.beside}`}
            </Text>
          ) : null}
          <Button tone="accent" size="lg" onPress={() => onStart(picked)}>
            Let’s read!
          </Button>
        </Stack>
      </Dialog.Content>
    </Dialog.Root>
  );
}

/** The two choices of "Repeat after me". Picking one answers the question a book would ask. */
export function RepeatAfterMeSettings({
  settings,
  onChange,
}: {
  readonly settings: HowToRepeatValues;
  readonly onChange: (changes: Partial<HowToRepeatValues>) => void;
}) {
  return (
    <>
      <Choices
        label="She reads"
        options={echoSizes.map((value) => ({ value, text: sizeText[value] }))}
        value={settings.echoSize}
        onChange={(echoSize) => onChange({ echoSize, echoAsked: true })}
      />
      <Choices
        label="Time to answer"
        options={echoWaits.map((value) => ({ value, text: waitText[value] }))}
        value={settings.echoWait}
        onChange={(echoWait) => onChange({ echoWait, echoAsked: true })}
      />
    </>
  );
}

const styles = StyleSheet.create({
  /** One height for every phase, so the page above doesn't jump. */
  row: { minHeight: 68, paddingHorizontal: 16, paddingTop: 8 },
  turn: { width: 120 },
});
