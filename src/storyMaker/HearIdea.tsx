import { Button, Inline } from '@reactive/silk-native';
import { useEffect, useRef, useState } from 'react';

import { privateVoice, say } from '@/reading/speech';
import { removeBlocked } from '@/safety/blockedWords';
import { InfoTip } from '@/ui/InfoTip';
import { spoken } from '@/ui/ReadToMe';
import { useInFront } from '@/ui/useInFront';

/** How long to wait for the device to list its voices before saying it has none. */
const silentMs = 3000;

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
    // Some browsers never answer when they have no voices; a late answer still counts.
    const silent = setTimeout(() => setVoice(null), silentMs);
    void privateVoice().then((found) => {
      clearTimeout(silent);
      if (here) setVoice(found ?? null);
    });
    return () => {
      here = false;
      clearTimeout(silent);
    };
  }, []);
  const stop = useRef<(() => void) | undefined>(undefined);
  useInFront(() => stop.current?.());
  // Checked as it will sound, so a picture can't hide a word by splitting it. The word still
  // being typed is checked too: the box itself waits for it to be finished.
  const words = removeBlocked(spoken(idea), { finished: true }).text.trim();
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
