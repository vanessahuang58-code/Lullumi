import { useController, useSuspense } from '@data-client/react';
import { Button, Pressable, Text, SilkProvider } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { setSoundsOff, useSoundsOff } from '@/crew/sounds';
import { getModeSettings, saveModeSettings } from '@/modes/settings';
import type { TimeOfDay } from '@/modes/time';
import { getSafetyLog, needsGrownUp } from '@/safety/safetyNotes';
import { brand, playful } from '@/theme/palette';
import { themes } from '@/theme/themes';
import { SettingSwitch } from '@/ui/InfoTip';
import { Livens } from '@/ui/Livens';
import { usePointed } from '@/ui/usePointed';
import { useWide } from '@/ui/wide';

import { lettering } from './FloatingPlace';
import { pane } from './pane';

/** With the mark that asks for a plain character: iPhones would draw a gray emoji. */
const gear = '\u2699\uFE0E';

/** Everything a parent decides, behind the question for grown-ups. A dot asks for a look at new notes. */
export function ParentControls() {
  const wide = useWide();
  const alert = needsGrownUp(useSuspense(getSafetyLog));
  return (
    <Livens round={24}>
      <Link href="/grown-ups" asChild>
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={alert ? 'Parent controls: new notes to read' : 'Parent controls'}
          style={styles.button}
        >
          <Text style={styles.lock} accessible={false}>
            🔒
          </Text>
          <Text style={styles.name}>{wide ? 'Parent controls' : 'Parents'}</Text>
          {alert && <View style={styles.alert} />}
        </Pressable>
      </Link>
    </Livens>
  );
}

/**
 * What anyone may change, even the child: music, sounds, and the tips again. Just a big cog; its
 * name shows while it is pointed at (Vanessa, 12-29).
 */
export function QuickSettings({
  time,
  onTips,
}: {
  readonly time: TimeOfDay;
  /** Shows the first visit's tips again; none while the window is too low for them. */
  readonly onTips: (() => void) | undefined;
}) {
  const { pointed, pointing } = usePointed();
  const ctrl = useController();
  const [open, setOpen] = useState(false);
  const { music } = useSuspense(getModeSettings);
  const soundsOff = useSoundsOff();
  return (
    <View>
      {open && (
        // The panel is dark by day too, so its words are always the night's light ones.
        <SilkProvider theme={themes.dark}>
          <View style={[pane, styles.panel]}>
            <SettingSwitch
              label="🎵 Music"
              checked={music}
              onChange={(on) => void ctrl.fetch(saveModeSettings, { music: on })}
            />
            <SettingSwitch
              label="🔔 Sounds"
              checked={!soundsOff}
              onChange={(on) => setSoundsOff(!on)}
            />
            <Button
              tone="accent"
              variant="soft"
              disabled={!onTips}
              onPress={() => {
                setOpen(false);
                onTips?.();
              }}
            >
              {onTips ? '💡 Show the tips' : '💡 Tips need a taller screen'}
            </Button>
          </View>
        </SilkProvider>
      )}
      {pointed && !open && (
        <View pointerEvents="none" style={styles.says}>
          <Text style={styles.name} numberOfLines={1}>
            Settings
          </Text>
        </View>
      )}
      <View {...pointing}>
        <Livens>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Settings"
            accessibilityState={{ expanded: open }}
            onPress={() => setOpen(!open)}
            style={styles.cog}
          >
            <Text style={[styles.bigGear, lettering(time, 30, '#c9b8ff')]} accessible={false}>
              {gear}
            </Text>
          </Pressable>
        </Livens>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    minWidth: 48,
    paddingHorizontal: 11,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: brand.silverEdge,
    backgroundColor: brand.noteGlass,
  },
  lock: { fontSize: 17, lineHeight: 24 },
  cog: { width: 60, height: 56, alignItems: 'center', justifyContent: 'center' },
  bigGear: { fontSize: 54, lineHeight: 56 },
  says: {
    position: 'absolute',
    right: 0,
    bottom: 62,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: brand.silverEdge,
    backgroundColor: brand.noteGlass,
  },
  name: { fontFamily: playful, fontSize: 16, lineHeight: 22, color: brand.moonlight },
  alert: {
    position: 'absolute',
    top: -1,
    right: 4,
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: brand.moonlight,
    boxShadow: `0 0 0 2px ${brand.violet}, 0 0 8px ${brand.silverGlow}`,
  },
  panel: {
    position: 'absolute',
    right: 0,
    bottom: 66,
    width: 220,
    gap: 14,
    padding: 18,
    borderRadius: 22,
  },
});
