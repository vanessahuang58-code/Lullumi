import { Button, Card, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import type { GameInfo } from './games';

/** A game's frame: back to the arcade, its name, and a dot for each question in the round. */
export function GameShell({
  game,
  at,
  of,
  children,
}: {
  readonly game: GameInfo;
  /** The question the child is on, from 0. */
  readonly at: number;
  /** Questions in the round; 0 before a round starts, which hides the dots. */
  readonly of: number;
  readonly children: ReactNode;
}) {
  return (
    <Stack gap="5">
      <Inline gap="2" align="center" wrap="nowrap">
        <Link href="/arcade" asChild>
          <Button variant="ghost" tone="neutral" size="lg" accessibilityLabel="Back to the arcade">
            ←
          </Button>
        </Link>
        <Heading level="1" size="lg" style={styles.shrink}>
          {`${game.icon} ${game.title}`}
        </Heading>
      </Inline>
      {of > 0 ? (
        <View
          style={styles.dots}
          accessibilityLabel={`Question ${Math.min(at + 1, of)} of ${of}`}
          accessible
        >
          {Array.from({ length: of }, (_, i) => (
            <Text key={i} role="body" tone={i < at ? 'accent' : 'secondary'} accessible={false}>
              {i < at ? '★' : '☆'}
            </Text>
          ))}
        </View>
      ) : null}
      {children}
    </Stack>
  );
}

/** The end of a round: the stars it earned, then play again or go back. */
export function RoundDone({
  stars,
  onAgain,
}: {
  readonly stars: number;
  readonly onAgain: () => void;
}) {
  return (
    <Card padding="6" radius="lg">
      <Stack gap="4" align="center">
        <Text role="headingXl" accessible={false}>
          🌟
        </Text>
        <Heading level="2" size="md">
          {`You won ${stars} ${stars === 1 ? 'star' : 'stars'}!`}
        </Heading>
        <Inline gap="3" justify="center" wrap="wrap">
          <Button tone="accent" size="lg" onPress={onAgain}>
            Play again
          </Button>
          <Link href="/arcade" asChild>
            <Button tone="accent" variant="soft" size="lg">
              Back to the arcade
            </Button>
          </Link>
        </Inline>
      </Stack>
    </Card>
  );
}

/** A short line under a question: a cheer after a right answer, a hint after a miss. */
export function Feedback({ text, good }: { readonly text: string; readonly good: boolean }) {
  return (
    <Text
      role="headingSm"
      tone={good ? 'accent' : 'secondary'}
      style={styles.center}
      accessibilityLiveRegion="polite"
    >
      {text}
    </Text>
  );
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  center: { textAlign: 'center' },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
});
