import { Button, Inline, Pressable, Stack, Text, useReducedMotion } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { Link, Stack as Screen } from 'expo-router';
import { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { CompanionsBox } from '@/crew/CompanionsBox';
import { FriendArt, HaloMat } from '@/crew/FriendArt';
import {
  crewPlaces,
  crewStoryId,
  findFriend,
  friendsIn,
  mainIds,
  type CrewFriend,
  type CrewPlace,
  crewPictures,
} from '@/crew/friends';
import { SoundToggle } from '@/crew/SoundToggle';
import { stories } from '@/stories/catalog';
import { brand } from '@/theme/palette';
import { Glass } from '@/ui/Glass';
import { GlowHeading } from '@/ui/GlowHeading';
import { SkyPage } from '@/ui/Page';
import { ReadToMe } from '@/ui/ReadToMe';
import { tapSize } from '@/ui/tapSize';

const mains = mainIds.map((id) => findFriend(id)!);
const places = Object.keys(crewPlaces) as CrewPlace[];
const groups: readonly Group[] = ['all', ...places];

/**
 * Meet our companions (Vanessa, 12-23): the four main friends big at the top,
 * then everyone else one at a time, standing on a glowing placemat in a halo of light.
 * Kids pick up in the air, in the water or on the ground, then step through
 * that group with the arrows or a swipe.
 */
export function Crew() {
  return (
    <SkyPage wide>
      <Screen.Screen options={{ title: 'Meet our companions' }} />
      <Stack gap="4">
        <Glass style={styles.bar}>
          <Inline justify="between" align="center">
            <Link href="/" asChild>
              <Button variant="ghost" tone="neutral" size="lg" accessibilityLabel="Back home">
                ←
              </Button>
            </Link>
            <SoundToggle />
          </Inline>
        </Glass>

        <CompanionsBox />

        <View style={styles.poster}>
          <GlowHeading level="1" size="xl" style={[styles.light, styles.center]}>
            Meet our companions!
          </GlowHeading>
          <Text role="body" style={[styles.light, styles.center]}>
            Long ago, one wish brought Lumi to Lantern Meadow. Each friend brought the next, until
            the whole meadow glowed. Tap a friend to say hi!
          </Text>
          <View style={styles.mains}>
            {mains.map((friend, i) => (
              <View key={friend.id} style={styles.main}>
                <FriendArt friend={friend} width="100%" delay={0.3 + i * 0.15} />
                <GlowHeading level="2" size="lg" style={[styles.light, styles.center]}>
                  {friend.name}
                </GlowHeading>
                <Text role="bodySm" style={[styles.light, styles.center]}>
                  {friend.about}
                </Text>
                <Inline gap="2" justify="center" align="center">
                  <ReadToMe size="small" text={`${friend.name}. ${friend.about}`} />
                  <Link href={{ pathname: '/friend', params: { id: friend.id } }} asChild>
                    <Button tone="accent" variant="soft" size="sm" style={tapSize.least}>
                      {`More about ${friend.name}`}
                    </Button>
                  </Link>
                </Inline>
              </View>
            ))}
          </View>
        </View>

        <FriendPages />

        {stories.some((story) => story.id === crewStoryId) ? (
          <Inline justify="center">
            <Link href={{ pathname: '/read', params: { book: crewStoryId } }} asChild>
              <Button tone="accent" size="md">
                📖 Read how we all met
              </Button>
            </Link>
          </Inline>
        ) : null}
        <Glass>
          <Text role="caption" style={styles.center}>
            Eagle and owl sounds: US National Park Service, from Wikimedia Commons.
          </Text>
        </Glass>
      </Stack>
    </SkyPage>
  );
}

/** How long the last friend takes to melt into mist before the next one forms. */
const MIST_SECONDS = 0.7;

/** The last friend melts away from their feet up, as the mist rises past them. */
const meltDown = css.keyframes({
  '0%': { height: '100%', opacity: 1 },
  '80%': { opacity: 0.8 },
  '100%': { height: '0%', opacity: 0 },
});
const mistUp = css.keyframes({
  '0%': { opacity: 0, transform: [{ translateY: 0 }, { scale: 0.8 }] },
  '20%': { opacity: 1 },
  '100%': { opacity: 0, transform: [{ translateY: '-490%' }, { scale: 1.3 }] },
});
/** The next friend gathers out of the mist on the placemat. */
const gather = css.keyframes({
  '0%': { opacity: 0, transform: [{ translateY: 10 }, { scale: 0.92 }] },
  '100%': { opacity: 1, transform: [{ translateY: 0 }, { scale: 1 }] },
});
const mist = css.create({
  melt: {
    animationName: meltDown,
    animationDuration: `${MIST_SECONDS}s`,
    animationTimingFunction: 'ease-in',
    animationFillMode: 'forwards',
  },
  rise: {
    animationName: mistUp,
    animationDuration: `${MIST_SECONDS}s`,
    animationTimingFunction: 'ease-in',
    animationFillMode: 'forwards',
  },
  gather: {
    animationName: gather,
    animationDuration: '0.5s',
    animationDelay: `${MIST_SECONDS - 0.15}s`,
    animationTimingFunction: 'ease-out',
    animationFillMode: 'backwards',
  },
});

/** A friend turning into mist, bottom first, where they stood. */
function Melting({ friend, width }: { readonly friend: CrewFriend; readonly width: number }) {
  return (
    <View style={[styles.melting, { width, bottom: width / 10 }]} pointerEvents="none">
      <Animated.View style={[styles.meltWipe, mist.melt]}>
        <Image
          source={crewPictures[friend.id]}
          style={{ width, aspectRatio: 3 / 4 }}
          contentFit="contain"
          contentPosition="bottom"
          accessible={false}
        />
      </Animated.View>
      <Animated.View style={[styles.mist, { height: width * 0.27 }, mist.rise]}>
        <View style={[styles.wisp, styles.wispLeft]} />
        <View style={[styles.wisp, styles.wispMiddle]} />
        <View style={[styles.wisp, styles.wispRight]} />
      </Animated.View>
    </View>
  );
}

/** Friends shown on each page of the gallery (Vanessa, 12-25). */
const PER_PAGE = 6;

type Group = CrewPlace | 'all';

/**
 * Everyone but the main four, six to a page, in the order kids meet them
 * (Vanessa, 12-25). Arrows, dots or a swipe turn the page; the friends on it
 * melt into mist from their feet up and the next six gather on their placemats.
 * Tabs narrow it to friends up in the air, in the water or on the ground.
 */
function FriendPages() {
  const reduced = useReducedMotion();
  // The gallery's own width, once laid out; a phone's until then.
  const [wide, setWide] = useState(320);
  const [group, setGroup] = useState<Group>('all');
  const [page, setPage] = useState(0);
  // The page melting into mist, and a count so each turn plays it again.
  const [leaving, setLeaving] = useState<{ friends: readonly CrewFriend[]; n: number }>();
  const touchX = useRef<number>(undefined);

  const friends = friendsIn(group === 'all' ? undefined : group);
  const pages = Math.max(1, Math.ceil(friends.length / PER_PAGE));
  const shown = friends.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);
  // Two across on a phone, three on a wider screen.
  const columns = wide >= 540 ? 3 : 2;
  const artWidth = Math.min(160, Math.floor(wide / columns) - 24);

  const turnTo = (next: number) => {
    const to = (next + pages) % pages;
    if (to === page) return;
    if (!reduced) setLeaving({ friends: shown, n: (leaving?.n ?? 0) + 1 });
    setPage(to);
  };

  return (
    <View style={styles.poster}>
      <GlowHeading level="2" size="lg" style={[styles.light, styles.center]}>
        Meet everyone!
      </GlowHeading>
      <Inline gap="2" justify="center" wrap="wrap">
        {groups.map((one) => (
          <Button
            key={one}
            tone="accent"
            variant={one === group ? 'solid' : 'soft'}
            size="sm"
            style={tapSize.least}
            aria-pressed={one === group}
            onPress={() => {
              setGroup(one);
              setPage(0);
              setLeaving(undefined);
            }}
          >
            {one === 'all' ? '✨ Everyone' : crewPlaces[one]}
          </Button>
        ))}
      </Inline>

      <View
        style={styles.grid}
        onLayout={(e) => setWide(e.nativeEvent.layout.width)}
        onTouchStart={(e) => {
          touchX.current = e.nativeEvent.changedTouches[0]?.pageX;
        }}
        onTouchEnd={(e) => {
          // On the web only the touches carry a place, not the event itself.
          const x = e.nativeEvent.changedTouches[0]?.pageX ?? 0;
          const dx = x - (touchX.current ?? x);
          if (Math.abs(dx) > 40) turnTo(page + (dx < 0 ? 1 : -1));
        }}
      >
        {Array.from({ length: PER_PAGE }, (_, slot) => {
          const friend = shown[slot];
          const gone = leaving?.friends[slot];
          if (!friend && !gone) return null;
          return (
            <View
              key={`${group}-${slot}`}
              style={[styles.cell, { flexBasis: `${100 / columns}%` }]}
            >
              <View style={{ width: artWidth }}>
                {/* A slot the last page filled and this one doesn't keeps no placemat. */}
                {friend && (
                  <View style={[styles.cellMat, { width: artWidth }]}>
                    <HaloMat />
                  </View>
                )}
                {gone && <Melting key={`${leaving.n}-${gone.id}`} friend={gone} width={artWidth} />}
                {friend ? (
                  <Animated.View
                    key={`${page}-${friend.id}`}
                    style={!reduced && leaving && mist.gather}
                  >
                    <FriendArt
                      friend={friend}
                      width={artWidth}
                      delay={leaving ? MIST_SECONDS + 0.4 + slot * 0.08 : 0.2 + slot * 0.1}
                      mat={false}
                    />
                    <View style={{ width: artWidth, aspectRatio: 10 }} />
                  </Animated.View>
                ) : (
                  <View style={{ width: artWidth, aspectRatio: 3 / 4 + 0.1 }} />
                )}
              </View>
              {friend && (
                <Animated.View
                  key={`name-${page}-${friend.id}`}
                  style={[styles.cellText, !reduced && leaving && mist.gather]}
                >
                  <Link href={{ pathname: '/friend', params: { id: friend.id } }} asChild>
                    <Pressable
                      style={styles.cellName}
                      accessibilityRole="link"
                      accessibilityLabel={`${friend.name}’s page`}
                    >
                      <GlowHeading level="3" size="md" style={[styles.light, styles.center]}>
                        {friend.id === 'moonmoths' ? 'The Moonmoths' : friend.name}
                      </GlowHeading>
                    </Pressable>
                  </Link>
                  <Text role="caption" style={[styles.light, styles.center]}>
                    {friend.animal}
                  </Text>
                </Animated.View>
              )}
            </View>
          );
        })}
      </View>

      <Inline gap="3" justify="center" align="center">
        <Button
          tone="accent"
          variant="soft"
          size="lg"
          onPress={() => turnTo(page - 1)}
          accessibilityLabel="Last page of friends"
          disabled={pages < 2}
        >
          ←
        </Button>
        <View style={styles.dots} accessibilityLabel={`Page ${page + 1} of ${pages}`}>
          {Array.from({ length: pages }, (_, i) => (
            <Pressable
              key={i}
              accessibilityRole="button"
              accessibilityLabel={`Friends page ${i + 1}`}
              onPress={() => turnTo(i)}
              style={[styles.dot, i === page && styles.dotOn]}
            />
          ))}
        </View>
        <Button
          tone="accent"
          variant="soft"
          size="lg"
          onPress={() => turnTo(page + 1)}
          accessibilityLabel="Next page of friends"
          disabled={pages < 2}
        >
          →
        </Button>
      </Inline>
      <Text role="caption" style={[styles.light, styles.center]}>
        Tap a friend to say hi, or their name to visit their page.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { paddingVertical: 8, paddingHorizontal: 12 },
  poster: {
    gap: 16,
    padding: 16,
    paddingTop: 20,
    borderRadius: 28,
    backgroundColor: brand.night,
    borderWidth: 2,
    borderColor: brand.silverEdge,
    boxShadow: `0 0 28px 4px ${brand.lightLineGlow}`,
  },
  // The main four: two across on a phone, all four in a row on a wide screen.
  mains: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', rowGap: 18 },
  main: {
    flexGrow: 0,
    flexBasis: '50%',
    maxWidth: 260,
    minWidth: 140,
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 8,
  },
  melting: { position: 'absolute', aspectRatio: 3 / 4 },
  meltWipe: { width: '100%', overflow: 'hidden' },
  mist: { position: 'absolute', bottom: '-6%', left: '-6%', right: '-6%' },
  wisp: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(235, 248, 255, 0.85)',
    filter: 'blur(8px)',
  },
  wispLeft: { left: 0, bottom: '8%', width: '53%', height: '70%' },
  wispMiddle: { left: '28%', bottom: '22%', width: '50%', height: '86%' },
  wispRight: { right: 0, bottom: '4%', width: '53%', height: '66%' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 18, paddingVertical: 8 },
  cell: { alignItems: 'center', gap: 4 },
  // The placemat stays put under each spot while friends come and go.
  cellMat: { position: 'absolute', bottom: 0 },
  cellName: { ...tapSize.least, justifyContent: 'center' },
  cellText: { alignItems: 'center', gap: 2 },
  dots: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  dot: { width: 12, height: 12, borderRadius: 6, backgroundColor: 'rgba(255, 246, 227, 0.35)' },
  dotOn: { width: 26, backgroundColor: brand.moonlight },
  light: { color: brand.moonlight },
  center: { textAlign: 'center' },
});
