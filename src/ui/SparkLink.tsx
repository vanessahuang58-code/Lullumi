import { Button, type ButtonProps } from '@reactive/silk-native';
import { Link, type Href } from 'expo-router';
import { StyleSheet, Text as Words } from 'react-native';

import { brand, playful } from '@/theme/palette';

import { buttonGlow } from './buttonGlow';
import { fluid } from './wide';

/** The page's main button, unless it is `soft`, to go beside that one, or `silver`, to sign up. */
interface Look {
  readonly soft?: boolean;
  readonly silver?: boolean;
}

/** A glowing link in the playful lettering. */
export function SparkLink({
  href,
  onPress,
  children,
  ...look
}: Look & {
  readonly href: Href;
  readonly onPress?: () => void;
  readonly children: string;
}) {
  return (
    <Link href={href} onPress={onPress} asChild>
      <SparkButton {...look}>{children}</SparkButton>
    </Link>
  );
}

/** The same as a button, for what stays on the page. */
export function SparkButton({
  soft = false,
  silver = false,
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
      style={silver ? styles.silver : soft ? buttonGlow.bright : styles.spark}
    >
      <Words style={silver ? styles.darkWords : soft ? styles.words : styles.lightWords}>
        {children}
      </Words>
    </Button>
  );
}

const words = { fontFamily: playful, fontSize: fluid(19, 1.35, 25), fontWeight: 600 } as const;

const styles = StyleSheet.create({
  // One plain style: a list of them gets lost on its way through the link.
  spark: { ...StyleSheet.flatten(buttonGlow.bright), backgroundImage: brand.spark },
  silver: { ...StyleSheet.flatten(buttonGlow.bright), backgroundImage: brand.silver },
  words,
  darkWords: { ...words, color: brand.night },
  // Light in dark mode too, where a button's own words are dark.
  lightWords: { ...words, color: brand.moonlight },
});
