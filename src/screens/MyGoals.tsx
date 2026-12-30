import { useController, useSuspense } from '@data-client/react';
import { SilkProvider, Text } from '@reactive/silk-native';
import { Stack as Screen, type Href } from 'expo-router';
import { Suspense, useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import daySoft from '@/assets/stickers/day-soft.webp';
import dayTallSoft from '@/assets/stickers/day-tall-soft.webp';
import { getAvatarLook } from '@/avatar/look';
import { GoalCard, goalPaper } from '@/goals/GoalCard';
import { goalInfo, goalNow, goalTabs, nextGoal } from '@/goals/goalInfo';
import { checkGoals, getGoals, pickGoal, weekOf } from '@/goals/goals';
import { NightVeil } from '@/modes/NightVeil';
import { useClock, useTimeOfDay } from '@/modes/useMode';
import { MysteryPrize } from '@/prizes/MysteryPrize';
import { getPrizes, prizesLeft } from '@/prizes/prizes';
import { LumiHello } from '@/stickers/LumiHello';
import { StarJar } from '@/stickers/StarJar';
import { playful, reward, schemeSurfaces } from '@/theme/palette';
import { themes } from '@/theme/themes';
import { Image } from '@/ui/Image';
import { SkyPage } from '@/ui/Page';
import { PillTabs } from '@/ui/PillTabs';
import { SparkLink } from '@/ui/SparkLink';
import { paintedTitle } from '@/ui/paintedTitle';
import { useHydrated } from '@/ui/useHydrated';
import { Waiting } from '@/ui/Waiting';

/** The child's goals: a few to pick from, each giving a star or a present when it is reached. */
export function MyGoals() {
  const hydrated = useHydrated();
  return (
    <>
      <Screen.Screen options={{ title: 'My goals' }} />
      {/* How far each goal is is only known once the page is running. */}
      {hydrated ? (
        <Suspense fallback={<Waiting text="Getting your goals…" />}>
          <GoalsPage />
        </Suspense>
      ) : (
        <Waiting text="Getting your goals…" />
      )}
    </>
  );
}

function GoalsPage() {
  const ctrl = useController();
  const window = useWindowDimensions();
  const goals = useSuspense(getGoals);
  const prizes = useSuspense(getPrizes);
  const look = useSuspense(getAvatarLook);
  const week = useClock(weekOf);
  const { mode } = useTimeOfDay();
  // Gives what was reached since the last look, such as a character just made.
  useEffect(() => void ctrl.fetch(checkGoals), [ctrl]);

  const start = goalTabs.findIndex(({ goals: ids }) =>
    ids.some((goal) => !goalNow(goals, goal, week).done),
  );
  const [chosen, setTab] = useState<number>();
  const shown = chosen ?? Math.max(0, start);
  const tab = goalTabs[shown]!;
  const presents = prizesLeft('goal', prizes, look).length > prizes.waiting.length;
  const list = tab.goals.map((goal) => goalNow(goals, goal, week, presents));
  const picked = nextGoal(list, goals.picked);
  const tall = window.height > window.width;

  return (
    <SilkProvider theme={themes.light}>
      <View style={styles.page}>
        <Image
          source={tall ? dayTallSoft : daySoft}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          accessible={false}
        />
        <SkyPage>
          <View style={styles.column}>
            <View style={styles.head}>
              <Text role="headingLg" style={paintedTitle} accessibilityRole="header" aria-level={1}>
                My goals
              </Text>
              <StarJar />
            </View>
            <LumiHello hello={tab.hello} line={tab.line} />
            {/* Bedtime stays calm: presents wait for the day, all but the very first. */}
            {mode === 'night' && prizes.won.length > 0 ? (
              prizes.waiting.length > 0 ? (
                <Text style={[goalPaper, styles.present, styles.waits]}>
                  🎁 Your present is waiting. You can open it in the morning!
                </Text>
              ) : null
            ) : (
              <Suspense fallback={null}>
                <Presents />
              </Suspense>
            )}
            <PillTabs
              label="Kinds of goals"
              names={goalTabs.map(({ name }) => name)}
              picked={shown}
              onPick={setTab}
            />
            <View style={styles.goals}>
              {list.map((now) => (
                <GoalCard
                  key={now.goal}
                  now={now}
                  on={now === picked}
                  onPick={(goal) => void ctrl.fetch(pickGoal, goal)}
                />
              ))}
            </View>
            <View style={styles.go}>
              {picked ? (
                <SparkLink href={goalInfo[picked.goal].href as Href}>
                  {goalInfo[picked.goal].go}
                </SparkLink>
              ) : null}
              <SparkLink soft href="/shop">
                🛍️ Lumi shop
              </SparkLink>
            </View>
          </View>
        </SkyPage>
        <NightVeil />
      </View>
    </SilkProvider>
  );
}

/** A present won and not opened yet; the page keeps showing the one just opened. */
function Presents() {
  return (
    <MysteryPrize frame={(present) => <View style={[goalPaper, styles.present]}>{present}</View>} />
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: reward.haze },
  column: { width: '100%', maxWidth: 680, alignSelf: 'center', gap: 16 },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  goals: { gap: 20, marginVertical: 6 },
  present: { padding: 16 },
  waits: {
    fontFamily: playful,
    fontSize: 19,
    lineHeight: 23,
    color: schemeSurfaces.light.textPrimary,
  },
  go: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12 },
});
