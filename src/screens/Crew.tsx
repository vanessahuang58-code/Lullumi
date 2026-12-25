import { Badge, Button, Inline, Stack, Text, useReducedMotion } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { Link, Stack as Screen } from 'expo-router';
import { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { FriendArt, HaloMat } from '@/crew/FriendArt';
import {
  animalKinds,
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
import { brand } from '@/theme/palette';
import { Glass } from '@/ui/Glass';
import { GlowHeading } from '@/ui/GlowHeading';
import { SkyPage } from '@/ui/Page';

const mains = mainIds.map((id) => findFriend(id)!);
const places = Object.keys(crewPlaces) as CrewPlace[];

/**
 * Meet our companions (Vanessa, 12-23): the four main friends big at the top,
 * then everyone else one at a time, standing on a glowing placemat in a halo of light.
 * Kids pick up in the air, in the water or on the ground, then step through
 * that group with the arrows or a swipe.
 */
export function Crew() {
  return (
    <SkyPage>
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
                <Inline justify="center">
                  <Link href={{ pathname: '/friend', params: { id: friend.id } }} asChild>
                    <Button tone="accent" variant="soft" size="sm">
                      {`More about ${friend.name}`}
                    </Button>
                  </Link>
                </Inline>
              </View>
            ))}
          </View>
        </View>

        <OtherFriends />

        <Inline justify="center">
          <Link href={{ pathname: '/read', params: { book: crewStoryId } }} asChild>
            <Button tone="accent" size="md">
              📖 Read how we all met
            </Button>
          </Link>
        </Inline>
        <Glass>
          <Text role="caption" style={styles.center}>
            Animal sounds from Wikimedia Commons: US Fish and Wildlife Service, US National Park
            Service, Eosin-Y, Adam Cuerden, Hü, and Benchill and Shizhao (CC BY 3.0).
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
  '100%': { opacity: 0, transform: [{ translateY: -220 }, { scale: 1.3 }] },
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
function Melting({ friend }: { readonly friend: CrewFriend }) {
  return (
    <View style={styles.melting} pointerEvents="none">
      <Animated.View style={[styles.meltWipe, mist.melt]}>
        <Image
          source={crewPictures[friend.id]}
          style={styles.meltPicture}
          contentFit="contain"
          contentPosition="bottom"
          accessible={false}
        />
      </Animated.View>
      <Animated.View style={[styles.mist, mist.rise]}>
        <View style={[styles.wisp, styles.wispLeft]} />
        <View style={[styles.wisp, styles.wispMiddle]} />
        <View style={[styles.wisp, styles.wispRight]} />
      </Animated.View>
    </View>
  );
}

/** The other friends, one at a time, grouped by where they live. */
function OtherFriends() {
  const reduced = useReducedMotion();
  const [place, setPlace] = useState<CrewPlace>('air');
  const [at, setAt] = useState(0);
  // The friend melting into mist, and a count so each Next plays it again.
  const [leaving, setLeaving] = useState<{ friend: CrewFriend; n: number }>();
  const touchX = useRef<number>(undefined);
  const group = friendsIn(place);
  const friend = group[at % group.length]!;

  const step = (by: number) => {
    if (!reduced) setLeaving({ friend, n: (leaving?.n ?? 0) + 1 });
    setAt((n) => (n + by + group.length) % group.length);
  };

  return (
    <View style={styles.poster}>
      <GlowHeading level="2" size="lg" style={[styles.light, styles.center]}>
        Our other friends!
      </GlowHeading>
      <Inline gap="2" justify="center" wrap="wrap">
        {places.map((one) => (
          <Button
            key={one}
            tone="accent"
            variant={one === place ? 'solid' : 'soft'}
            size="sm"
            accessibilityState={{ selected: one === place }}
            onPress={() => {
              setPlace(one);
              setAt(0);
              setLeaving(undefined);
            }}
          >
            {crewPlaces[one]}
          </Button>
        ))}
      </Inline>

      <View
        style={styles.stage}
        onTouchStart={(e) => {
          touchX.current = e.nativeEvent.pageX;
        }}
        onTouchEnd={(e) => {
          const dx = e.nativeEvent.pageX - (touchX.current ?? e.nativeEvent.pageX);
          if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
        }}
      >
        <Animated.View key={`${place}-${friend.id}`} style={styles.slide}>
          {/* A beam of light behind the friend, who stands on a glowing halo placemat. */}
          <View style={styles.halo}>
            <View style={styles.matSpot}>
              <HaloMat />
            </View>
            {leaving && <Melting key={leaving.n} friend={leaving.friend} />}
            <Animated.View style={!reduced && leaving && mist.gather}>
              <FriendArt
                friend={friend}
                width={170}
                delay={leaving ? MIST_SECONDS + 0.4 : 0.2}
                showOff
                mat={false}
              />
              <View style={styles.matRoom} />
            </Animated.View>
          </View>
          <Animated.View style={[styles.slide, !reduced && leaving && mist.gather]}>
            <GlowHeading level="3" size="lg" style={[styles.light, styles.center]}>
              {friend.id === 'moonmoths' ? 'The Moonmoths' : friend.name}
            </GlowHeading>
            <Inline gap="2" justify="center" wrap="wrap">
              <Badge tone="accent" variant="soft">
                {friend.animal}
              </Badge>
              <Badge tone="neutral" variant="soft">
                {animalKinds[friend.animal]?.kind ?? 'Friend'}
              </Badge>
            </Inline>
            <Points friend={friend} />
          </Animated.View>
        </Animated.View>
      </View>

      <Inline gap="3" justify="center" align="center">
        <Button
          tone="accent"
          variant="soft"
          size="lg"
          onPress={() => step(-1)}
          accessibilityLabel="Last friend"
        >
          ←
        </Button>
        <Text role="caption" style={styles.light}>
          {`${(at % group.length) + 1} of ${group.length}`}
        </Text>
        <Button
          tone="accent"
          variant="soft"
          size="lg"
          onPress={() => step(1)}
          accessibilityLabel="Next friend"
        >
          →
        </Button>
      </Inline>
      <Inline justify="center">
        <Link href={{ pathname: '/friend', params: { id: friend.id } }} asChild>
          <Button tone="accent" variant="soft" size="sm">
            {`📖 ${friend.name}’s page and stories`}
          </Button>
        </Link>
      </Inline>
    </View>
  );
}

/** Four little things to know about a friend. */
function Points({ friend }: { readonly friend: CrewFriend }) {
  const points = [
    ['🏡', friend.home],
    ['💛', friend.about],
    ['✨', friend.skill],
    ['💡', friend.fact],
  ] as const;
  return (
    <View style={styles.points}>
      {points.map(([icon, text]) => (
        <View key={icon} style={styles.point}>
          <Text role="body" style={styles.icon}>
            {icon}
          </Text>
          <Text role="bodySm" style={[styles.light, styles.pointText]}>
            {text}
          </Text>
        </View>
      ))}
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
    borderColor: brand.honey,
    boxShadow: `0 0 28px 4px ${brand.starGlow}`,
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
  stage: { alignItems: 'center', paddingVertical: 12 },
  slide: { alignItems: 'center', gap: 12, width: '100%', maxWidth: 440 },
  halo: {
    width: 250,
    height: 270,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 30,
    borderRadius: 125,
    // A soft beam of warm light behind the friend.
    backgroundColor: 'rgba(255, 224, 150, 0.07)',
    boxShadow:
      '0 0 70px 26px rgba(255, 214, 130, 0.28), inset 0 0 50px 10px rgba(255, 232, 170, 0.22)',
  },
  // The placemat and the melting friend sit exactly where the friend stands.
  matSpot: { position: 'absolute', bottom: 30, width: 170, height: 60 },
  melting: { position: 'absolute', bottom: 30 + 170 / 10, width: 170, aspectRatio: 3 / 4 },
  matRoom: { width: 170, aspectRatio: 10 },
  meltWipe: { width: 170, overflow: 'hidden' },
  meltPicture: { width: 170, aspectRatio: 3 / 4 },
  mist: { position: 'absolute', bottom: -10, left: -10, right: -10, height: 46 },
  wisp: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(235, 248, 255, 0.85)',
    filter: 'blur(8px)',
  },
  wispLeft: { left: 0, bottom: 4, width: 90, height: 32 },
  wispMiddle: { left: 50, bottom: 10, width: 100, height: 40 },
  wispRight: { right: 0, bottom: 2, width: 90, height: 30 },
  points: { gap: 8, alignSelf: 'stretch', paddingHorizontal: 4 },
  point: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  icon: { width: 24 },
  pointText: { flex: 1 },
  light: { color: brand.moonlight },
  center: { textAlign: 'center' },
});
