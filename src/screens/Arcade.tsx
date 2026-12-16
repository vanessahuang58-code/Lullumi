import { useController, useSuspense } from '@data-client/react';
import {
  Button,
  Card,
  Heading,
  Inline,
  Stack,
  Text,
  Tooltip,
  Spinner,
} from '@reactive/silk-native';
import { Link, Stack as Screen } from 'expo-router';
import { Suspense, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { getArcade, saveArcade } from '@/games/arcade';
import { gradeLabel, grades, type Grade } from '@/games/content';
import { games, type GameInfo } from '@/games/games';
import { hearingSupport, type Hearing } from '@/reading/listen';
import { Page } from '@/ui/Page';
import { useHydrated } from '@/ui/useHydrated';

/** The Star Arcade: short reading games that earn stars, picked by the child's grade. */
export function Arcade() {
  const hydrated = useHydrated();
  return (
    <Page>
      <Screen.Screen options={{ title: 'Star Arcade' }} />
      <Stack gap="5">
        <Inline gap="2" align="center" wrap="nowrap">
          <Link href="/" asChild>
            <Button variant="ghost" tone="neutral" size="lg" accessibilityLabel="Back home">
              ←
            </Button>
          </Link>
          <Heading level="1" size="lg" style={styles.shrink}>
            🕹️ Star Arcade
          </Heading>
        </Inline>
        {/* The grade and stars are saved on the device, so they wait for the page to run. */}
        {hydrated ? (
          <Suspense fallback={<Waiting />}>
            <Machines />
          </Suspense>
        ) : (
          <Waiting />
        )}
      </Stack>
    </Page>
  );
}

function Machines() {
  const arcade = useSuspense(getArcade);
  const ctrl = useController();
  const pickGrade = (grade: Grade) => void ctrl.fetch(saveArcade, { grade, stars: arcade.stars });
  const forGrade = games.filter((game) => game.grades.includes(arcade.grade));
  const [hearing, setHearing] = useState<Hearing | undefined>(undefined);
  useEffect(() => {
    let live = true;
    void hearingSupport().then((support) => live && setHearing(support));
    return () => {
      live = false;
    };
  }, []);
  return (
    <Stack gap="5">
      <Inline gap="3" align="center" justify="between" wrap="wrap">
        <Text role="headingSm" accessibilityLabel={`${arcade.stars} stars`}>
          {`⭐ ${arcade.stars}`}
        </Text>
        <Inline gap="2" align="center" wrap="wrap" accessibilityRole="radiogroup">
          <Text role="bodySm" tone="secondary">
            Grade
          </Text>
          {grades.map((grade) => (
            <Button
              key={grade}
              size="sm"
              tone="accent"
              variant={grade === arcade.grade ? 'solid' : 'soft'}
              accessibilityRole="radio"
              accessibilityState={{ checked: grade === arcade.grade }}
              accessibilityLabel={grade === 0 ? 'Kindergarten' : `Grade ${grade}`}
              onPress={() => pickGrade(grade)}
            >
              {gradeLabel(grade)}
            </Button>
          ))}
        </Inline>
      </Inline>
      <Stack gap="3">
        {forGrade.map((game) => (
          <Machine
            key={game.id}
            game={game}
            canPlay={!game.listens || (hearing !== undefined && hearing !== 'unavailable')}
          />
        ))}
      </Stack>
    </Stack>
  );
}

function Machine({ game, canPlay }: { readonly game: GameInfo; readonly canPlay: boolean }) {
  const card = (
    <Card
      interactive={canPlay ? 'true' : undefined}
      padding="4"
      radius="lg"
      style={!canPlay && styles.off}
    >
      <Inline gap="4" align="center" wrap="nowrap">
        <Text role="headingXl" accessible={false}>
          {game.icon}
        </Text>
        <Stack gap="1" style={styles.shrink}>
          <Heading level="2" size="sm">
            {game.title}
          </Heading>
          <Text role="bodySm" tone="secondary">
            {game.blurb}
          </Text>
        </Stack>
      </Inline>
    </Card>
  );
  if (!canPlay) {
    return (
      <Tooltip.Root>
        <Tooltip.Trigger>{card}</Tooltip.Trigger>
        <Tooltip.Content>
          <Text role="bodySm">
            This game listens to your child read. It works in the iPhone app and in Chrome on a
            computer, where listening stays on the device.
          </Text>
        </Tooltip.Content>
      </Tooltip.Root>
    );
  }
  return (
    <Link href={{ pathname: '/play', params: { game: game.id } }} asChild>
      {card}
    </Link>
  );
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  off: { opacity: 0.5 },
});

function Waiting() {
  return (
    // The layout check waits for this to go before it measures the page.
    <View testID="waiting">
      <Spinner size="lg" />
    </View>
  );
}
