import { Button, Text } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import type { Language } from '@/language/language';
import { say } from '@/reading/speech';
import { useRecordings } from '@/reading/useStoryteller';

import { buttonGlow } from './buttonGlow';

/**
 * A speaker button that reads `text` aloud, for children who can't read it
 * yet. The voice starts only from a tap on it: nothing talks by itself.
 */
export function ReadToMe({
  text,
  size = 'big',
  language,
  label = `Read it to me: ${text}`,
  disabled = false,
}: {
  readonly text: string;
  /** Big beside a prompt; small beside each answer choice. */
  readonly size?: 'big' | 'small';
  /** The language of `text`; English when left out. */
  readonly language?: Language;
  readonly label?: string;
  /** Rests, such as while a microphone listens and would hear it. */
  readonly disabled?: boolean;
}) {
  const words = spoken(text);
  useRecordings(language === undefined || language === 'en' ? words : '');
  return (
    <Button
      tone="accent"
      size="lg"
      style={[size === 'big' ? styles.big : styles.small, buttonGlow.bright]}
      accessibilityLabel={label}
      disabled={disabled}
      onPress={() => say(words, { language })}
    >
      <Text role="headingLg" style={size === 'small' && styles.smallIcon} accessible={false}>
        🔊
      </Text>
    </Button>
  );
}

/** The words to say: pictures like 🔊 or ⭐ are for the eyes, so the voice skips them. */
export function spoken(text: string): string {
  return text
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** The words with a full stop unless they end a sentence already, so the voice pauses after them. */
export const asSentence = (words: string) => (/[.!?]$/.test(words) ? words : `${words}.`);

const styles = StyleSheet.create({
  smallIcon: { fontSize: 26, lineHeight: 32 },
  big: { width: 72, height: 72, borderRadius: 36, justifyContent: 'center', paddingHorizontal: 0 },
  small: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    paddingHorizontal: 0,
  },
});
