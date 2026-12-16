import { useController, useSuspense } from '@data-client/react';
import { a11yState, Button, Inline } from '@reactive/silk-native';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { nightShiftDevice } from './nightShift';
import { NightShiftHelp } from './NightShiftHelp';
import {
  getModeSettings,
  saveModeSettings,
  type ModeChoice,
  type ModeSettingsValues,
} from './settings';
import { timeOfDay, type TimeOfDay } from './time';
import { useNow } from './useMode';

/** Labels for each choice a grown-up can make. */
export const modeChoiceText: Readonly<Record<ModeChoice, string>> = {
  auto: '🕖 Auto',
  day: '☀️ Day',
  night: '🌙 Night',
};

/**
 * Saves a Day or Night choice. Switching to Night offers the Night Shift
 * helper, until the grown-up says not to ask again.
 */
export function useModeChoice() {
  const ctrl = useController();
  const settings = useSuspense(getModeSettings);
  const now = useNow();
  const [helping, setHelping] = useState(false);
  const device = nightShiftDevice();

  function update(values: Partial<ModeSettingsValues>) {
    void ctrl.fetch(saveModeSettings, { ...settingsValues(settings), ...values });
  }

  function choose(choice: ModeChoice) {
    const wasNight = timeOfDay(settings.choice, now) === 'night';
    update({ choice });
    if (!wasNight && timeOfDay(choice, now) === 'night' && settings.askNightShift && device) {
      setHelping(true);
    }
  }

  const help =
    helping && device ? (
      <NightShiftHelp
        device={device}
        onClose={() => setHelping(false)}
        onNeverAsk={() => {
          setHelping(false);
          update({ askNightShift: false });
        }}
      />
    ) : null;

  return { settings, now, choose, update, help };
}

export function settingsValues(settings: ModeSettingsValues): ModeSettingsValues {
  const { choice, nightInteraction, storiesPerNight, music, lightsOff, warmLight, askNightShift } =
    settings;
  return { choice, nightInteraction, storiesPerNight, music, lightsOff, warmLight, askNightShift };
}

/** Home's big Day / Night switch: one tap for the time of day. */
export function ModeSwitch() {
  const { settings, now, choose, help } = useModeChoice();
  return (
    <>
      <DayNight mode={timeOfDay(settings.choice, now)} onChoose={choose} />
      {help}
    </>
  );
}

/** The switch, shown still until the saved settings are read. */
export function ModeSwitchWaiting() {
  return <DayNight mode={undefined} onChoose={undefined} />;
}

function DayNight({
  mode,
  onChoose,
}: {
  readonly mode: TimeOfDay | undefined;
  readonly onChoose: ((choice: ModeChoice) => void) | undefined;
}) {
  return (
    <Inline gap="2" wrap="nowrap" accessibilityRole="radiogroup" accessibilityLabel="Day or Night">
      {(['day', 'night'] as const).map((value) => {
        const selected = value === mode;
        return (
          <Button
            key={value}
            tone="accent"
            variant={selected ? 'solid' : 'soft'}
            size="lg"
            accessibilityRole="radio"
            {...a11yState({ checked: selected })}
            style={styles.half}
            disabled={onChoose === undefined}
            onPress={() => onChoose?.(value)}
          >
            {modeChoiceText[value]}
          </Button>
        );
      })}
    </Inline>
  );
}

const styles = StyleSheet.create({ half: { flex: 1 } });
