import { useSuspense } from '@data-client/react';

import {
  modeChoices,
  nightInteractions,
  storiesPerNightRange,
  type ModeChoice,
  type NightInteraction,
} from '@/modes/settings';
import { clockHour, hoursRange } from '@/modes/time';
import { useModeChoice } from '@/modes/useModeChoice';
import { getReaderSettings } from '@/reader/settings';

import { Count, Group, OpenRow, Pick, Row, SwitchRow } from './controls';
import { hoursInWords, wordsFor } from './words';

const choiceText: Readonly<Record<ModeChoice, string>> = {
  auto: 'Automatic',
  day: 'Day',
  night: 'Night',
};

const interactionText: Readonly<Record<NightInteraction, string>> = {
  listen: 'Just listen',
  little: 'One choice',
  full: 'Every choice',
};

/** When night comes and what bedtime is like. Each choice saves as it is made. */
export function NightSettings() {
  const { settings, choose, update, help } = useModeChoice();
  const { child, Child } = wordsFor(useSuspense(getReaderSettings).name);
  const { nightFrom, dayFrom, weekendNightFrom, storiesPerNight } = settings;
  // The hours only count while the clock decides.
  const byClock = settings.choice === 'auto';

  return (
    <>
      <Group title="When">
        <Row
          label="Day or night"
          help={byClock ? undefined : 'It stays this way until you pick Automatic.'}
          under
        >
          <Pick
            label="Day or night"
            options={modeChoices.map((value) => ({ value, text: choiceText[value] }))}
            value={settings.choice}
            onChange={choose}
          />
        </Row>
        <OpenRow label="Bedtime hours" value={hoursInWords(settings)}>
          <HourRow
            label="Night starts"
            value={nightFrom}
            range={hoursRange.nightFrom}
            disabled={!byClock}
            onChange={(hour) => update({ nightFrom: hour })}
          />
          <HourRow
            label="Morning starts"
            value={dayFrom}
            range={hoursRange.dayFrom}
            disabled={!byClock}
            onChange={(hour) => update({ dayFrom: hour })}
          />
        </OpenRow>
        <SwitchRow
          label="Different on weekends"
          help="For Friday and Saturday nights."
          checked={weekendNightFrom !== null}
          disabled={!byClock}
          onChange={(different) =>
            update({
              weekendNightFrom: different
                ? Math.min(nightFrom + 1, hoursRange.nightFrom.max)
                : null,
            })
          }
        />
        {weekendNightFrom === null ? null : (
          <HourRow
            label="Weekend night starts"
            value={weekendNightFrom}
            range={hoursRange.nightFrom}
            disabled={!byClock}
            onChange={(hour) => update({ weekendNightFrom: hour })}
          />
        )}
      </Group>
      <Group title="Bedtime books">
        <Row label="Books each night" help="Then the stories sleep until tomorrow.">
          <Count
            label="Books each night"
            value={storiesPerNight}
            {...storiesPerNightRange}
            onChange={(count) => update({ storiesPerNight: count })}
          />
        </Row>
        <Row label={`What ${child} does`} under>
          <Pick
            label={`What ${child} does`}
            options={nightInteractions.map((value) => ({ value, text: interactionText[value] }))}
            value={settings.nightInteraction}
            onChange={(nightInteraction) => update({ nightInteraction })}
          />
        </Row>
      </Group>
      <Group title="Falling asleep">
        <SwitchRow
          label="Gentle goodnight"
          help={
            storiesPerNight > 1
              ? `Asks “Are you tired yet?” near the last book. ${Child} can say no.`
              : 'Needs 2 or more books each night.'
          }
          checked={settings.sleepyNudges}
          disabled={storiesPerNight === 1}
          onChange={(sleepyNudges) => update({ sleepyNudges })}
        />
        <SwitchRow
          label="Music"
          help="Lullabies at night, playful tunes by day."
          checked={settings.music}
          onChange={(music) => update({ music })}
        />
        <SwitchRow
          label="Pages get dimmer at the end"
          help={`${settings.sleepyNudges && storiesPerNight > 1 ? 'The night’s last book ends' : 'Each book ends'} in the dark.`}
          checked={settings.lightsOff}
          onChange={(lightsOff) => update({ lightsOff })}
        />
        <SwitchRow
          label="Extra-warm night light"
          checked={settings.warmLight}
          onChange={(warmLight) => update({ warmLight })}
        />
        <SwitchRow
          label="Night Shift reminder"
          help="How to warm up the whole screen, when night begins."
          checked={settings.askNightShift}
          onChange={(askNightShift) => update({ askNightShift })}
        />
      </Group>
      {help}
    </>
  );
}

/** A time night or morning starts, moved half an hour at a time. */
function HourRow({
  label,
  value,
  range,
  disabled,
  onChange,
}: {
  readonly label: string;
  readonly value: number;
  readonly range: { readonly min: number; readonly max: number };
  readonly disabled: boolean;
  readonly onChange: (hour: number) => void;
}) {
  return (
    <Row label={label}>
      <Count
        label={label}
        value={value}
        min={range.min}
        max={range.max}
        step={0.5}
        say={clockHour}
        disabled={disabled}
        onChange={onChange}
      />
    </Row>
  );
}
