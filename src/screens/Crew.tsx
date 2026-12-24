import { Badge, Button, Inline, Stack, Text, useReducedMotion } from '@reactive/silk-native';
import { Link, Stack as Screen } from 'expo-router';
import { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { FriendArt } from '@/crew/FriendArt';
import {
  animalKinds,
  crewPlaces,
  crewStoryId,
  findFriend,
  friendsIn,
  mainIds,
  type CrewFriend,
  type CrewPlace,
} from '@/crew/friends';
import { NamePlate, Ribbon } from '@/crew/Parchment';
import { SoundToggle } from '@/crew/SoundToggle';
import { brand } from '@/theme/palette';
import { Page } from '@/ui/Page';

const mains = mainIds.map((id) => findFriend(id)!);
const places = Object.keys(crewPlaces) as CrewPlace[];

/**
 * Meet our companions (Vanessa, 12-23): the four main friends big at the top,
 * then everyone else one at a time, floating on a cloud in a halo of light.
 * Kids pick up in the air, in the water or on the ground, then step through
 * that group with the arrows or a swipe.
 */
export function Crew() {
  return (
    <Page>
      <Screen.Screen options={{ title: 'Meet our companions' }} />
      <Stack gap="4">
        <Inline justify="between" align="center">
          <Link href="/" asChild>
            <Button variant="ghost" tone="neutral" size="lg" accessibilityLabel="Back home">
              ←
            </Button>
          </Link>
          <SoundToggle />
        </Inline>

        <View style={styles.poster}>
          <Ribbon>Meet our companions!</Ribbon>
          <Text role="body" style={[styles.light, styles.center]}>
            Long ago, one wish brought Lumi to Lantern Meadow. Each friend brought the next, until
            the whole meadow glowed. Tap a friend to say hi!
          </Text>
          <View style={styles.mains}>
            {mains.map((friend, i) => (
              <View key={friend.id} style={styles.main}>
                <FriendArt friend={friend} width="100%" delay={0.3 + i * 0.15} />
                <NamePlate big>{friend.name}</NamePlate>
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
        <Text role="caption" style={styles.center}>
          Animal sounds from Wikimedia Commons: US Fish and Wildlife Service, US National Park
          Service, Eosin-Y, Adam Cuerden, Hü, and Benchill and Shizhao (CC BY 3.0).
        </Text>
      </Stack>
    </Page>
  );
}

/** Slides in from the side the child is moving toward. */
const fromRight = css.keyframes({
  '0%': { opacity: 0, transform: [{ translateX: 70 }, { scale: 0.9 }] },
  '100%': { opacity: 1, transform: [{ translateX: 0 }, { scale: 1 }] },
});
const fromLeft = css.keyframes({
  '0%': { opacity: 0, transform: [{ translateX: -70 }, { scale: 0.9 }] },
  '100%': { opacity: 1, transform: [{ translateX: 0 }, { scale: 1 }] },
});
const slide = css.create({
  right: {
    animationName: fromRight,
    animationDuration: '0.45s',
    animationTimingFunction: 'ease-out',
  },
  left: {
    animationName: fromLeft,
    animationDuration: '0.45s',
    animationTimingFunction: 'ease-out',
  },
});

/** The other friends, one at a time, grouped by where they live. */
function OtherFriends() {
  const reduced = useReducedMotion();
  const [place, setPlace] = useState<CrewPlace>('air');
  const [at, setAt] = useState(0);
  const [from, setFrom] = useState<'left' | 'right'>('right');
  const touchX = useRef<number>(undefined);
  const group = friendsIn(place);
  const friend = group[at % group.length]!;

  const step = (by: number) => {
    setFrom(by > 0 ? 'right' : 'left');
    setAt((n) => (n + by + group.length) % group.length);
  };

  return (
    <View style={styles.poster}>
      <Ribbon>Our other friends!</Ribbon>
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
              setFrom('right');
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
        <Animated.View
          key={`${place}-${friend.id}`}
          style={[styles.slide, !reduced && slide[from]]}
        >
          {/* A beam of light behind the friend, who sits in a cloud that hides their feet. */}
          <View style={styles.halo}>
            <FriendArt friend={friend} width={170} delay={0.2} showOff />
            <View style={styles.cloud} pointerEvents="none">
              <View style={[styles.puff, styles.puffLeft]} />
              <View style={[styles.puff, styles.puffMiddle]} />
              <View style={[styles.puff, styles.puffRight]} />
            </View>
          </View>
          <NamePlate big>{friend.id === 'moonmoths' ? 'The Moonmoths' : friend.name}</NamePlate>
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
  cloud: { position: 'absolute', bottom: 6, width: 240, height: 50 },
  puff: {
    position: 'absolute',
    backgroundColor: '#fdfaff',
    borderRadius: 999,
    boxShadow: '0 0 18px 4px rgba(255, 255, 255, 0.5)',
  },
  puffLeft: { left: 0, bottom: 0, width: 110, height: 36 },
  puffMiddle: { left: 60, bottom: 4, width: 120, height: 46 },
  puffRight: { right: 0, bottom: 0, width: 110, height: 34 },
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
