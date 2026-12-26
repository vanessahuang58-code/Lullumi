import { useSuspense } from '@data-client/react';
import { Image } from '@/ui/Image';
import { Suspense } from 'react';
import { StyleSheet, View } from 'react-native';

import { storybook } from '@/theme/palette';
import { toyRoom } from '@/toy/ToyInHand';

import { glow, kidSize } from './art';
import { Hero, KidWindow } from './Hero';
import { getAvatarLook, type AvatarLook } from './look';
import { favoriteToy, type Kid } from './options';
import { Zoom } from './zoom';

/** The part of each kid a portrait shows: the face with its hair, as [x, y, width]. */
const portrait: Readonly<Record<Kid, readonly [number, number, number]>> = {
  girl: [22, -62, 312],
  boy: [8, -14, 312],
};

/**
 * The child's own saved character, wherever the app shows the child. It is made
 * once in the builder; until then `otherwise` shows. `face` is a round
 * portrait `size` wide, `whole` the kid standing `size` tall.
 */
export function MyHero(props: MyHeroProps) {
  // Loads on its own, so a book never blinks out while its hero comes in.
  return (
    <Suspense fallback={props.otherwise ?? null}>
      <Saved {...props} />
    </Suspense>
  );
}

interface MyHeroProps {
  readonly show: 'face' | 'whole';
  readonly size: number;
  readonly otherwise?: React.ReactNode;
}

function Saved({ show, size, otherwise = null }: MyHeroProps) {
  const look = useSuspense(getAvatarLook);
  if (!look.made) return otherwise;
  return show === 'face' ? (
    <Portrait look={look} size={size} />
  ) : (
    <Standing look={look} size={size} />
  );
}

function Portrait({ look, size }: { readonly look: AvatarLook; readonly size: number }) {
  return (
    <View
      style={[styles.round, { width: size, height: size, borderRadius: size / 2 }]}
      accessibilityRole="image"
      accessibilityLabel="Your character"
    >
      <Image source={glow} style={StyleSheet.absoluteFill} contentFit="fill" accessible={false} />
      <KidWindow
        look={look}
        parts="all"
        view={portrait[look.kid]}
        size={{ w: size - 5, h: size - 5 }}
      />
    </View>
  );
}

/** Room above the kid for a tall hat, for the kid's height. */
const headroom = 0.16;

function Standing({ look, size }: { readonly look: AvatarLook; readonly size: number }) {
  const { w, h } = kidSize[look.kid];
  const scale = size / (h * (1 + headroom));
  const room = look.accessories.includes(favoriteToy) ? toyRoom[look.kid] : 0;
  return (
    <View
      style={{ width: (w + room) * scale, height: size }}
      accessibilityRole="image"
      accessibilityLabel="Your character"
    >
      <View
        style={{
          position: 'absolute',
          left: 0,
          top: h * headroom * scale,
          transformOrigin: 'top left',
          transform: [{ scale }],
        }}
      >
        <Zoom value={scale}>
          <Hero look={look} still />
        </Zoom>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  round: {
    overflow: 'hidden',
    borderWidth: 2.5,
    borderColor: storybook.gold,
    backgroundColor: storybook.sky,
    flexShrink: 0,
  },
});
