import { Button, Inline, Spinner, Stack, Text } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import { voicePromise } from '@/family/promise';

import { canHear, type Deafness, type Hearing } from './listenTypes';

/** What each reason for not hearing means, and the way on, for the grown-up. */
const trouble = {
  unavailable: {
    title: 'Lullumi can’t hear you in this browser.',
    help: 'It can in Chrome on a computer. Here,',
    retry: false,
  },
  blocked: {
    title: 'The microphone is off, so Lullumi can’t hear you.',
    help: 'Grown-ups: tap the little icon beside the web address, turn on the microphone, then tap “Try again”. Or go on without it:',
    retry: true,
  },
  broken: {
    title: 'Lullumi’s ears aren’t working right now.',
    help: 'Tap “Try again”, or go on without them:',
    retry: true,
  },
} as const;

/** Whether Lullumi can hear the child right now, always said plainly, with a way on when it can't. */
export function EarsNote({
  hearing,
  downloading = false,
  without = 'say the words out loud, then tap the button yourself',
  onRetry,
}: {
  /** Nothing shows until it is known. */
  readonly hearing: Hearing | Deafness | undefined;
  /** The listener is being fetched right now, while the child goes on without it. */
  readonly downloading?: boolean;
  /** What to do when it can't hear, in the middle of a sentence. */
  readonly without?: string;
  /** Checks the listener again, so the next turn asks for the microphone. Runs straight from a tap. */
  readonly onRetry: () => void;
}) {
  if (hearing === undefined) return null;
  if (canHear(hearing)) {
    return (
      <Stack gap="2" align="center">
        {downloading ? (
          <Inline gap="2" align="center" justify="center" wrap="nowrap">
            <Spinner size="sm" />
            <Text role="body" style={styles.words}>
              Getting Lullumi’s ears ready. This happens once and can take a few minutes. Until
              then, tap the button after you say it.
            </Text>
          </Inline>
        ) : null}
        <Text role="bodySm" tone="secondary" style={styles.words}>
          {voicePromise.beside}
        </Text>
      </Stack>
    );
  }
  const { title, help, retry } = trouble[hearing];
  return (
    <Stack gap="2" align="center" accessibilityLiveRegion="polite" style={styles.note}>
      <Text role="label" style={styles.words}>
        {`🔇 ${title}`}
      </Text>
      <Text role="bodySm" tone="secondary" style={styles.words}>
        {`${help} ${without}.`}
      </Text>
      {retry ? (
        <Inline justify="center">
          <Button tone="accent" variant="soft" size="md" onPress={onRetry}>
            🎤 Try again
          </Button>
        </Inline>
      ) : null}
    </Stack>
  );
}

const styles = StyleSheet.create({
  note: { maxWidth: 520 },
  words: { textAlign: 'center', flexShrink: 1 },
});
