import { useController, useSuspense } from '@data-client/react';
import { useState } from 'react';

import { nightShiftDevice } from './nightShift';
import { NightShiftHelp } from './NightShiftHelp';
import {
  getModeSettings,
  saveModeSettings,
  type ModeChoice,
  type ModeSettingsValues,
} from './settings';
import { useModeOf } from './useMode';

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
  const modeOf = useModeOf();
  const [helping, setHelping] = useState(false);
  const device = nightShiftDevice();

  function update(values: Partial<ModeSettingsValues>) {
    void ctrl.fetch(saveModeSettings, { ...modeValues(settings), ...values });
  }

  function choose(choice: ModeChoice) {
    const wasNight = modeOf(settings.choice) === 'night';
    update({ choice });
    if (!wasNight && modeOf(choice) === 'night' && settings.askNightShift && device) {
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

  return { settings, modeOf, choose, update, help };
}

function modeValues(settings: ModeSettingsValues): ModeSettingsValues {
  const { choice, nightInteraction, storiesPerNight, music, lightsOff, warmLight, askNightShift } =
    settings;
  return { choice, nightInteraction, storiesPerNight, music, lightsOff, warmLight, askNightShift };
}
