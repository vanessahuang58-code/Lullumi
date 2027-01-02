import { Button, type ButtonProps } from '@reactive/silk-native';
import { Link, type Href } from 'expo-router';
import { StyleSheet, Text as Words } from 'react-native';

import { brand, playful, reward } from '@/theme/palette';

import { buttonGlow } from './buttonGlow';
import { fluid } from './wide';

/**
 * The page's main button, unless it is `soft`, to go beside that one, or `silver`, to sign up.
 * `snug` is small on a phone, for a row with other buttons.
 */
interface Look {
  readonly soft?: boolean;
  readonly silver?: boolean;
  readonly snug?: boolean;
  /** Gold, to stand out beside other buttons. */
  readonly gold?: boolean;
  /** Fills its half of a row, taller, so long words can take two lines. */
  readonly half?: boolean;
  /** Its letters, where a page has its own. */
  readonly family?: string;
}

/** A glowing link in the playful lettering. */
export function SparkLink({
  href,
  dismissTo,
  onPress,
  children,
  ...look
}: Look & {
  readonly href: Href;
  /** Returns to that page if the family came through it, instead of opening it again. */
  readonly dismissTo?: boolean;
  readonly onPress?: () => void;
  readonly children: string;
}) {
  return (
    <Link href={href} dismissTo={dismissTo} onPress={onPress} asChild>
      <SparkButton {...look}>{children}</SparkButton>
    </Link>
  );
}

/** The same as a button, for what stays on the page. */
export function SparkButton({
  soft = false,
  silver = false,
  snug = false,
  gold = false,
  half = false,
  family,
  children,
  ...rest
}: Omit<ButtonProps, 'children' | 'style' | 'tone' | 'variant' | 'size'> &
  Look & {
    readonly children: string;
  }) {
  return (
    <Button
      {...rest}
      tone="accent"
      variant={soft ? 'soft' : 'solid'}
      size="lg"
      // One plain style: a list of them gets lost on its way through the link.
      style={{
        ...(silver ? styles.silver : soft ? styles.soft : styles.spark),
        ...(gold && styles.gold),
        ...(half && styles.half),
        ...(snug && styles.snug),
      }}
    >
      <Words
        style={[
          silver ? styles.darkWords : soft ? styles.words : styles.lightWords,
          gold && styles.goldWords,
          half && styles.halfWords,
          snug && styles.snugWords,
          family !== undefined && { fontFamily: family },
        ]}
      >
        {children}
      </Words>
    </Button>
  );
}

const words = { fontFamily: playful, fontSize: fluid(19, 1.35, 25), fontWeight: 600 } as const;

const styles = StyleSheet.create({
  soft: { ...StyleSheet.flatten(buttonGlow.bright) },
  spark: { ...StyleSheet.flatten(buttonGlow.bright), backgroundImage: brand.spark },
  silver: { ...StyleSheet.flatten(buttonGlow.bright), backgroundImage: brand.silver },
  snug: { minHeight: 44, height: fluid(44, 3.6, 56), paddingHorizontal: fluid(10, 1.8, 28) },
  gold: {
    backgroundImage: reward.gold,
    borderWidth: 2,
    borderColor: reward.wonPaper,
    boxShadow: `0 0 18px 6px ${reward.wonGlow}, 0 0 44px 12px ${brand.starGlow}`,
  },
  goldWords: { fontSize: fluid(23, 1.6, 29), color: reward.titleEdge },
  half: { width: '100%', height: 72, justifyContent: 'center', paddingHorizontal: 10 },
  // A flex box, so two lines are centered under each other.
  halfWords: {
    display: 'flex',
    textAlign: 'center',
    fontSize: fluid(17, 5.2, 21),
    lineHeight: 26,
  },
  snugWords: { fontSize: fluid(15, 1.35, 24) },
  words,
  darkWords: { ...words, color: brand.night },
  // Light in dark mode too, where a button's own words are dark.
  lightWords: { ...words, color: brand.moonlight },
});
