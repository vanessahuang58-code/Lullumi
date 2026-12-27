import { useController } from '@data-client/react';
import { a11yState, Pressable, Text } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { brand } from '@/theme/palette';

import { saveModeSettings } from './settings';
import { useTimeOfDay } from './useMode';

/**
 * Turns the background music on or off, and remembers it: the same setting as
 * the grown-ups' page. The storyteller's voice and other sounds go on.
 */
export function MusicButton() {
  const ctrl = useController();
  // On until the saved settings are read, as in the web's pre-rendered page.
  const on = useTimeOfDay().settings?.music ?? true;
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel="Music"
      {...a11yState({ checked: on })}
      onPress={() => void ctrl.fetch(saveModeSettings, { music: !on })}
      style={styles.button}
    >
      <Text style={styles.note} accessible={false}>
        ♫
      </Text>
      {on ? null : <View style={styles.slash} />}
    </Pressable>
  );
}

/** The button in a page's top right corner. Goes after the content, so the page's own controls come first. `children` go beside it. */
export function MusicCorner({ children }: { readonly children?: ReactNode }) {
  return (
    <View style={styles.corner}>
      {children}
      <MusicButton />
    </View>
  );
}

const styles = StyleSheet.create({
  corner: { position: 'absolute', top: 8, right: 12, flexDirection: 'row', gap: 8 },
  // Dark glass, so it reads on the sky, on cream paper and over a picture.
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: brand.silverEdge,
    backgroundColor: brand.noteGlass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  note: { color: brand.moonlight, fontSize: 27, lineHeight: 32 },
  slash: {
    position: 'absolute',
    width: 34,
    height: 2,
    borderRadius: 2,
    backgroundColor: brand.moonlight,
    // Parts it from the note under it.
    boxShadow: `0 0 0 1px ${brand.twilight}`,
    transform: [{ rotate: '45deg' }],
  },
});
