import { Button, Pager, useReducedMotion, useTheme } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import hero from '@/assets/brand/home/hero.webp';
import bigFeelings from '@/assets/brand/home/slides/big-feelings.webp';
import braver from '@/assets/brand/home/slides/braver.webp';
import buildConfidence from '@/assets/brand/home/slides/build-confidence.webp';
import everydayAdventures from '@/assets/brand/home/slides/everyday-adventures.webp';
import exploreTogether from '@/assets/brand/home/slides/explore-together.webp';
import getCreative from '@/assets/brand/home/slides/get-creative.webp';
import sleepHappier from '@/assets/brand/home/slides/sleep-happier.webp';
import { useHydrated } from '@/ui/useHydrated';

/** How long each picture stays before the next slides in. */
export const slideMs = 5500;

/**
 * Each picture shows a different thing Lullumi brings to a child, and they
 * take turns between night and day so parents see both sides.
 */
export const slides = [
  {
    source: hero,
    label:
      'Lumi the fox reads a glowing storybook on the clouds under the moon: personalized, read-along stories that build reading skills.',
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
 * The home page's picture show: one picture at a time, a swipe or the next
 * one every few seconds. It holds still when motion is reduced or the
 * pause button is pressed.
 */
export function HomeSlides() {
  const [shown, setShown] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  // The pre-rendered page can't know the motion setting, so the pause button waits.
  const hydrated = useHydrated();
  const { theme } = useTheme();
  const playing = !paused && !reduced;

  // Keyed on `shown`, so a swipe restarts the count for the new picture.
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
            <Image
              source={slide.source}
              style={styles.art}
              contentFit="cover"
              accessibilityLabel={slide.label}
            />
          </Pager.Page>
        ))}
        <Pager.Indicator style={[styles.dots, { backgroundColor: theme.semantic.color.surface }]} />
      </Pager.Root>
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

const styles = StyleSheet.create({
  frame: { width: '100%', maxWidth: 620, alignSelf: 'center' },
  // The first picture is 1228 × 1281; the others are near square and fill the same frame.
  art: { width: '100%', aspectRatio: 1228 / 1281, borderRadius: 28 },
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
  pause: { position: 'absolute', top: 12, right: 12, opacity: 0.85 },
});
