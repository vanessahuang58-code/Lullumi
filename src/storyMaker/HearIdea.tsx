import { Button, Inline } from '@reactive/silk-native';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet } from 'react-native';

import { hasDeviceVoice, say } from '@/reading/speech';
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
  // Asked before the tap, since some browsers only speak right after one. `undefined`: not known yet.
  const [hasVoice, setHasVoice] = useState<boolean>();
  useEffect(() => {
    let here = true;
    // Some browsers never answer when they have no voices; a late answer still counts.
    const silent = setTimeout(() => setHasVoice(false), silentMs);
    void hasDeviceVoice().then((found) => {
      clearTimeout(silent);
      if (here) setHasVoice(found);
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
        size="lg"
        style={styles.round}
        accessibilityLabel="Read my idea to me"
        disabled={disabled || !words || !hasVoice}
        onPress={() => {
          stop.current = say(words, { deviceOnly: true });
        }}
      >
        🔊
      </Button>
      {hasVoice === false ? (
        <InfoTip label="About: Read my idea to me">
          This device has no voice of its own that can read your idea. Lumi never sends your words
          away to be read.
        </InfoTip>
      ) : null}
    </Inline>
  );
}

const styles = StyleSheet.create({
  round: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    paddingHorizontal: 0,
  },
});
