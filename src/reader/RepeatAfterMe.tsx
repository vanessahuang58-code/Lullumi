import { useCache } from '@data-client/react';
import { Button, Dialog, Inline, Progress, Stack, Text } from '@reactive/silk-native';
import { useEffect, useEffectEvent, useState } from 'react';
import { StyleSheet } from 'react-native';

import {
  echoBits,
  echoSizes,
  echoTurnMs,
  echoWaits,
  type EchoBit,
  type EchoSize,
  type EchoWait,
} from '@/reading/echo';
import { clipsFor } from '@/reading/recorded';
import { getRecordings } from '@/reading/recordedVoice';
import { say } from '@/reading/speech';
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

/**
 * Repeat after me: the storyteller reads a little bit of the page, then the
 * child says it back, until the page is done. How much at a time and how long
 * the child has are asked the first time only, and kept for every book. It
 * shows only where the little bits were recorded, so the voice never changes
 * halfway through a page.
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
  readonly settings: HowToRepeatValues & Pick<ReaderSettingsValues, 'name'>;
  /** Left out while the page is not being repeated. */
  readonly phase: EchoPhase | undefined;
  readonly onPhase: (phase: EchoPhase | undefined) => void;
  readonly onSettings: (picked: HowToRepeatValues) => void;
  /** The child said the whole page out loud. */
  readonly onSaid: () => void;
}) {
  const { name, echoSize, echoWait, echoAsked } = settings;
  const recordings = useCache(getRecordings);
  const bits = echoBits(text, echoSize);
  // Never talks once the book is closed or another page is over it.
  useInFront(() => onPhase(undefined));

  // A page with a name nobody recorded still counts: only the bits with the name differ.
  const recorded =
    recordings !== undefined &&
    bits.some(({ say: words }) => clipsFor(recordings.manifest, words, name) !== undefined);
  if (!recorded) return null;

  const goOn = (bit: number) =>
    onPhase(bit + 1 < bits.length ? { at: 'listen', bit: bit + 1 } : { at: 'check' });

  if (phase === undefined || phase.at === 'ask') {
    return (
      <Inline gap="2" align="center" justify="center" style={styles.row}>
        <Button
          tone="accent"
          size="lg"
          style={buttonGlow.bright}
          onPress={() => onPhase(echoAsked ? { at: 'listen', bit: 0 } : { at: 'ask' })}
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
            onStart={(picked) => {
              onSettings(picked);
              onPhase({ at: 'intro' });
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
          onPress={() => onPhase({ at: 'listen', bit: 0 })}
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
          ms={echoTurnMs(bits[phase.bit]!, echoWait)}
          onDone={() => goOn(phase.bit)}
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

/** The child's turn to say it: a bar fills, and it goes on by itself or at a tap. */
function ChildsTurn({ ms, onDone }: { readonly ms: number; readonly onDone: () => void }) {
  const [gone, setGone] = useState(0);
  const done = useEffectEvent(onDone);
  useEffect(() => {
    const started = Date.now();
    const timer = setInterval(() => {
      const passed = Date.now() - started;
      setGone(Math.min(1, passed / ms));
      if (passed < ms) return;
      clearInterval(timer);
      done();
    }, 100);
    return () => clearInterval(timer);
  }, [ms]);
  return (
    <>
      <Stack gap="1" style={styles.turn}>
        <Text role="label">🗣️ Your turn!</Text>
        <Progress value={gone * 100} accessibilityLabel="Time to say it" />
      </Stack>
      <Button tone="accent" size="lg" onPress={onDone}>
        ✓ I said it!
      </Button>
    </>
  );
}

type HowToRepeatValues = Pick<ReaderSettingsValues, 'echoSize' | 'echoWait' | 'echoAsked'>;

/** Asked before the first time, and from ⚙️ later: how much to read at a time, and how long to wait. */
function HowToRepeat({
  settings,
  onStart,
  onClose,
}: {
  readonly settings: HowToRepeatValues;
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
