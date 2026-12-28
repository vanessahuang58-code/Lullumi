import { Heading, Inline, Pressable, Stack, Text } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import { ReadToMe } from '@/ui/ReadToMe';

import type { LearnLevel } from './levels';

/** One way to learn with a book, to tap; the speaker beside it reads it out loud. */
export function LevelCard({
  level: { icon, title, blurb },
  number,
  done,
  disabled,
  page,
  pages,
  onPress,
}: {
  readonly level: LearnLevel;
  readonly number: number;
  /** Finished before, which earns it a check mark. */
  readonly done: boolean;
  readonly disabled: boolean;
  /** The page it goes on from, counted from 0. */
  readonly page: number;
  readonly pages: number;
  readonly onPress: () => void;
}) {
  return (
    <Inline gap="3" align="center" wrap="nowrap">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Level ${number}: ${title}`}
        disabled={disabled}
        onPress={onPress}
        style={[styles.card, disabled && styles.off]}
      >
        <Text role="headingXl" accessible={false}>
          {icon}
        </Text>
        <Stack gap="1" style={styles.words}>
          <Text role="label" tone="accent">
            {`Level ${number}${done ? ' ✓ Done!' : ''}`}
          </Text>
          <Heading level="3" size="sm">
            {title}
          </Heading>
          <Text role="bodySm" tone="secondary">
            {disabled ? 'This book has no new words for you.' : blurb}
          </Text>
          {page > 0 ? (
            <Text role="label" tone="accent">
              {`🔖 Go on from page ${page + 1} of ${pages}`}
            </Text>
          ) : null}
        </Stack>
      </Pressable>
      <ReadToMe size="small" text={`${title}. ${blurb}`} />
    </Inline>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    borderRadius: 20,
    // The arcade cards' line of icy blue and purple light.
    borderWidth: 1.5,
    borderColor: 'rgba(170, 190, 255, 0.85)',
    boxShadow: '0 0 12px 1px rgba(120, 150, 255, 0.4)',
  },
  off: { opacity: 0.5 },
  words: { flex: 1 },
});
