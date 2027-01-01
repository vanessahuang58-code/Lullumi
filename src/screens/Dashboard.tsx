import { useController, useSuspense } from '@data-client/react';
import { Text, useReducedMotion } from '@reactive/silk-native';
import { useIsFocused } from 'expo-router';
import { useEffect, useMemo, useRef, useState, type ComponentRef } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import type { Account } from '@/account/session';
import { meterOverCorners, sceneFor } from '@/dashboard/arch';
import { ParentControls, QuickSettings } from '@/dashboard/Corners';
import { FamilyPage } from '@/dashboard/FamilyPage';
import { clay, FloatingPlace, lettering } from '@/dashboard/FloatingPlace';
import { Livens } from '@/ui/Livens';
import { GoalBox, OpenGoal } from '@/dashboard/GoalBox';
import { OnMyPlanet } from '@/dashboard/OnMyPlanet';
import { dashboard, openPlaces, placeWidth } from '@/dashboard/places';
import { StarCount } from '@/dashboard/StarCount';
import { Tips } from '@/dashboard/Tips';
import { getTipsSeen, markTipsSeen } from '@/dashboard/tipsSeen';
import { checkGoals, getGoals } from '@/goals/goals';
import type { TimeOfDay } from '@/modes/time';
import { useModeOf, useTimeOfDay } from '@/modes/useMode';
import { Present } from '@/dashboard/Present';
import { getReaderSettings } from '@/reader/settings';
import { Puffy } from '@/ui/Puffy';
import { StickerRow } from '@/stickers/StickerMeter';
import { playful } from '@/theme/palette';
import { useWide } from '@/ui/wide';

const floating = Object.values(openPlaces);

/** The least height everything has room in. */
const leastHeight = 560;
/** The least the tips fit: a small iPhone in Safari. A phone on its side has less, so they wait. */
const leastForTips = 540;

/**
 * Where a family lands once logged in (Vanessa, 12-28): the child and their
 * companion on their own planet, and everything there is to do floating over
 * them, as galaxies at night and as clouds by day. The front page is for people
 * who are still finding out about Lullumi.
 */
export function Dashboard() {
  const { settings } = useTimeOfDay();
  // The clock and the grown-up decide, never a kind of story picked for this visit.
  const time = useModeOf()(settings?.choice ?? 'auto');
  return (
    <FamilyPage title="My Lullumi" path={dashboard} sky={settings && time}>
      {(account) => <MyPlanet account={account} time={time} />}
    </FamilyPage>
  );
}

function MyPlanet({ account, time }: { readonly account: Account; readonly time: TimeOfDay }) {
  const ctrl = useController();
  // Gives what was reached since the last look, so its present shows here.
  useEffect(() => void ctrl.fetch(checkGoals), [ctrl]);
  const { width, height } = useWindowDimensions();
  /** Whether the goals sit under the star chart, between the corners, for lack of room beside it. */
  const under = meterOverCorners(width);
  const [goalOpen, setGoalOpen] = useState(false);
  // Shown by themselves on the first visit, and again when asked for in Settings.
  const { seen } = useSuspense(getTipsSeen);
  const [askedTips, setAskedTips] = useState(false);
  const fitsTips = height >= leastForTips;
  const goals = useRef<ComponentRef<typeof View>>(null);
  const parents = useRef<ComponentRef<typeof View>>(null);
  const goalBox = (
    <View ref={goals}>
      <GoalBox snug={width < 360} onOpen={() => setGoalOpen(true)} />
    </View>
  );
  const { toCheer } = useSuspense(getGoals);
  const front = useIsFocused();
  // The scroll opens by itself to check off a goal just reached (Vanessa, 12-29).
  const cheers = front && toCheer.length > 0;
  const [cheered, setCheered] = useState(false);
  if (cheers !== cheered) {
    setCheered(cheers);
    if (cheers) setGoalOpen(true);
  }
  // Behind another page nothing stays open, or a goal could be checked off unseen.
  if (!front && goalOpen) setGoalOpen(false);
  const scene = useMemo(() => sceneFor(width, Math.max(height, leastHeight)), [width, height]);
  return (
    <View style={styles.page}>
      {/* It only scrolls where the planet doesn't fit, such as on a phone held sideways. */}
      <ScrollView contentContainerStyle={styles.scene} overScrollMode="never">
        <View testID="lumiverse" style={StyleSheet.absoluteFill}>
          {time === 'day' && <Rainbow arch={scene.arch} />}
          <OnMyPlanet scene={scene} time={time} />
          {floating.map((place, i) => (
            <FloatingPlace
              key={place.title}
              place={place}
              time={time}
              index={i}
              at={scene.spots[i]!}
              width={placeWidth(scene, place)}
            />
          ))}
        </View>
        <Present scene={scene} />
        <View style={styles.top} pointerEvents="box-none">
          <Name account={account} time={time} />
          <StarCount />
        </View>
        <View style={[styles.foot, under && styles.overCorners]} pointerEvents="box-none">
          <Livens round={27} style={styles.row}>
            <StickerRow />
          </Livens>
          {!under && goalBox}
        </View>
        {under && (
          <View style={styles.goals} pointerEvents="box-none">
            {goalBox}
          </View>
        )}
        <View ref={parents} style={styles.leftCorner}>
          <ParentControls />
        </View>
        <View style={[styles.rightCorner, under && styles.closer]}>
          <QuickSettings time={time} onTips={fitsTips ? () => setAskedTips(true) : undefined} />
        </View>
      </ScrollView>
      {/* A first goal reached is cheered before the tour. */}
      {(askedTips || !seen) && fitsTips && !goalOpen && (
        <Tips
          scene={scene}
          time={time}
          measured={{ goals, parents }}
          onDone={() => {
            setAskedTips(false);
            void ctrl.fetch(markTipsSeen);
          }}
        />
      )}
      {goalOpen && <OpenGoal onClose={() => setGoalOpen(false)} />}
    </View>
  );
}

/** Whose planet it is: the child's first name, or until setup has one the email up to the @. */
function Name({ account, time }: { readonly account: Account; readonly time: TimeOfDay }) {
  const wide = useWide();
  const { width } = useWindowDimensions();
  const settings = useSuspense(getReaderSettings);
  const name = settings.name.split(/\s/)[0] || account.email.split('@')[0]!;
  // A long name gets smaller letters, so all of it fits beside the star count.
  const size = Math.min(wide ? 58 : 34, (width - 150) / (name.length * 0.6));
  return (
    <Puffy look={clay(time, size, time === 'night' ? '#ffd0ae' : '#e8743b', '#ffb95c')}>
      <Text
        role="heading"
        numberOfLines={1}
        style={[
          styles.name,
          { fontSize: size, lineHeight: size * 1.2 },
          lettering(time, size, '#ffb95c'),
        ]}
      >
        {name}
      </Text>
    </Puffy>
  );
}

const bands = [
  '255,120,140',
  '255,190,110',
  '255,240,140',
  '150,230,160',
  '130,195,255',
  '190,150,255',
];

/** The rainbow the clouds float along. */
function Rainbow({ arch }: { readonly arch: ReturnType<typeof sceneFor>['arch'] }) {
  const still = useReducedMotion();
  const [inner, outer] = [84, 99];
  const step = (outer - inner) / (bands.length + 1);
  const stops = bands.map((c, i) => `rgba(${c}, 0.5) ${outer - step * (i + 1)}%`).reverse();
  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: arch.x - arch.across * 1.09,
        top: arch.y - arch.up * 1.09,
        width: arch.across * 2.18,
        height: arch.up * 2.18,
        opacity: still ? 0.8 : 0.85,
        backgroundImage: `radial-gradient(closest-side, transparent ${inner}%, ${stops.join(', ')}, transparent ${outer}%)`,
      }}
    />
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  scene: { flexGrow: 1, minHeight: leastHeight, overflow: 'hidden' },
  top: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingVertical: 14,
    paddingHorizontal: 18,
  },
  name: {
    flexShrink: 1,
    fontFamily: playful,
    fontWeight: 700,
  },
  goals: { position: 'absolute', left: 134, right: 74, bottom: 18, alignItems: 'center' },
  leftCorner: { position: 'absolute', left: 18, bottom: 18 },
  rightCorner: { position: 'absolute', right: 18, bottom: 14 },
  closer: { right: 10 },
  foot: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingBottom: 18,
    paddingHorizontal: 16,
  },
  row: { maxWidth: '100%' },
  overCorners: { paddingBottom: 72 },
});
