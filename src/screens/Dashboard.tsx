import { useController, useSuspense } from '@data-client/react';
import { Text, useReducedMotion } from '@reactive/silk-native';
import { useEffect, useMemo } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import type { Account } from '@/account/session';
import { meterOverCorners, sceneFor } from '@/dashboard/arch';
import { ParentControls, QuickSettings } from '@/dashboard/Corners';
import { FamilyPage } from '@/dashboard/FamilyPage';
import { FloatingPlace, lettering } from '@/dashboard/FloatingPlace';
import { Livens } from '@/ui/Livens';
import { OnMyPlanet } from '@/dashboard/OnMyPlanet';
import { dashboard, library, openPlaces } from '@/dashboard/places';
import { StarCount } from '@/dashboard/StarCount';
import { checkGoals } from '@/goals/goals';
import type { TimeOfDay } from '@/modes/time';
import { useModeOf, useTimeOfDay } from '@/modes/useMode';
import { Present } from '@/dashboard/Present';
import { getReaderSettings } from '@/reader/settings';
import { StickerRow } from '@/stickers/StickerMeter';
import { playful } from '@/theme/palette';
import { useWide } from '@/ui/wide';

const floating = Object.values(openPlaces);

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
    <FamilyPage title="My Lullumi" path={dashboard} sky={time}>
      {(account) => <MyPlanet account={account} time={time} />}
    </FamilyPage>
  );
}

function MyPlanet({ account, time }: { readonly account: Account; readonly time: TimeOfDay }) {
  const ctrl = useController();
  // Gives what was reached since the last look, so its present shows here.
  useEffect(() => void ctrl.fetch(checkGoals), [ctrl]);
  const { width, height } = useWindowDimensions();
  const scene = useMemo(() => sceneFor(width, Math.max(height, 560)), [width, height]);
  return (
    <View style={styles.scene}>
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
            width={scene.place * (place.href === library ? 1.12 : 1)}
          />
        ))}
      </View>
      <Present scene={scene} />
      <View style={styles.top} pointerEvents="box-none">
        <Name account={account} time={time} />
        <StarCount />
      </View>
      <View
        style={[styles.foot, meterOverCorners(width) && styles.overCorners]}
        pointerEvents="box-none"
      >
        <Livens round={27} style={styles.row}>
          <StickerRow />
        </Livens>
      </View>
      <View style={styles.leftCorner}>
        <ParentControls />
      </View>
      <View style={styles.rightCorner}>
        <QuickSettings />
      </View>
    </View>
  );
}

/** Whose planet it is: the child's first name, or until setup has one the email up to the @. */
function Name({ account, time }: { readonly account: Account; readonly time: TimeOfDay }) {
  const wide = useWide();
  const settings = useSuspense(getReaderSettings);
  const name = settings.name.split(/\s/)[0] || account.email.split('@')[0]!;
  return (
    <Text
      role="heading"
      numberOfLines={1}
      style={[styles.name, wide && styles.wideName, lettering(time, wide ? 58 : 34, '#ffb95c')]}
    >
      {name}
    </Text>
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
  scene: { flex: 1, minHeight: 560, overflow: 'hidden' },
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
    fontSize: 40,
    lineHeight: 50,
    // Room for the glow, which the one-line cut would otherwise slice off.
    padding: 18,
    margin: -18,
  },
  wideName: { fontSize: 58, lineHeight: 68 },
  leftCorner: { position: 'absolute', left: 18, bottom: 18 },
  rightCorner: { position: 'absolute', right: 18, bottom: 18 },
  foot: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    gap: 10,
    paddingBottom: 18,
    paddingHorizontal: 16,
  },
  row: { maxWidth: '100%' },
  overCorners: { paddingBottom: 72 },
});
