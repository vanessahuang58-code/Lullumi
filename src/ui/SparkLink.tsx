import { Button } from '@reactive/silk-native';
import { Link, type Href } from 'expo-router';
import { StyleSheet, Text as Words } from 'react-native';

import { brand } from '@/theme/palette';
import { playful } from '@/theme/themes';

import { buttonGlow } from './buttonGlow';

/** The front page's main button: a glowing link in the playful lettering. */
export function SparkLink({ href, children }: { readonly href: Href; readonly children: string }) {
  return (
    <Link href={href} asChild>
      <Button tone="accent" size="lg" style={styles.spark}>
        {/* Light words in dark mode too, where a button's own are dark. */}
        <Words style={styles.words}>{children}</Words>
      </Button>
    </Link>
  );
}

const styles = StyleSheet.create({
  // One plain style: a list of them gets lost on its way through the link.
  spark: { ...StyleSheet.flatten(buttonGlow.bright), backgroundImage: brand.spark },
  words: { fontFamily: playful, fontSize: 19, fontWeight: 600, color: brand.moonlight },
});
