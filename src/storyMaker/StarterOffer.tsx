import { Button, Dialog, Inline, Stack } from '@reactive/silk-native';
import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

import { loadSaved, save } from '@/storage/device';
import { ReadToMe } from '@/ui/ReadToMe';
import { useInFront } from '@/ui/useInFront';

/** Only a new family is asked: on this many first visits. */
const visitsAsked = 2;
/** How long a child does nothing before the question. */
export const quietMs = 30_000;
/** How long on the page without an idea is too long, however busy the child is with the rest... */
export const longMs = 60_000;
/** ...once they pause for a moment. */
export const pauseMs = 4_000;

const visitsName = 'story-maker-visits';
const question = 'Need a story starter?';
/** Anything a child does in the browser that shows they are busy. */
const busy = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const;

/**
 * On a family's first visits to the story maker, asks whether they would like a story starter
 * once the child has done nothing for a while. Once a visit at most.
 */
export function StarterOffer({
  waiting,
  onYes,
}: {
  /** Whether the page still waits for an idea: none is typed, being said or picked. */
  readonly waiting: boolean;
  readonly onYes: () => void;
}) {
  const [early] = useState(() => (loadSaved<number>(visitsName) ?? 0) < visitsAsked);
  const [state, setState] = useState<'not-asked' | 'open' | 'answered'>('not-asked');
  const inFront = useInFront(() => setState((now) => (now === 'open' ? 'answered' : now)));
  const opened = useRef(0);
  useEffect(() => {
    opened.current = Date.now();
    if (early) save(visitsName, (loadSaved<number>(visitsName) ?? 0) + 1);
  }, [early]);
  const mayAsk = early && waiting && state === 'not-asked';
  useEffect(() => {
    if (!mayAsk) return;
    let timer: ReturnType<typeof setTimeout>;
    const startClock = () => {
      clearTimeout(timer);
      const untilLong = opened.current + longMs - Date.now();
      timer = setTimeout(
        () => (inFront.current ? setState('open') : startClock()),
        Math.min(quietMs, Math.max(pauseMs, untilLong)),
      );
    };
    startClock();
    if (Platform.OS !== 'web') return () => clearTimeout(timer);
    for (const event of busy) window.addEventListener(event, startClock, { passive: true });
    return () => {
      clearTimeout(timer);
      for (const event of busy) window.removeEventListener(event, startClock);
    };
  }, [mayAsk, inFront]);
  const close = () => setState('answered');
  return (
    <Dialog.Root open={state === 'open'} onOpenChange={(open) => !open && close()}>
      <Dialog.Content testID="starter-offer">
        <Stack gap="5">
          <Inline gap="3" align="center" wrap="nowrap">
            <ReadToMe size="small" text={question} />
            <Dialog.Title size="md">{question}</Dialog.Title>
          </Inline>
          <Inline gap="3" justify="center" wrap="wrap">
            <Button
              tone="accent"
              size="lg"
              onPress={() => {
                close();
                onYes();
              }}
            >
              💡 Yes, please!
            </Button>
            <Button tone="neutral" variant="ghost" size="lg" onPress={close}>
              No, thanks
            </Button>
          </Inline>
        </Stack>
      </Dialog.Content>
    </Dialog.Root>
  );
}
