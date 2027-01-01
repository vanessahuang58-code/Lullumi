import { useSuspense } from '@data-client/react';
import { Pressable, Text, useReducedMotion } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import nightPlanet from '@/assets/dashboard/planet.webp';
import dayPlanet from '@/assets/dashboard/planet-day.webp';
import { Companion } from '@/avatar/Companion';
import { getAvatarLook } from '@/avatar/look';
import { MyHero } from '@/avatar/MyHero';
import type { TimeOfDay } from '@/modes/time';
import { brand, playful } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { Livens } from '@/ui/Livens';

import { afloat } from './afloat';
import type { Scene } from './arch';

const lights = {
  night: {
    planet: nightPlanet,
    // Lit from where the child stands, dark at the far side.
    shade:
      'radial-gradient(circle at 50% 3%, rgba(255, 226, 190, 0.5) 0, rgba(226, 160, 255, 0.24) 12%, rgba(20, 10, 80, 0.12) 24%, rgba(14, 8, 60, 0.72) 48%)',
    glow: '0 0 34px 5px rgba(255, 214, 246, 0.75), 0 0 110px 26px rgba(190, 120, 255, 0.55)',
    halo: 'radial-gradient(closest-side, rgba(255, 214, 150, 0.4), rgba(190, 120, 255, 0.2) 55%, transparent)',
  },
  day: {
    planet: dayPlanet,
    shade:
      'radial-gradient(circle at 50% 3%, rgba(255, 252, 224, 0.42) 0, rgba(255, 255, 255, 0.1) 18%, rgba(40, 90, 200, 0.3) 48%)',
    glow: '0 0 30px 6px rgba(255, 255, 255, 0.85), 0 0 90px 24px rgba(190, 232, 255, 0.8)',
    halo: 'radial-gradient(closest-side, rgba(255, 250, 214, 0.75), rgba(255, 255, 255, 0.3) 55%, transparent)',
  },
} as const;

/** The builder's stage, which the companion is placed on: where its feet are, and how tall it can be. */
const stage = { cx: 98, bottom: 626, tall: 240 };

/**
 * The child and their companion standing on their own slowly turning planet
 * (Vanessa, 12-28). A tap on either opens dressing them up.
 */
export function OnMyPlanet({ scene, time }: { readonly scene: Scene; readonly time: TimeOfDay }) {
  const still = useReducedMotion();
  const look = useSuspense(getAvatarLook);
  const { planet, feet, child } = scene;
  const light = lights[time];
  const pet = child * 0.42;
  const scale = pet / stage.tall;
  const round = {
    position: 'absolute',
    width: planet.size,
    height: planet.size,
    left: feet.x - planet.size / 2,
    top: planet.top,
    borderRadius: planet.size / 2,
  } as const;
  return (
    <>
      <View pointerEvents="none" testID="my-planet" style={[round, { boxShadow: light.glow }]}>
        <Animated.View style={[StyleSheet.absoluteFill, !still && motion.rolling]}>
          <Image source={light.planet} accessible={false} style={StyleSheet.absoluteFill} />
        </Animated.View>
      </View>
      <View pointerEvents="none" style={[round, { backgroundImage: light.shade }]} />
      <Animated.View
        pointerEvents="none"
        style={[
          styles.spot,
          {
            width: child * 1.6,
            height: child * 1.25,
            left: feet.x - child * 0.8,
            top: feet.y - child * 1.1,
            backgroundImage: light.halo,
          },
          !still && motion.glowing,
        ]}
      />
      <Livens
        style={{
          position: 'absolute',
          left: feet.x - child * 0.48,
          top: feet.y - child,
          width: child * 0.62,
          height: child,
          transformOrigin: '50% 100%',
        }}
      >
        <Link href="/avatar" asChild>
          <Pressable
            accessibilityRole="link"
            accessibilityLabel="Dress up my character"
            style={{ flex: 1, alignItems: 'center' }}
          >
            <Animated.View style={[styles.standing, !still && motion.breathing]}>
              <MyHero show="whole" size={child} otherwise={<NoCharacterYet />} />
            </Animated.View>
          </Pressable>
        </Link>
      </Livens>
      <Livens
        style={{
          position: 'absolute',
          left: feet.x + child * 0.17,
          top: feet.y - pet,
          width: pet,
          height: pet,
          transformOrigin: '50% 100%',
        }}
      >
        <Link href={{ pathname: '/avatar', params: { friend: '1' } }} asChild>
          <Pressable
            accessibilityRole="link"
            accessibilityLabel="Dress up my companion"
            style={{
              flex: 1,
              // Every friend is painted looking right and a little up; turned round,
              // it looks at its owner (Vanessa, 12-28).
              transform: [{ scaleX: -1 }],
            }}
          >
            <View
              pointerEvents="none"
              style={{
                position: 'absolute',
                left: pet / 2 - stage.cx * scale,
                top: pet - stage.bottom * scale,
                transformOrigin: 'top left',
                transform: [{ scale }],
              }}
            >
              <Companion look={look} still={still} trick={null} />
            </View>
          </Pressable>
        </Link>
      </Livens>
    </>
  );
}

function NoCharacterYet() {
  return (
    <View style={styles.start}>
      <Text style={styles.startWords}>Make me!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  spot: { position: 'absolute' },
  standing: { flex: 1, justifyContent: 'flex-end', transformOrigin: '50% 100%' },
  start: {
    width: 116,
    height: 116,
    marginBottom: 20,
    borderRadius: 58,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: brand.spark,
  },
  startWords: { fontFamily: playful, fontWeight: 600, fontSize: 22, color: brand.moonlight },
});

const motion = css.create({
  // The planet rolls under their feet, once round in eight minutes.
  rolling: {
    animationName: css.keyframes({
      '0%': { transform: [{ rotate: '0deg' }] },
      '100%': { transform: [{ rotate: '-360deg' }] },
    }),
    animationDuration: '480s',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'linear',
  },
  breathing: {
    ...afloat,
    animationName: css.keyframes({
      '0%': { transform: [{ scaleY: 1 }] },
      '100%': { transform: [{ scaleY: 1.012 }] },
    }),
    animationDuration: '2.4s',
  },
  glowing: {
    ...afloat,
    animationName: css.keyframes({ '0%': { opacity: 0.65 }, '100%': { opacity: 1 } }),
    animationDuration: '4.2s',
  },
});
