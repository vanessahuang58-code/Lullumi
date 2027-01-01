import { useController, useSuspense } from '@data-client/react';
import { a11yState, Pressable, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { type ReactNode, Suspense } from 'react';
import { StyleSheet, View } from 'react-native';

import { useSignedIn } from '@/account/useSignedIn';
import { getSafetyLog, needsGrownUp } from '@/safety/safetyNotes';
import { brand } from '@/theme/palette';

import { saveModeSettings } from './settings';
import { useTimeOfDay } from './useMode';

/** With the mark that asks for a plain character: iPhones would draw a gray emoji. */
const gear = '\u2699\uFE0E';

/**
 * Turns the background music on or off, and remembers it: the same setting as
 * the grown-ups' page. The sounds of taps go off with it; the
 * storyteller's voice and other sounds go on.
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

/**
 * Opens Settings, which starts with a question for grown-ups. Only for a
 * family with an account, to keep a visitor's first look simple: they find
 * Settings at the foot of the front page. A dot asks for a look when the story
 * maker has left notes that need one.
 */
export function SettingsButton() {
  if (!useSignedIn()) return null;
  return (
    <Suspense fallback={<Gear />}>
      <GearWithAlert />
    </Suspense>
  );
}

function GearWithAlert() {
  return <Gear alert={needsGrownUp(useSuspense(getSafetyLog))} />;
}

function Gear({ alert = false }: { readonly alert?: boolean }) {
  return (
    <Link href="/grown-ups" asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={alert ? 'Settings: new notes to read' : 'Settings'}
        style={styles.button}
      >
        <Text style={styles.gear} accessible={false}>
          {gear}
        </Text>
        {alert && <View style={styles.alert} />}
      </Pressable>
    </Link>
  );
}

/** Settings and music in a page's top right corner. Goes after the content, so the page's own controls come first. */
export function MusicCorner({ children }: { readonly children?: ReactNode }) {
  return (
    <View style={styles.corner}>
      <SettingsButton />
      <MusicButton />
      {children}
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
  gear: { color: brand.moonlight, fontSize: 25, lineHeight: 32 },
  alert: {
    position: 'absolute',
    top: -1,
    right: -1,
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: brand.moonlight,
    boxShadow: `0 0 0 2px ${brand.violet}, 0 0 8px ${brand.silverGlow}`,
  },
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
