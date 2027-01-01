import { Button, Text } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import type { Language } from '@/language/language';
import { say } from '@/reading/speech';
import { useRecordings } from '@/reading/useStoryteller';

import { buttonGlow } from './buttonGlow';

/**
 * A speaker button that reads `text` aloud, for children who can't read it
 * yet. The voice starts only from a tap on it.
 */
export function ReadToMe({
  text,
  sound,
  size = 'big',
  language,
  label = `Read it to me: ${text}`,
  disabled = false,
}: {
  readonly text: string;
  /** An mp3 that says it, where it has a voice of its own. */
  readonly sound?: number;
  /** Big beside a prompt; small beside each answer choice; tiny where a row has little room. */
  readonly size?: 'big' | 'small' | 'tiny';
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
      style={[styles[size], buttonGlow.bright]}
      accessibilityLabel={label}
      disabled={disabled}
      onPress={() => say(words, { language, sound })}
    >
      <Text role="headingLg" style={size !== 'big' && styles[`${size}Icon`]} accessible={false}>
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
  tinyIcon: { fontSize: 20, lineHeight: 26 },
  big: { width: 72, height: 72, borderRadius: 36, justifyContent: 'center', paddingHorizontal: 0 },
  tiny: {
    width: 44,
    height: 44,
    minHeight: 44,
    borderRadius: 22,
    justifyContent: 'center',
    paddingHorizontal: 0,
  },
  small: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    paddingHorizontal: 0,
  },
});
