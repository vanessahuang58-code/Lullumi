import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemeRoot } from '@/theme/ThemeRoot';

import { BackgroundMusic } from './music';
import { useTimeOfDay } from './useMode';

/**
 * The app's look for the time of day: Day follows the device's light or dark
 * look, Night is always the night sky. A grown-up can lay a warm filter over
 * Night mode that takes out much of the screen's blue light.
 */
export function ModeRoot({ children }: { readonly children: ReactNode }) {
  const { mode, settings } = useTimeOfDay();
  const night = mode === 'night';
  const warm = night && settings?.warmLight === true;
  return (
    <ThemeRoot night={night}>
      <View style={styles.fill}>
        <BackgroundMusic mode={mode} on={settings?.music === true}>
          {children}
        </BackgroundMusic>
        {/* Always here, so turning it on or off never rebuilds the screens under it. */}
        <View pointerEvents="none" style={[styles.warm, !warm && styles.off]} />
      </View>
    </ThemeRoot>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  /** Multiplying by this peach keeps reds, softens greens and cuts blue to about half. */
  warm: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#ffc78a',
    mixBlendMode: 'multiply',
  },
  off: { display: 'none' },
});
