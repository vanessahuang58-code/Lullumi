import { useController } from '@data-client/react';
import { Button, Card, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { useEffect, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { getRecordings, hush, narrateAs, prepareNarration } from '@/reading/speech';
import { brand } from '@/theme/palette';
import { PageTitle } from '@/ui/PageTitle';
import { useInFront } from '@/ui/useInFront';

import type { GameInfo } from './games';
import { GlowFrame } from './GlowFrame';
import { Host } from './Host';
import type { RoundFeedback } from './useRound';

/**
 * A game's frame: back to the arcade, its name, a star for each question in
 * the round, and the Lullumi friend who hosts it, inside a glowing star line.
 * The host says what to do, then cheers or hints after each answer.
 */
export function GameShell({
  game,
  at,
  of,
  feedback,
  children,
}: {
  readonly game: GameInfo;
  /** The question the child is on, from 0. */
  readonly at: number;
  /** Questions in the round; 0 before a round starts, which hides the stars. */
  readonly of: number;
  /** The cheer or hint for the last answer, said by the host. */
  readonly feedback?: RoundFeedback | undefined;
  readonly children: ReactNode;
}) {
  const ctrl = useController();
  // The speakers use the storyteller's recorded daytime voice where a line was recorded.
  useEffect(() => {
    narrateAs({ voice: 'day', name: '', page: 0, pages: 1 });
    prepareNarration(() => ctrl.fetch(getRecordings));
  }, [ctrl]);
  // Whatever the child asked to hear stops once they leave the game.
  useInFront(hush);
  const done = of > 0 && at >= of;
  const says = done ? 'You did it! Look at all your stars!' : (feedback?.text ?? game.host.ask);
  return (
    <Stack gap="4">
      <PageTitle back="/arcade" backLabel="Back to the arcade">
        {game.title}
      </PageTitle>
      {of > 0 ? (
        <View
          style={styles.dots}
          accessibilityLabel={`Question ${Math.min(at + 1, of)} of ${of}`}
          accessible
        >
          {Array.from({ length: of }, (_, i) => (
            <Text
              key={i}
              role="headingSm"
              style={i < at ? styles.won : styles.toWin}
              accessible={false}
            >
              {i < at ? '★' : '☆'}
            </Text>
          ))}
        </View>
      ) : null}
      <Host host={game.host} says={says} happy={done || feedback?.good === true} />
      <GlowFrame>{children}</GlowFrame>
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

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  center: { textAlign: 'center' },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 10 },
  // Gold is kept for stars, moons and suns.
  won: { color: brand.honey, textShadowColor: brand.starGlow, textShadowRadius: 8 },
  toWin: { color: 'rgba(170, 190, 255, 0.9)' },
});
