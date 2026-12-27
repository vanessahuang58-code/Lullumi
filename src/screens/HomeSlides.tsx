import { Button, Pager, Pressable, Text, useReducedMotion, useTheme } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import balloonCandy from '@/assets/brand/home/slides/balloon-candy.webp';
import bigFeelings from '@/assets/brand/home/slides/big-feelings.webp';
import flyingBook from '@/assets/brand/home/slides/flying-book.webp';
import foodWorld from '@/assets/brand/home/slides/food-world.webp';
import foxAndGlowingBook from '@/assets/brand/home/slides/fox-and-glowing-book.webp';
import glassWhale from '@/assets/brand/home/slides/glass-whale.webp';
import popUpAdventure from '@/assets/brand/home/slides/pop-up-adventure.webp';
import stardustSlide from '@/assets/brand/home/slides/stardust-slide.webp';
import superheroFriends from '@/assets/brand/home/slides/superhero-friends.webp';
import underseaBook from '@/assets/brand/home/slides/undersea-book.webp';
import childIsTheHero from '@/assets/brand/home/slides/your-child-is-the-hero.webp';
import { brand } from '@/theme/palette';
import { buttonGlow } from '@/ui/buttonGlow';
import { frameRadius, frameRatio, StarFrame } from '@/ui/StarFrame';
import { useHydrated } from '@/ui/useHydrated';
import { fluid } from '@/ui/wide';

/** How long each picture stays before the next slides in. */
const slideMs = 5000;

/**
 * Each picture shows the friends in a different art style, and similar scenes
 * are kept apart. To swap one, put the new picture in assets/brand/home/slides/
 * and change its label here.
 */
export const slides = [
  {
    source: childIsTheHero,
    label:
      'Luna reaches for a glowing storybook in the night sky: personalized, read-along stories with choices that build reading skills.',
  },
  {
    source: flyingBook,
    label:
      'The friends, made of felt, fly over a village on a giant book: fun challenges, creative play and memories where your child is the hero.',
  },
  {
    source: stardustSlide,
    label:
      'The friends, made of glowing glass, ride a slide of starlight out of a giant storybook: make your own story, choose what happens, hear it read aloud, print it as a book.',
  },
  {
    source: popUpAdventure,
    label:
      'The friends, made of paper, hike out of a pop-up book past a castle and a dragon: explore, imagine, read and grow.',
  },
  {
    source: glassWhale,
    label:
      'The friends ride a stained-glass whale through the clouds: magical stories, brave choices, read-along and sweet dreams.',
  },
  {
    source: bigFeelings,
    label: 'The bunny and the fox watch glowing lanterns: a safe space for every big feeling.',
  },
  {
    source: underseaBook,
    label:
      'The friends, drawn in crayon, explore the sea in a submarine made from a book: explore, imagine, read and grow.',
  },
  {
    source: foodWorld,
    label:
      'The friends, as frosted cookies, sail a taco boat through a land of giant food: explore, imagine, read and grow.',
  },
  {
    source: foxAndGlowingBook,
    label:
      'Lumi the fox reads a glowing storybook on the clouds under the moon: personalized, read-along stories that build reading skills.',
  },
  {
    source: superheroFriends,
    label: 'The friends fly over a city in superhero capes: explore, imagine, read and grow.',
  },
  {
    source: balloonCandy,
    label:
      'The friends, as shiny balloons, play in a land of candy: explore, imagine, read and grow.',
  },
] as const;

/**
 * The home page's picture show: one picture at a time, the next one every few
 * seconds or by an arrow or a swipe. It holds still when motion is reduced or the
 * pause button is pressed.
 */
export function HomeSlides() {
  const [shown, setShown] = useState(0);
  // Each picture loads one turn early, so the page doesn't start by loading all of them.
  const [reached, setReached] = useState(0);
  if (shown > reached) setReached(shown);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  // The pre-rendered page can't know the motion setting, so the pause button waits.
  const hydrated = useHydrated();
  const { theme } = useTheme();
  const playing = !paused && !reduced;

  const turn = (by: 1 | -1) => setShown((at) => (at + by + slides.length) % slides.length);

  // Keyed on `shown`, so an arrow or a swipe restarts the count for the new picture.
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setShown((at) => (at + 1) % slides.length), slideMs);
    return () => clearTimeout(timer);
  }, [playing, shown]);

  return (
    <View style={styles.frame}>
      <Pager.Root value={String(shown)} onValueChange={(value) => setShown(Number(value))}>
        {slides.map((slide, at) => (
          <Pager.Page key={at} value={String(at)}>
            {at <= reached + 1 ? (
              <Image
                source={slide.source}
                style={styles.art}
                contentFit="cover"
                accessibilityLabel={slide.label}
              />
            ) : (
              <View style={styles.art} />
            )}
          </Pager.Page>
        ))}
        <Pager.Indicator style={[styles.dots, { backgroundColor: theme.semantic.color.surface }]} />
      </Pager.Root>
      <View style={styles.border} pointerEvents="none">
        <StarFrame still={reduced || paused} />
      </View>
      <View style={styles.arrows} pointerEvents="box-none">
        <Arrow label="Previous picture" onPress={() => turn(-1)}>
          ‹
        </Arrow>
        <Arrow label="Next picture" onPress={() => turn(1)}>
          ›
        </Arrow>
      </View>
      {hydrated && !reduced && (
        <Button
          variant="soft"
          tone="neutral"
          size="sm"
          accessibilityLabel={paused ? 'Play the pictures' : 'Pause the pictures'}
          onPress={() => setPaused((was) => !was)}
          style={styles.pause}
        >
          {paused ? '▶' : '⏸'}
        </Button>
      )}
    </View>
  );
}

function Arrow({
  label,
  onPress,
  children,
}: {
  readonly label: string;
  readonly onPress: () => void;
  readonly children: string;
}) {
  return (
    <Pressable
      style={[styles.arrow, buttonGlow.bright]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Text role="body" style={styles.arrowInk}>
        {children}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // On either side of the dots, so they never cover a friend's face on a phone.
  arrows: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    maxWidth: 312,
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  arrow: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: brand.silver,
  },
  arrowInk: { color: brand.night, fontSize: 32, lineHeight: 36, fontWeight: 700 },
  frame: { width: '100%', maxWidth: fluid(620, 39, 740), alignSelf: 'center' },
  // The tallest picture's shape, so the labels along the bottoms are never cut off. The
  // others are near square, so filling the frame trims a sliver at the sides.
  art: { width: '100%', aspectRatio: frameRatio, borderRadius: frameRadius },
  // Over the picture alone, not the dots below it.
  border: { position: 'absolute', top: 0, left: 0, right: 0, aspectRatio: frameRatio },
  // Below the pictures, since some have labels painted along their bottom edge.
  // On a pill of their own, so they show against any sky.
  dots: {
    position: 'relative',
    bottom: 0,
    // Centers the 24-high dots on the 44-high arrows, 12 below the picture.
    marginTop: 22,
    marginBottom: 10,
    alignSelf: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  pause: { position: 'absolute', top: 20, right: 20, opacity: 0.85 },
});
