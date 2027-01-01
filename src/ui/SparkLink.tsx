import { Button, type ButtonProps } from '@reactive/silk-native';
import { Link, type Href } from 'expo-router';
import { StyleSheet, Text as Words } from 'react-native';

import { brand, playful } from '@/theme/palette';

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
    // An `onPress`, even an undefined one, takes the place of the link's own
    // step to the page on the web, where the whole site then loads again.
    <Link href={href} dismissTo={dismissTo} {...(onPress && { onPress })} asChild>
      <SparkButton {...look}>{children}</SparkButton>
    </Link>
  );
}

/** The same as a button, for what stays on the page. */
export function SparkButton({
  soft = false,
  silver = false,
  snug = false,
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
        ...(snug && styles.snug),
      }}
    >
      <Words
        style={[
          silver ? styles.darkWords : soft ? styles.words : styles.lightWords,
          snug && styles.snugWords,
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
  snugWords: { fontSize: fluid(15, 1.35, 24) },
  words,
  darkWords: { ...words, color: brand.night },
  // Light in dark mode too, where a button's own words are dark.
  lightWords: { ...words, color: brand.moonlight },
});
