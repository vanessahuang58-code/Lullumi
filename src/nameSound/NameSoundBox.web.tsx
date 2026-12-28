import { useController } from '@data-client/react';
import { Button, Card, Inline, Input, Stack, Text } from '@reactive/silk-native';
import { useEffect, useRef, useState } from 'react';

import { voicePromise } from '@/family/promise';
import { useGrownUpQuestion } from '@/family/useGrownUpQuestion';
import { nameSlot, nameSlug } from '@/reading/recorded';
import { prepareNarration, sayName } from '@/reading/recordedVoice';
import { hush, say } from '@/reading/speech';
import { useRecordings } from '@/reading/useStoryteller';

import { canHearNames, getNameListener, namesLike, NoMicrophone, recordName } from './hearName';
import type { NameSoundBoxProps } from './NameSoundBox';

type Step =
  | {
      readonly at:
        | 'asleep'
        | 'check'
        | 'unknown'
        | 'grownUp'
        | 'noneFit'
        | 'ready'
        | 'opening'
        | 'listening'
        | 'thinking';
    }
  | { readonly at: 'offer'; readonly sounds: readonly string[]; readonly showing: number };

/** How many ways to say a name are offered for one try. */
const offers = 6;

/**
 * Lets a grown-up hear how the storyteller says the child's name and tell us
 * whether it's right. If not, they teach it: they say the name, the closest recorded names are said back, and the one
 * they keep is used in every story. Their voice stays on this device and is
 * let go right after. `onChange` gets the kept sound.
 */
export function NameSoundBox({ name, ...props }: NameSoundBoxProps) {
  const typed = name.trim();
  if (typed === '' || !canHearNames()) return null;
  // Another name starts over, so what was heard for one is never kept for the other.
  return <OneName key={typed} typed={typed} {...props} />;
}

function OneName({
  typed,
  value,
  onChange,
  grownUpHere = false,
}: Omit<NameSoundBoxProps, 'name'> & { readonly typed: string }) {
  const ctrl = useController();
  const kept = value?.name === typed ? value.sound : undefined;
  // Nothing to read here but the name.
  useRecordings(nameSlot, true);
  const [step, setStep] = useState<Step>({ at: 'asleep' });
  const [problem, setProblem] = useState<string>();
  const recording = useRef<AbortController>(undefined);
  const gone = useRef(false);
  useEffect(() => {
    gone.current = false;
    return () => {
      gone.current = true;
      recording.current?.abort();
    };
  }, []);

  const hear = (sound: string) => {
    hush();
    sayName(sound, () => say(`${typed}.`));
  };

  const teach = () => setStep({ at: grownUpHere ? 'ready' : 'grownUp' });
  const checkSound = () => {
    setProblem(undefined);
    setStep({ at: 'check' });
    hush();
    const hearIt = () => {
      if (gone.current) return;
      sayName(kept ?? nameSlug(typed), () => {
        // The device's voice does its best with a name that isn't recorded.
        say(`${typed}.`);
        setStep({ at: 'unknown' });
      });
    };
    // At once where possible: some browsers only play sound right after a tap.
    const loading = prepareNarration(nameSlot);
    if (loading === undefined) hearIt();
    else void loading.then(hearIt);
  };
  const keep = (sound: string) => {
    onChange({ name: typed, sound });
    setStep({ at: 'asleep' });
  };

  async function listen() {
    hush();
    setProblem(undefined);
    setStep({ at: 'opening' });
    recording.current = new AbortController();
    try {
      // Fetched while the grown-up talks.
      const listener = ctrl.fetch(getNameListener);
      listener.catch(() => undefined);
      const said = await recordName(recording.current.signal, () => setStep({ at: 'listening' }));
      if (gone.current) return;
      setStep({ at: 'thinking' });
      const sounds = await namesLike(said, nameSlug(typed), await listener, offers);
      if (gone.current) return;
      if (sounds.length === 0) {
        setProblem('We didn’t hear a name. Try again, a little closer.');
        setStep({ at: 'ready' });
        return;
      }
      setStep({ at: 'offer', sounds, showing: 0 });
      hear(sounds[0]!);
    } catch (error) {
      setProblem(
        error instanceof NoMicrophone
          ? 'The microphone is off for this site. Turn it on in your browser, then try again.'
          : 'That didn’t work. Try again, and if it keeps happening, check the internet.',
      );
      setStep({ at: 'ready' });
    }
  }

  return (
    <Card padding="4" radius="lg">
      <Stack gap="3">
        {step.at === 'asleep' ? (
          <>
            <Inline gap="3" align="center" wrap="wrap">
              <Button variant="soft" tone="accent" onPress={checkSound}>
                🔊 Hear how we say {typed}
              </Button>
            </Inline>
            {kept === undefined ? null : (
              <Text role="bodySm" tone="secondary">
                ✓ Every story says it the way you picked.
              </Text>
            )}
          </>
        ) : null}
        {step.at === 'check' ? (
          <>
            <Text role="body">Did we say {typed} right?</Text>
            <Inline gap="3" wrap="wrap">
              <Button tone="accent" onPress={() => keep(kept ?? nameSlug(typed))}>
                ✓ Yes, that’s it
              </Button>
              <Button variant="soft" tone="accent" onPress={checkSound}>
                🔊 Hear it again
              </Button>
              <Button variant="soft" onPress={teach}>
                🎤 No, let me say it
              </Button>
            </Inline>
          </>
        ) : null}
        {step.at === 'unknown' ? (
          <>
            <Text role="body">
              Our storyteller hasn’t learned {typed} yet. Say it for us, and we’ll find the closest
              sound.
            </Text>
            <Inline gap="3" wrap="wrap">
              <Button tone="accent" onPress={teach}>
                🎤 Teach us to say it
              </Button>
              <Button variant="soft" onPress={() => setStep({ at: 'asleep' })}>
                Not now
              </Button>
            </Inline>
          </>
        ) : null}
        {step.at === 'noneFit' ? (
          <>
            <Text role="body">
              Sorry, we don’t have the right sound for {typed} yet. You can try again now, or any
              time later: open a book and tap Change next to the name.
            </Text>
            <Inline gap="3" wrap="wrap">
              <Button tone="accent" onPress={listen}>
                🎤 Say it again
              </Button>
              <Button variant="soft" onPress={() => setStep({ at: 'asleep' })}>
                Not now
              </Button>
            </Inline>
          </>
        ) : null}
        {step.at === 'grownUp' ? <GrownUpFirst onPass={() => setStep({ at: 'ready' })} /> : null}
        {step.at === 'ready' ? (
          <>
            <Text role="body">
              Grown-ups: tap the microphone and say “{typed}” once, the way your family says it.
            </Text>
            <Text role="bodySm" tone="secondary">
              {voicePromise.beside}
            </Text>
            <Inline gap="3" wrap="wrap">
              <Button tone="accent" size="lg" onPress={listen}>
                🎤 Say the name
              </Button>
              <Button variant="soft" size="lg" onPress={() => setStep({ at: 'asleep' })}>
                Not now
              </Button>
            </Inline>
          </>
        ) : null}
        {step.at === 'opening' ? <Text role="body">Opening the microphone…</Text> : null}
        {step.at === 'listening' ? (
          <Inline gap="3" align="center" wrap="wrap">
            <Text role="body">🎤 Listening… say “{typed}”</Text>
            <Button variant="soft" onPress={() => recording.current?.abort()}>
              Done
            </Button>
          </Inline>
        ) : null}
        {step.at === 'thinking' ? (
          <Text role="body">Learning it… the first time takes a moment.</Text>
        ) : null}
        {step.at === 'offer' ? (
          <>
            <Text role="body">Did we say it right?</Text>
            <Inline gap="3" wrap="wrap">
              <Button tone="accent" onPress={() => keep(step.sounds[step.showing]!)}>
                ✓ Yes, keep it
              </Button>
              <Button variant="soft" tone="accent" onPress={() => hear(step.sounds[step.showing]!)}>
                🔊 Hear it again
              </Button>
              <Button
                variant="soft"
                onPress={() => {
                  const showing = step.showing + 1;
                  if (showing === step.sounds.length) return setStep({ at: 'noneFit' });
                  setStep({ ...step, showing });
                  hear(step.sounds[showing]!);
                }}
              >
                {step.showing + 1 < step.sounds.length ? 'Not quite, try another' : 'None of these'}
              </Button>
              <Button variant="soft" onPress={listen}>
                🎤 Say it again
              </Button>
            </Inline>
            <Text role="bodySm" tone="secondary">
              Every story will say {typed} the way you keep here.
            </Text>
          </>
        ) : null}
        {problem === undefined ? null : (
          <Text role="bodySm" tone="secondary">
            {problem}
          </Text>
        )}
      </Stack>
    </Card>
  );
}

function GrownUpFirst({ onPass }: { readonly onPass: () => void }) {
  const { question, answer, setAnswer, wrong, check } = useGrownUpQuestion(onPass);
  return (
    <Stack gap="2">
      <Text role="label" nativeID="name-sound-question">
        This uses the microphone, so get your grown-up! What is {question}?
      </Text>
      <Inline gap="3" align="center" wrap="wrap">
        <Input
          size="lg"
          value={answer}
          onChangeText={setAnswer}
          onSubmitEditing={check}
          inputMode="numeric"
          accessibilityLabelledBy="name-sound-question"
          autoComplete="off"
          maxLength={3}
        />
        <Button tone="accent" size="lg" disabled={answer.trim() === ''} onPress={check}>
          Okay
        </Button>
      </Inline>
      {wrong ? (
        <Text role="bodySm" tone="secondary">
          Not quite. Here is a new one.
        </Text>
      ) : null}
    </Stack>
  );
}
