import { Button, type ButtonProps } from '@reactive/silk-native';
import { Link, type Href } from 'expo-router';
import { StyleSheet, Text as Words } from 'react-native';

import { brand } from '@/theme/palette';
import { playful } from '@/theme/themes';

import { buttonGlow } from './buttonGlow';

/** A glowing link in the playful lettering: the front page's main button, or `soft` beside it. */
export function SparkLink({
  href,
  soft = false,
  children,
}: {
  readonly href: Href;
  readonly soft?: boolean;
  readonly children: string;
}) {
  return (
    <Link href={href} asChild>
      <SparkButton soft={soft}>{children}</SparkButton>
    </Link>
  );
}

/** The same as a button, for what stays on the page. */
export function SparkButton({
  soft = false,
  children,
  ...rest
}: Omit<ButtonProps, 'children' | 'style' | 'tone' | 'variant' | 'size'> & {
  readonly soft?: boolean;
  readonly children: string;
}) {
  return (
    <Button
      {...rest}
      tone="accent"
      variant={soft ? 'soft' : 'solid'}
      size="lg"
      style={soft ? buttonGlow.bright : styles.spark}
    >
      <Words style={soft ? styles.words : styles.lightWords}>{children}</Words>
    </Button>
  );
}

const words = { fontFamily: playful, fontSize: 19, fontWeight: 600 } as const;

const styles = StyleSheet.create({
  // One plain style: a list of them gets lost on its way through the link.
  spark: { ...StyleSheet.flatten(buttonGlow.bright), backgroundImage: brand.spark },
  words,
  // Light in dark mode too, where a button's own words are dark.
  lightWords: { ...words, color: brand.moonlight },
});
