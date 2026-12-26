import { Button } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { StyleSheet, Text as Words } from 'react-native';

import { playful } from '@/theme/themes';

import { buttonGlow } from './buttonGlow';

/** Opens the library; `soft` beside a stronger button. */
export function LibraryButton({ soft = false }: { readonly soft?: boolean }) {
  return (
    <Link href="/library" asChild>
      <Button tone="accent" variant={soft ? 'soft' : 'solid'} size="lg" style={buttonGlow.bright}>
        {soft ? <Words style={styles.words}>📚 My library</Words> : '📚 My library'}
      </Button>
    </Link>
  );
}

const styles = StyleSheet.create({
  words: { fontFamily: playful, fontSize: 19, fontWeight: 600 },
});
