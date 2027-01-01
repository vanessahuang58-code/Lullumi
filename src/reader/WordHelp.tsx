import { a11yState, Button, Dialog, Inline, Stack, Text, useTheme } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { StyleSheet, Text as Words } from 'react-native';

import { say } from '@/reading/speech';
import { isNewWord, noteFor, partInWord, soundParts, tokens } from '@/reading/words';
import { useWordToRead } from '@/ui/useWordToRead';
import { cssSize } from '@/ui/wide';

/** On the web only; the iPhone app's pages don't follow the words yet. */
function bringIntoView(word: unknown) {
  if (typeof HTMLElement === 'undefined' || !(word instanceof HTMLElement)) return;
  word.scrollIntoView?.({ block: 'center', inline: 'nearest', behavior: 'smooth' });
}

/**
 * A page's words, big enough to read together. With word help on, each word
 * is a button: a tap says it and opens its word card. `glowing` lights the
 * words heard so far while the child reads aloud, or the words being repeated;
 * `turn` says it is the child's turn to say them.
 */
export function PageWords({
  text,
  onWord,
  markNewWords,
  saved,
  glowing,
  turn = false,
  follow = false,
  secondary = false,
  big = false,
  lead,
}: {
  readonly text: string;
  /** Opens a word's card; leave out where words can't be tapped. */
  readonly onWord: ((word: string, printed: string) => void) | undefined;
  readonly markNewWords: boolean;
  /** The child's word stars, shown with a little star so they stand out. */
  readonly saved?: ReadonlySet<string> | undefined;
  /** One flag per word, true for the words heard so far. */
  readonly glowing?: readonly boolean[] | undefined;
  readonly turn?: boolean;
  /** Scrolls the page so the glowing words can be seen, as on a laptop where the picture fills it. */
  readonly follow?: boolean;
  /** For the line an answer added: read softer, in italics. */
  readonly secondary?: boolean;
  /** For words with a side of the screen to themselves: they grow with a big screen. */
  readonly big?: boolean;
  /** Stands before the first word, in its line. */
  readonly lead?: ReactNode;
}) {
  const { semantic } = useTheme().theme;
  const { accent, success } = semantic.color.tones;
  const light = turn ? success : accent;
  return (
    <Text
      role="body"
      tone={secondary ? 'secondary' : undefined}
      style={[styles.words, big && styles.bigWords, secondary && styles.line]}
    >
      {lead}
      {/* One piece of their own, so a speaker in front isn't part of the words. */}
      <Words>
        {tokens(text).map((token, at) => {
          const lit = glowing?.[at] === true;
          const star = saved?.has(token.word) === true;
          const dotted = onWord !== undefined && markNewWords && !star && isNewWord(token.word);
          const style = [
            dotted && [styles.dotted, { textDecorationColor: accent.border }],
            star && { color: accent.text, fontWeight: '700' as const },
            lit && { backgroundColor: light.subtle, color: light.text },
          ];
          const mark = star ? <Words style={styles.star}>⭐</Words> : null;
          const space = at > 0 ? ' ' : '';
          const press = onWord !== undefined && token.word !== '';
          return (
            <Words key={at}>
              {space}
              <Words
                // The first glowing word gets the ref, so each new glow scrolls once.
                ref={follow && lit && glowing[at - 1] !== true ? bringIntoView : undefined}
                style={style}
                {...(press && {
                  accessibilityRole: 'button' as const,
                  accessibilityLabel: `Hear the word ${token.word}`,
                  onPress: () => onWord(token.word, token.text),
                })}
              >
                {token.text}
                {mark}
              </Words>
            </Words>
          );
        })}
      </Words>
    </Text>
  );
}

/**
 * The card a tapped word opens: hear it, hear it slowly, sound it out part by
 * part, and what it means.
 */
export function WordCard({
  word,
  spoken,
  saved,
  canSave,
  onToggleSave,
  onClose,
}: {
  /** The word to help with; empty keeps the card closed. */
  readonly word: string;
  /** The word as printed, for its title and the voice: "brand-new". */
  readonly spoken: string;
  /** Whether the word is in the child's word stars. */
  readonly saved: boolean;
  /** Whether the word may be saved; a saved word can always be taken out. */
  readonly canSave: boolean;
  readonly onToggleSave: () => void;
  readonly onClose: () => void;
}) {
  const parts = soundParts(word);
  const note = noteFor(word);
  const wordStyle = useWordToRead(spoken);
  return (
    <Dialog.Root open={word !== ''} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Content placement="bottom">
        <Stack gap="4">
          <Inline justify="between" align="center" wrap="nowrap">
            <Dialog.Title size="xl" style={wordStyle}>
              {spoken}
            </Dialog.Title>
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
            <Button tone="accent" size="lg" onPress={() => say(spoken)}>
              🔊 Hear it
            </Button>
            <Button
              tone="accent"
              variant="soft"
              size="lg"
              onPress={() => say(spoken, { slow: true })}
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
                <SoundParts parts={parts} />
              </Inline>
            </Stack>
          ) : null}
          {note.kind === 'meaning' ? (
            <Text role="body">{`⭐ ${note.text}`}</Text>
          ) : note.kind === 'sight' ? (
            <Text role="body">👀 A word we see a lot. Look at it, then say it!</Text>
          ) : null}
          {canSave || saved ? (
            <Button
              tone="accent"
              variant={saved ? 'solid' : 'outline'}
              size="lg"
              accessibilityRole="switch"
              {...a11yState({ checked: saved })}
              accessibilityLabel="Save to my word stars"
              onPress={onToggleSave}
              style={styles.save}
            >
              {saved ? '⭐ In my word stars!' : '☆ Save to my word stars'}
            </Button>
          ) : null}
        </Stack>
      </Dialog.Content>
    </Dialog.Root>
  );
}

/** One button per sound part of a word: a tap says that part slowly. */
export function SoundParts({ parts }: { readonly parts: readonly string[] }) {
  return parts.map((part, at) => (
    <Button
      key={at}
      tone="accent"
      variant="outline"
      size="lg"
      accessibilityLabel={`Hear ${part}`}
      onPress={() => say(part, { slow: true, recorded: partInWord(parts, at) })}
    >
      {part}
    </Button>
  ));
}

const styles = StyleSheet.create({
  words: { fontSize: 22, lineHeight: 34 },
  bigWords: {
    fontSize: cssSize('clamp(22px, min(100vw / 56, (100vh - 190px) / 24), 32px)', 22),
    lineHeight: cssSize('1.55', 34),
  },
  line: { fontStyle: 'italic' },
  star: { fontSize: 13 },
  save: { minHeight: 64 },
  dotted: {
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
  },
});
