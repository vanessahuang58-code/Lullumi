import { useController, useSuspense } from '@data-client/react';
import { a11yState, Pressable, SilkProvider, Text } from '@reactive/silk-native';
import { Stack as Screen, type Href } from 'expo-router';
import { Suspense, useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import daySoft from '@/assets/stickers/day-soft.webp';
import dayTallSoft from '@/assets/stickers/day-tall-soft.webp';
import { goalInfo, goalNow, goalTabs, type GoalNow, type GoalTab } from '@/goals/goalInfo';
import { checkGoals, getGoals, pickGoal, weekOf, type GoalId } from '@/goals/goals';
import { useClock, useTimeOfDay } from '@/modes/useMode';
import { MysteryPrize } from '@/prizes/MysteryPrize';
import { stickerArt } from '@/stickers/art';
import { StarJar } from '@/stickers/StarJar';
import { brand, playful, schemeSurfaces, reward } from '@/theme/palette';
import { themes } from '@/theme/themes';
import { Image } from '@/ui/Image';
import { SkyPage } from '@/ui/Page';
import { ReadToMe } from '@/ui/ReadToMe';
import { SparkLink } from '@/ui/SparkLink';
import { paintedTitle } from '@/ui/paintedTitle';
import { StarIcon } from '@/ui/StarIcon';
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
  const week = useClock(weekOf);
  const { mode } = useTimeOfDay();
  // Gives what was reached since the last look, such as a character just made.
  useEffect(() => void ctrl.fetch(checkGoals), [ctrl]);

  const start = goalTabs.findIndex(({ goals: ids }) =>
    ids.some((goal) => !goalNow(goals, goal, week).done),
  );
  const [chosen, setTab] = useState<number>();
  const tab = goalTabs[chosen ?? Math.max(0, start)]!;
  const list = tab.goals.map((goal) => goalNow(goals, goal, week));
  const open = list.filter(({ done }) => !done);
  const picked = open.find(({ goal }) => goal === goals.picked) ?? open[0];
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
            <Hello tab={tab} />
            {/* Bedtime stays calm: presents wait for the day. */}
            {mode === 'night' ? null : (
              <Suspense fallback={null}>
                <Presents />
              </Suspense>
            )}
            <View style={styles.tabs} role="tablist" aria-label="Kinds of goals">
              {goalTabs.map((each, i) => {
                const on = each === tab;
                return (
                  <Pressable
                    key={each.name}
                    accessibilityRole="tab"
                    {...a11yState({ selected: on })}
                    onPress={() => setTab(i)}
                    style={[styles.tab, on && styles.tabOn]}
                  >
                    <Text style={[styles.tabText, on && styles.light]}>{each.name}</Text>
                  </Pressable>
                );
              })}
            </View>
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
            {picked ? (
              <View style={styles.go}>
                <SparkLink href={goalInfo[picked.goal].href as Href}>
                  {goalInfo[picked.goal].go}
                </SparkLink>
              </View>
            ) : null}
          </View>
        </SkyPage>
      </View>
    </SilkProvider>
  );
}

function Hello({ tab }: { readonly tab: GoalTab }) {
  return (
    <View style={styles.hello}>
      <Image
        source={stickerArt.lumi[0]}
        style={styles.lumi}
        contentFit="contain"
        accessibilityLabel="Lumi the fox"
      />
      <View style={styles.bubble}>
        <View style={styles.words}>
          <Text style={styles.name}>{tab.hello}</Text>
          <Text style={styles.small}>{tab.line}</Text>
        </View>
        <ReadToMe size="small" text={`${tab.hello} ${tab.line}`} label="Read this out loud" />
      </View>
    </View>
  );
}

/** A present won and not opened yet; the page keeps showing the one just opened. */
function Presents() {
  return (
    <MysteryPrize
      frame={(present) => <View style={[styles.card, styles.present]}>{present}</View>}
    />
  );
}

function GoalCard({
  now,
  on,
  onPick,
}: {
  readonly now: GoalNow;
  readonly on: boolean;
  readonly onPick: (goal: GoalId) => void;
}) {
  const { goal, title, at, of, done, gives } = now;
  const { friend, how } = goalInfo[goal];
  const win = done
    ? gives === 'star'
      ? 'You won a star!'
      : 'You won a present!'
    : gives === 'star'
      ? 'Win a star'
      : 'Win a present';
  return (
    <View style={[styles.card, styles.goal, on && styles.goalOn, done && styles.goalDone]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${title}. ${win}. ${at} of ${of} done`}
        {...a11yState({ selected: on, disabled: done })}
        disabled={done}
        onPress={() => onPick(goal)}
        style={styles.pick}
      >
        <Image
          source={stickerArt[friend][done ? 1 : 0]}
          style={styles.friend}
          contentFit="contain"
          accessible={false}
        />
        <View style={styles.words}>
          <Text style={styles.name}>{title}</Text>
          <View style={styles.win}>
            {gives === 'star' ? <StarIcon size={24} /> : <Text accessible={false}>🎁</Text>}
            <Text style={styles.small}>{win}</Text>
          </View>
          {of <= 10 ? (
            <View style={styles.dots}>
              {Array.from({ length: of }, (_, i) => (
                <View key={i} style={[styles.dot, i < at && styles.dotOn]} />
              ))}
            </View>
          ) : (
            <View style={styles.bar}>
              <View style={[styles.barFill, { width: `${(at / of) * 100}%` }]} />
            </View>
          )}
        </View>
      </Pressable>
      <View>
        <ReadToMe
          size="small"
          text={`${title}. ${done ? 'You did it!' : `${how} ${win}.`}`}
          label={`Read this goal out loud: ${title}`}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: reward.haze },
  column: { width: '100%', maxWidth: 680, alignSelf: 'center', gap: 16 },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  light: { color: '#ffffff' },
  hello: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  lumi: { width: 108, height: 108, marginLeft: -10 },
  bubble: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    paddingLeft: 18,
    borderRadius: 24,
    backgroundColor: '#ffffff',
  },
  words: { flex: 1, gap: 4 },
  name: {
    fontFamily: playful,
    fontSize: 19,
    lineHeight: 23,
    color: schemeSurfaces.light.textPrimary,
  },
  small: { fontSize: 15, lineHeight: 20, color: schemeSurfaces.light.textPrimary, flexShrink: 1 },
  tabs: {
    flexDirection: 'row',
    gap: 6,
    padding: 5,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
  },
  tab: {
    flex: 1,
    minHeight: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  tabOn: { backgroundColor: reward.picked },
  tabText: {
    fontFamily: playful,
    fontSize: 17,
    lineHeight: 20,
    textAlign: 'center',
    color: schemeSurfaces.light.textPrimary,
  },
  goals: { gap: 20, marginVertical: 6 },
  // The soft light keeps a card in front of the painting.
  card: {
    borderRadius: 26,
    borderWidth: 4,
    borderColor: '#ffffff',
    backgroundColor: '#ffffff',
    boxShadow: '0 0 10px 2px rgba(255,255,255,0.72), 0 0 28px 6px rgba(255,255,255,0.44)',
  },
  present: { padding: 16 },
  goal: { flexDirection: 'row', alignItems: 'center', paddingRight: 12 },
  goalOn: {
    borderColor: reward.picked,
    boxShadow: '0 0 12px 3px #ffffff, 0 0 36px 10px rgba(255,255,255,0.66)',
  },
  goalDone: {
    backgroundColor: reward.wonPaper,
    borderColor: reward.star,
    boxShadow: `0 0 12px 3px ${reward.wonGlow}, 0 0 32px 8px ${brand.starGlow}`,
  },
  pick: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 4, paddingRight: 8 },
  friend: { width: 104, height: 104 },
  win: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dots: { flexDirection: 'row', flexWrap: 'wrap', gap: 5, marginTop: 3 },
  dot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2.5,
    borderStyle: 'dashed',
    borderColor: reward.slot,
  },
  dotOn: { borderStyle: 'solid', borderColor: reward.star, backgroundColor: reward.star },
  bar: {
    height: 14,
    borderRadius: 7,
    overflow: 'hidden',
    backgroundColor: reward.track,
    marginTop: 3,
  },
  barFill: { height: '100%', borderRadius: 7, backgroundColor: reward.star },
  go: { flexDirection: 'row', justifyContent: 'center' },
});
