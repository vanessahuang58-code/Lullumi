import { useController, useSuspense } from '@data-client/react';
import { useState } from 'react';

import { useWorldMood } from '@/ui/worldMood';

import { nightShiftDevice } from './nightShift';
import { NightShiftHelp } from './NightShiftHelp';
import {
  getModeSettings,
  saveModeSettings,
  type ModeChoice,
  type ModeSettingsValues,
} from './settings';
import type { TimeOfDay } from './time';
import { useModeOf, useTimeOfDay } from './useMode';

/** Labels for each choice a grown-up can make. */
export const modeChoiceText: Readonly<Record<ModeChoice, string>> = {
  auto: '🕖 Auto',
  day: '☀️ Day',
  night: '🌙 Night',
};

/**
 * The grown-up's saved settings, and `choose` to save Day, Night or Auto, which
 * also lets go of a vibe picked this visit. Turning to Night offers the Night
 * Shift helper, until the grown-up says not to ask again.
 */
export function useModeChoice() {
  const ctrl = useController();
  const settings = useSuspense(getModeSettings);
  const modeOf = useModeOf();
  const { mode } = useTimeOfDay();
  const [, pickMood] = useWorldMood();
  const [helping, setHelping] = useState(false);
  const device = nightShiftDevice();

  function update(values: Partial<ModeSettingsValues>) {
    void ctrl.fetch(saveModeSettings, values);
  }

  function choose(choice: ModeChoice) {
    update({ choice });
    pickMood(undefined);
    offerNightShift(modeOf(choice));
  }

  /** Call as the app turns to `next`: only turning from Day to Night offers it. */
  function offerNightShift(next: TimeOfDay) {
    if (mode === 'day' && next === 'night' && settings.askNightShift && device) setHelping(true);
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

  return { settings, choose, update, offerNightShift, help };
}
