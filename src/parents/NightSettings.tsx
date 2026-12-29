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

/** Hours move half an hour at a time. */
const halfHour = 0.5;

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
          <Row label="Night starts">
            <Count
              label="Night starts"
              value={nightFrom}
              {...hoursRange.nightFrom}
              step={halfHour}
              say={clockHour}
              disabled={!byClock}
              onChange={(hour) => update({ nightFrom: hour })}
            />
          </Row>
          <Row label="Morning starts">
            <Count
              label="Morning starts"
              value={dayFrom}
              {...hoursRange.dayFrom}
              step={halfHour}
              say={clockHour}
              disabled={!byClock}
              onChange={(hour) => update({ dayFrom: hour })}
            />
          </Row>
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
          <Row label="Weekend night starts">
            <Count
              label="Weekend night starts"
              value={weekendNightFrom}
              {...hoursRange.nightFrom}
              step={halfHour}
              say={clockHour}
              disabled={!byClock}
              onChange={(hour) => update({ weekendNightFrom: hour })}
            />
          </Row>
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
