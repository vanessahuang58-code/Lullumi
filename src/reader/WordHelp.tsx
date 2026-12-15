import { Button, Dialog, Inline, Stack, Text, useTheme } from '@reactive/silk-native';
import { StyleSheet, Text as Words } from 'react-native';

import { say } from '@/reading/speech';
import { isNewWord, noteFor, soundParts, tokens } from '@/reading/words';

/**
 * A page's words, big enough to read together. With word help on, each word
 * is a button: a tap says it and opens its word card. `glowing` lights the
 * words heard so far while the child reads aloud.
 */
export function PageWords({
  text,
  onWord,
  markNewWords,
  glowing,
  secondary = false,
}: {
  readonly text: string;
  /** Opens a word's card; leave out when word help is off. */
  readonly onWord: ((word: string) => void) | undefined;
  readonly markNewWords: boolean;
  /** One flag per word, true for the words heard so far. */
  readonly glowing?: readonly boolean[] | undefined;
  /** For the line an answer added: read softer, in italics. */
  readonly secondary?: boolean;
}) {
  const { semantic } = useTheme().theme;
  const accent = semantic.color.tones.accent;
  return (
    <Text
      role="body"
      tone={secondary ? 'secondary' : undefined}
      style={[styles.words, secondary && styles.line]}
    >
      {tokens(text).map((token, at) => {
        const lit = glowing?.[at] === true;
        const dotted = onWord !== undefined && markNewWords && isNewWord(token.word);
        const style = [
          dotted && [styles.dotted, { textDecorationColor: accent.border }],
          lit && { backgroundColor: accent.subtle, color: accent.text },
        ];
        const space = at > 0 ? ' ' : '';
        if (!onWord || !token.word) {
          return (
            <Words key={at} style={style}>
              {space}
              {token.text}
            </Words>
          );
        }
        return (
          <Words key={at}>
            {space}
            <Words
              style={style}
              accessibilityRole="button"
              accessibilityLabel={`Hear the word ${token.word}`}
              onPress={() => onWord(token.word)}
            >
              {token.text}
            </Words>
          </Words>
        );
      })}
    </Text>
  );
}

/**
 * The card a tapped word opens: hear it, hear it slowly, sound it out part by
 * part, and what it means.
 */
export function WordCard({
  word,
  onClose,
}: {
  /** The word to help with; empty keeps the card closed. */
  readonly word: string;
  readonly onClose: () => void;
}) {
  const parts = soundParts(word);
  const note = noteFor(word);
  return (
    <Dialog.Root open={word !== ''} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Content placement="bottom">
        <Stack gap="4">
          <Inline justify="between" align="center" wrap="nowrap">
            <Dialog.Title size="xl">{word}</Dialog.Title>
            <Button
              variant="ghost"
              tone="neutral"
              size="lg"
              accessibilityLabel="Close"
              onPress={onClose}
            >
              ✕
            </Button>
          </Inline>
          <Inline gap="3" wrap="wrap">
            <Button tone="accent" size="lg" onPress={() => say(word)}>
              🔊 Hear it
            </Button>
            <Button
              tone="accent"
              variant="soft"
              size="lg"
              onPress={() => say(parts.join(', '), { slow: true })}
            >
              🐢 Say it slowly
            </Button>
          </Inline>
          {parts.length > 1 ? (
            <Stack gap="2">
              <Text role="label" tone="secondary">
                Sound it out
              </Text>
              <Inline gap="2" wrap="wrap">
                {parts.map((part, at) => (
                  <Button
                    key={at}
                    tone="accent"
                    variant="outline"
                    size="lg"
                    accessibilityLabel={`Hear ${part}`}
                    onPress={() => say(part, { slow: true })}
                  >
                    {part}
                  </Button>
                ))}
              </Inline>
            </Stack>
          ) : null}
          {note.kind === 'meaning' ? (
            <Text role="body">{`⭐ ${note.text}`}</Text>
          ) : note.kind === 'sight' ? (
            <Text role="body">👀 A word we see a lot. Look at it, then say it!</Text>
          ) : null}
        </Stack>
      </Dialog.Content>
    </Dialog.Root>
  );
}

const styles = StyleSheet.create({
  words: { fontSize: 22, lineHeight: 34 },
  line: { fontStyle: 'italic' },
  dotted: {
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
  },
});
