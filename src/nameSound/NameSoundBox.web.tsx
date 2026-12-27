import { useController } from '@data-client/react';
import { Button, Card, Inline, Input, Stack, Text } from '@reactive/silk-native';
import { useEffect, useRef, useState } from 'react';

import { voicePromise } from '@/family/promise';
import { useGrownUpQuestion } from '@/family/useGrownUpQuestion';
import { nameSlot, nameSlug } from '@/reading/recorded';
import { sayName } from '@/reading/recordedVoice';
import { hush, say } from '@/reading/speech';
import { useRecordings } from '@/reading/useStoryteller';

import { canHearNames, getNameListener, namesLike, NoMicrophone, recordName } from './hearName';
import type { NameSoundBoxProps } from './NameSoundBox';

type Step =
  | { readonly at: 'asleep' | 'grownUp' | 'ready' | 'opening' | 'listening' | 'thinking' }
  | { readonly at: 'offer'; readonly sounds: readonly string[]; readonly showing: number };

/** How many ways to say a name are offered before going back to the first. */
const offers = 6;

/**
 * Lets a grown-up hear how the storyteller says the child's name, and teach
 * it: they say the name, the closest recorded names are said back, and the one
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
              <Button variant="soft" tone="accent" onPress={() => hear(kept ?? nameSlug(typed))}>
                🔊 Hear how we say {typed}
              </Button>
              <Button
                variant="soft"
                onPress={() => setStep({ at: grownUpHere ? 'ready' : 'grownUp' })}
              >
                🎤 Teach us to say it
              </Button>
            </Inline>
            {kept === undefined ? null : (
              <Text role="bodySm" tone="secondary">
                ✓ Said the way you taught us.
              </Text>
            )}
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
              <Button
                tone="accent"
                onPress={() => {
                  onChange({ name: typed, sound: step.sounds[step.showing]! });
                  setStep({ at: 'asleep' });
                }}
              >
                ✓ Yes, keep it
              </Button>
              <Button variant="soft" tone="accent" onPress={() => hear(step.sounds[step.showing]!)}>
                🔊 Hear it again
              </Button>
              {step.sounds.length > 1 ? (
                <Button
                  variant="soft"
                  onPress={() => {
                    const showing = (step.showing + 1) % step.sounds.length;
                    setStep({ ...step, showing });
                    hear(step.sounds[showing]!);
                  }}
                >
                  Not quite, try another
                </Button>
              ) : null}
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
