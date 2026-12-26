import { Button, Text } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import type { Language } from '@/language/language';
import { say } from '@/reading/speech';

import { buttonGlow } from './buttonGlow';

/** Little pictures in the words, which a voice would read out by name ("house with garden"). */
const emoji = /[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu;

/**
 * A speaker button that reads `text` aloud, for children who can't read it
 * yet. The voice starts only from a tap on it: nothing talks by itself.
 */
export function ReadToMe({
  text,
  size = 'big',
  language,
  label = `Read it to me: ${text}`,
}: {
  readonly text: string;
  /** Big beside a prompt; small beside each answer choice. */
  readonly size?: 'big' | 'small';
  /** The language of `text`; English when left out. */
  readonly language?: Language;
  readonly label?: string;
}) {
  return (
    <Button
      tone="accent"
      size="lg"
      style={[size === 'big' ? styles.big : styles.small, buttonGlow.bright]}
      accessibilityLabel={label}
      onPress={() => say(text.replace(emoji, '').trim(), { language })}
    >
      <Text role={size === 'big' ? 'headingLg' : 'headingSm'} accessible={false}>
        🔊
      </Text>
    </Button>
  );
}

const styles = StyleSheet.create({
  big: { width: 72, height: 72, borderRadius: 36, justifyContent: 'center', paddingHorizontal: 0 },
  small: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    paddingHorizontal: 0,
  },
});
