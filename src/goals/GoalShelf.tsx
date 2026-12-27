import { useCache, useController, useFetch } from '@data-client/react';
import { Card, Heading, Inline, Text } from '@reactive/silk-native';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import { useClock, useTimeOfDay } from '@/modes/useMode';
import { SparkLink } from '@/ui/SparkLink';
import { useHydrated } from '@/ui/useHydrated';

import { goalNow, goalTabs } from './goalInfo';
import { checkGoals, getGoals, weekOf } from './goals';

/** The child's next goal on the home page by day, and the way to the others. */
export function GoalShelf() {
  const ctrl = useController();
  const hydrated = useHydrated();
  const { mode } = useTimeOfDay();
  const week = useClock(weekOf);
  const args = hydrated ? ([] as const) : ([null] as const);
  useFetch(getGoals, ...args);
  const goals = useCache(getGoals, ...args);
  // Gives what was reached since the last look, so its present shows on this page.
  useEffect(() => void ctrl.fetch(checkGoals), [ctrl]);
  if (mode === 'night' || !goals) return null;
  const open = goalTabs
    .flatMap((tab) => tab.goals.map((goal) => goalNow(goals, goal, week)))
    .filter(({ done }) => !done);
  const next = open.find(({ goal }) => goal === goals.picked) ?? open[0];
  return (
    <Card padding="4" radius="lg">
      <Inline justify="between" align="center" gap="3" wrap="wrap">
        <View style={styles.words}>
          <Heading level="2" size="sm">
            🎯 My goals
          </Heading>
          <Text role="body">
            {next ? `${next.title}: ${next.at} of ${next.of}` : 'You reached them all for now!'}
          </Text>
        </View>
        <SparkLink soft href="/goals">
          See my goals
        </SparkLink>
      </Inline>
    </Card>
  );
}

const styles = StyleSheet.create({ words: { flexGrow: 1, flexShrink: 1, flexBasis: 200, gap: 4 } });
