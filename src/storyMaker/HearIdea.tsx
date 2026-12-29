import { Button, Inline } from '@reactive/silk-native';
import { useEffect, useRef, useState } from 'react';

import { privateVoice, say } from '@/reading/speech';
import { removeBlocked } from '@/safety/blockedWords';
import { InfoTip } from '@/ui/InfoTip';
import { spoken } from '@/ui/ReadToMe';
import { useInFront } from '@/ui/useInFront';

/**
 * Reads the child's own idea back, for children who can't read what they
 * wrote. Only a voice on the device itself says it, so the idea is never sent
 * away; without one, the button rests and says why.
 */
export function HearIdea({
  idea,
  disabled = false,
}: {
  readonly idea: string;
  /** Rests, such as while a microphone listens and would hear it. */
  readonly disabled?: boolean;
}) {
  // Found before the tap, since some browsers only speak right after one. `null`: there is none.
  const [voice, setVoice] = useState<string | null>();
  useEffect(() => {
    let here = true;
    void privateVoice().then((found) => {
      if (here) setVoice(found ?? null);
    });
    return () => {
      here = false;
    };
  }, []);
  const stop = useRef<(() => void) | undefined>(undefined);
  useInFront(() => stop.current?.());
  // The word still being typed is checked too: the box itself waits for it to be finished.
  const words = spoken(removeBlocked(idea, { finished: true }).text);
  return (
    <Inline gap="2" align="center" wrap="nowrap">
      <Button
        variant="soft"
        tone="accent"
        size="md"
        disabled={disabled || !words || !voice}
        onPress={() => {
          if (voice) stop.current = say(words, { voice });
        }}
      >
        🔊 Read my idea to me
      </Button>
      {voice === null ? (
        <InfoTip label="About: Read my idea to me">
          This device has no voice of its own that can read your idea. Lumi never sends your words
          away to be read.
        </InfoTip>
      ) : null}
    </Inline>
  );
}
