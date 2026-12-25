import { Button, Pager, Pressable, Text, useReducedMotion, useTheme } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import bigFeelings from '@/assets/brand/home/slides/big-feelings.webp';
import braver from '@/assets/brand/home/slides/braver.webp';
import buildConfidence from '@/assets/brand/home/slides/build-confidence.webp';
import everydayAdventures from '@/assets/brand/home/slides/everyday-adventures.webp';
import exploreTogether from '@/assets/brand/home/slides/explore-together.webp';
import getCreative from '@/assets/brand/home/slides/get-creative.webp';
import sleepHappier from '@/assets/brand/home/slides/sleep-happier.webp';
import childIsTheHero from '@/assets/brand/home/slides/your-child-is-the-hero.webp';
import { brand } from '@/theme/palette';
import { GildedFrame } from '@/ui/GildedFrame';
import { useHydrated } from '@/ui/useHydrated';

/** How long each picture stays before the next slides in. */
const slideMs = 5000;

/**
 * Each picture shows a different thing Lullumi brings to a child, and they
 * take turns between night and day so parents see both sides. To swap one, put
 * the new picture in assets/brand/home/slides/ and change its label here.
 */
export const slides = [
  {
    source: childIsTheHero,
    label:
      'Luna reaches for a glowing storybook in the night sky: personalized, read-along stories with choices that build reading skills.',
  },
  {
    source: exploreTogether,
    label: 'The friends sail a flying boat past a castle: explore magical worlds together.',
  },
  {
    source: sleepHappier,
    label: 'The friends sleep on soft night clouds: bedtime stories that help kids wind down.',
  },
  {
    source: buildConfidence,
    label:
      'Lumi leads the friends in capes toward a castle: build confidence with every adventure.',
  },
  {
    source: bigFeelings,
    label: 'The bunny and the fox watch glowing lanterns: a safe space for every big feeling.',
  },
  {
    source: getCreative,
    label:
      'The friends build a sandcastle with a wand and a wizard hat: discover, create and imagine.',
  },
  {
    source: braver,
    label:
      'The friends stand together under the full moon: overcome worries, braver than you think.',
  },
  {
    source: everydayAdventures,
    label: 'The friends ride a balloon ship over a village: turn everyday moments into adventures.',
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
      <View style={styles.gilded} pointerEvents="none">
        <GildedFrame radius={pictureRadius} />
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
      style={styles.arrow}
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

/** The tallest picture's shape, so the labels along the bottoms are never cut off. */
const pictureRatio = 1228 / 1265;
const pictureRadius = 28;

const styles = StyleSheet.create({
  // Over the picture alone, so the arrows sit at its middle, not the middle of picture and dots.
  arrows: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    aspectRatio: pictureRatio,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
  gilded: { position: 'absolute', top: 0, left: 0, right: 0, aspectRatio: pictureRatio },
  arrow: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: brand.honey,
    boxShadow: `0 0 0 2px ${brand.glassEdge}, 0 0 18px ${brand.starGlow}`,
  },
  arrowInk: { color: brand.night, fontSize: 32, lineHeight: 36, fontWeight: 700 },
  frame: { width: '100%', maxWidth: 620, alignSelf: 'center' },
  // All near square, so filling the frame trims a sliver at the sides.
  art: { width: '100%', aspectRatio: pictureRatio, borderRadius: pictureRadius },
  // Below the pictures, since some have labels painted along their bottom edge.
  // On a pill of their own, so they show against any sky.
  dots: {
    position: 'relative',
    bottom: 0,
    marginTop: 12,
    alignSelf: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  pause: { position: 'absolute', top: 34, right: 34, opacity: 0.85 },
});
