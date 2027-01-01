import type { Theme } from '@reactive/silk-core';
import { Button, Pager, SilkProvider, useReducedMotion, useTheme } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import balloonCandy from '@/assets/brand/home/slides/balloon-candy.webp';
import bigFeelings from '@/assets/brand/home/slides/big-feelings.webp';
import builderFilm from '@/assets/brand/home/slides/build-your-hero.mp4';
import builderOpening from '@/assets/brand/home/slides/build-your-hero.webp';
import flyingBook from '@/assets/brand/home/slides/flying-book.webp';
import foodWorld from '@/assets/brand/home/slides/food-world.webp';
import foxAndGlowingBook from '@/assets/brand/home/slides/fox-and-glowing-book.webp';
import glassWhale from '@/assets/brand/home/slides/glass-whale.webp';
import wandFilm from '@/assets/brand/home/slides/magic-wand.mp4';
import wandOpening from '@/assets/brand/home/slides/magic-wand.webp';
import popUpAdventure from '@/assets/brand/home/slides/pop-up-adventure.webp';
import stardustSlide from '@/assets/brand/home/slides/stardust-slide.webp';
import superheroFriends from '@/assets/brand/home/slides/superhero-friends.webp';
import underseaBook from '@/assets/brand/home/slides/undersea-book.webp';
import childIsTheHero from '@/assets/brand/home/slides/your-child-is-the-hero.webp';
import { frameRadius, frameRatio, StarFrame } from '@/ui/StarFrame';
import { ArrowButton } from '@/ui/ArrowButton';
import { useHydrated } from '@/ui/useHydrated';
import { fluid } from '@/ui/wide';

import { SlideFilm } from './SlideFilm';

/** How long each picture stays before the next slides in. */
const slideMs = 8000;

/** How long a film may take to start or stall before the next slide comes anyway. */
const stallMs = 5000;

/** How slowly the next slide glides in by itself: the slowest a theme's spring may be. */
const glideMs = 2000;

/** The height of the dots and arrows under the picture, with the space above them. */
export const underPicture = 56;

interface Slide {
  readonly source: number;
  readonly label: string;
  /**
   * Plays in place of the picture, which then shows only with reduced motion. `opening` is
   * its first frame and `ms` its length.
   */
  readonly film?: { readonly source: number; readonly opening: number; readonly ms: number };
}

/**
 * The show tells one story: a child's hero is made in the character builder, a
 * wand tries looks on him until one stays, and then he leads the friends through
 * books in different art styles. To swap a picture, put the new one in
 * assets/brand/home/slides/ and change its label here.
 */
export const slides: readonly Slide[] = [
  {
    source: builderOpening,
    film: { source: builderFilm, opening: builderOpening, ms: 4800 },
    label:
      'Making your own hero in the character builder: a boy gets spiky hair, then a jacket and a star sweatshirt.',
  },
  {
    source: superheroFriends,
    film: { source: wandFilm, opening: wandOpening, ms: 18400 },
    label:
      'A magic wand changes the hero until he is just right: a boy in a red cape who flies over a city with his friends. Explore, imagine, read and grow.',
  },
  {
    source: flyingBook,
    label:
      'The boy, made of felt, leads the friends over a village on a giant book: fun challenges, creative play and memories where your child is the hero.',
  },
  {
    source: popUpAdventure,
    label:
      'The boy, made of paper, leads the friends out of a pop-up book past a castle and a dragon: explore, imagine, read and grow.',
  },
  {
    source: glassWhale,
    label:
      'The boy rides a stained-glass whale through the clouds with the friends: magical stories, brave choices, read-along and sweet dreams.',
  },
  {
    source: underseaBook,
    label:
      'The boy, drawn in crayon, steers a submarine made from a book through the sea: explore, imagine, read and grow.',
  },
  {
    source: balloonCandy,
    label:
      'The boy and the friends, as shiny balloons, play in a land of candy: explore, imagine, read and grow.',
  },
  {
    source: foodWorld,
    label:
      'The boy and the friends, as frosted cookies, sail a taco boat through a land of giant food: explore, imagine, read and grow.',
  },
  {
    source: stardustSlide,
    label:
      'The boy, made of glowing glass, rides a slide of starlight out of a giant storybook: make your own story, choose what happens, hear it read aloud, print it as a book.',
  },
  {
    source: childIsTheHero,
    label:
      'The boy reaches for a glowing storybook in the night sky: personalized, read-along stories with choices that build reading skills.',
  },
  {
    source: foxAndGlowingBook,
    label:
      'The boy reads a glowing storybook on the clouds under the moon: personalized, read-along stories that build reading skills.',
  },
  {
    source: bigFeelings,
    label: 'The boy and the fox watch glowing lanterns: a safe space for every big feeling.',
  },
];

/**
 * The home page's picture show: one slide at a time, the next one by itself, by
 * an arrow or by a swipe. It holds still when motion is reduced or the pause
 * button is pressed.
 */
export function HomeSlides() {
  // `gliding` slides come by themselves, slowly; an arrow or a swipe brings one at once.
  const [{ shown, gliding }, setTurn] = useState({ shown: 0, gliding: true });
  // Each slide loads one turn early, so the page doesn't start by loading all of them.
  const [reached, setReached] = useState(0);
  if (shown > reached) setReached(shown);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  // The pre-rendered page can't know the motion setting, so the films and the pause button wait.
  const hydrated = useHydrated();
  const { theme } = useTheme();
  const playing = !paused && !reduced;

  const turn = (by: 1 | -1) =>
    setTurn(({ shown: at }) => ({
      shown: (at + by + slides.length) % slides.length,
      gliding: false,
    }));
  const glideFrom = (from: number) =>
    setTurn((now) =>
      now.shown === from ? { shown: (from + 1) % slides.length, gliding: true } : now,
    );

  // Keyed on `shown`, so an arrow or a swipe restarts the count for the new slide.
  // A film moves on at its own end, so its count only matters if it can't play.
  useEffect(() => {
    if (!playing) return;
    const { film } = slides[shown];
    const timer = setTimeout(() => glideFrom(shown), film ? film.ms + stallMs : slideMs);
    return () => clearTimeout(timer);
  }, [playing, shown]);

  return (
    <View style={styles.frame}>
      <SilkProvider theme={gliding ? slowed(theme) : theme}>
        <Pager.Root
          value={String(shown)}
          onValueChange={(value) => setTurn({ shown: Number(value), gliding: false })}
        >
          {slides.map(({ source, label, film }, at) => (
            <Pager.Page key={at} value={String(at)}>
              {at > reached + 1 ? (
                <View style={styles.art} />
              ) : film && hydrated && !reduced ? (
                <SlideFilm
                  source={film.source}
                  opening={film.opening}
                  label={label}
                  shown={at === shown}
                  playing={playing}
                  onEnd={() => glideFrom(at)}
                  style={styles.art}
                />
              ) : (
                <Image
                  source={film && !reduced ? film.opening : source}
                  style={styles.art}
                  contentFit="cover"
                  accessibilityLabel={label}
                />
              )}
            </Pager.Page>
          ))}
          <Pager.Indicator
            style={[styles.dots, { backgroundColor: theme.semantic.color.surface }]}
          />
        </Pager.Root>
      </SilkProvider>
      <View style={styles.border} pointerEvents="none">
        <StarFrame still={reduced || paused} />
      </View>
      <View style={styles.arrows} pointerEvents="box-none">
        <ArrowButton to="previous" label="Previous picture" onPress={() => turn(-1)} />
        <ArrowButton to="next" label="Next picture" onPress={() => turn(1)} />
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

/** `theme` with `brisk`, the spring Silk's pager turns on, slowed to a glide. */
function slowed(theme: Theme): Theme {
  const { semantic } = theme;
  const brisk = { durationMs: glideMs, bounce: 0 };
  return { ...theme, semantic: { ...semantic, motion: { ...semantic.motion, brisk } } };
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
