import { Button, Card, Inline, Stack, Text } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import { Choices } from '@/ui/Choices';
import { SettingLabel, SettingSwitch } from '@/ui/InfoTip';

import { modeChoiceText, useModeChoice } from './useModeChoice';
import { clockHour, hoursRange, type DayHours } from './time';
import {
  modeChoices,
  nightInteractions,
  storiesPerNightRange,
  unfinishedBooksChoices,
  type NightInteraction,
} from './settings';

const nightInteractionText: Readonly<Record<NightInteraction, string>> = {
  listen: '🎧 Just listen',
  little: '🌙 A little',
  full: '✨ Full',
};

const nightInteractionAbout =
  'The narrator reads every page at night. Just listen: the pages turn by themselves, no tapping and no choices. A little: one gentle choice, then the story picks its own path. Full: your child makes every choice.';

/** The grown-up's Day and Night settings. */
export function ModeSettingsPanel() {
  const { settings, choose, update, help } = useModeChoice();
  const perNight = settings.storiesPerNight;
  return (
    <Stack gap="4">
      <Card padding="4" radius="lg">
        <Choices
          label="Day or Night"
          options={modeChoices.map((value) => ({ value, text: modeChoiceText[value] }))}
          value={settings.choice}
          onChange={choose}
          about={`Auto turns to Night at ${clockHour(settings.nightFrom)} and back to Day at ${clockHour(settings.dayFrom)}.`}
        />
      </Card>

      <Card padding="4" radius="lg">
        <Stack gap="4">
          <StartTime
            label="🌙 Night starts at"
            about="From then on, only bedtime stories open from your child's planet. Daytime sleeps."
            which="nightFrom"
            at={settings.nightFrom}
            onChange={update}
          />
          <StartTime
            label="☀️ Day starts at"
            about="From then on, daytime stories open again and Nighttime sleeps."
            which="dayFrom"
            at={settings.dayFrom}
            onChange={update}
          />
        </Stack>
      </Card>

      <Card padding="4" radius="lg">
        <Choices
          label="At night, how much your child does"
          options={nightInteractions.map((value) => ({
            value,
            text: nightInteractionText[value],
          }))}
          value={settings.nightInteraction}
          onChange={(nightInteraction) => update({ nightInteraction })}
          about={nightInteractionAbout}
        />
      </Card>

      <Card padding="4" radius="lg">
        <Inline justify="between" align="center" gap="3" wrap="nowrap">
          <SettingLabel
            label="📚 Stories per night"
            about="Then the stories go to sleep until tomorrow."
            nativeID="per-night"
          />
          <Inline gap="2" align="center" wrap="nowrap">
            <Button
              tone="accent"
              variant="soft"
              accessibilityLabel="One story fewer"
              disabled={perNight <= storiesPerNightRange.min}
              onPress={() => update({ storiesPerNight: perNight - 1 })}
            >
              −
            </Button>
            <Text role="headingLg" accessibilityLabelledBy="per-night" style={styles.count}>
              {String(perNight)}
            </Text>
            <Button
              tone="accent"
              variant="soft"
              accessibilityLabel="One story more"
              disabled={perNight >= storiesPerNightRange.max}
              onPress={() => update({ storiesPerNight: perNight + 1 })}
            >
              +
            </Button>
          </Inline>
        </Inline>
      </Card>

      <Card padding="4" radius="lg">
        <Choices
          label="🔖 Unfinished books at a time"
          options={unfinishedBooksChoices.map((value) => ({
            value: String(value),
            text: value === null ? 'No limit' : String(value),
          }))}
          value={String(settings.unfinishedBooks)}
          onChange={(picked) =>
            update({
              unfinishedBooks: unfinishedBooksChoices.find((value) => String(value) === picked),
            })
          }
          about="Then your child finishes one before opening another new book. Bedtime and daytime books count separately. Books they finished before always open, and you can swap one out."
        />
      </Card>

      <Card padding="4" radius="lg">
        <Stack gap="4">
          <SettingSwitch
            label="🔊 Read daytime books aloud"
            about="The storyteller reads each page as it opens. Bedtime books always do. Turn it off to read together yourselves; the speaker button still reads a page."
            checked={settings.readByDay}
            onChange={(readByDay) => update({ readByDay })}
          />
          <SettingSwitch
            label="🎵 Background music"
            about="Bouncy beats by day and floaty ones at night, with softer tunes inside stories."
            checked={settings.music}
            onChange={(music) => update({ music })}
          />
          <SettingSwitch
            label="🌑 Lights-off listening"
            about="At night the screen fades dark on the last page while the voice keeps reading."
            checked={settings.lightsOff}
            onChange={(lightsOff) => update({ lightsOff })}
          />
          <SettingSwitch
            label="🕯️ Extra-warm night light"
            about="A warm filter over Night mode that takes out much of the screen’s blue light."
            checked={settings.warmLight}
            onChange={(warmLight) => update({ warmLight })}
          />
          <SettingSwitch
            label="🌙 Night Shift reminder"
            about="When you switch to Night, show how to turn on the device’s Night Shift too."
            checked={settings.askNightShift}
            onChange={(askNightShift) => update({ askNightShift })}
          />
        </Stack>
      </Card>
      {help}
    </Stack>
  );
}

/** Half an hour at a time. */
const step = 0.5;

/** When Night or Day starts, moved earlier or later. */
function StartTime({
  label,
  about,
  which,
  at,
  onChange,
}: {
  readonly label: string;
  readonly about: string;
  readonly which: keyof DayHours;
  readonly at: number;
  readonly onChange: (hours: Partial<DayHours>) => void;
}) {
  const { min, max } = hoursRange[which];
  return (
    <Inline justify="between" align="center" gap="3" wrap="wrap">
      <SettingLabel label={label} about={about} nativeID={which} />
      <Inline gap="2" align="center" wrap="nowrap">
        <Button
          tone="accent"
          variant="soft"
          accessibilityLabel={which === 'nightFrom' ? 'Night earlier' : 'Day earlier'}
          disabled={at <= min}
          onPress={() => onChange({ [which]: at - step })}
        >
          −
        </Button>
        <Text role="headingLg" accessibilityLabelledBy={which} style={styles.time}>
          {clockHour(at)}
        </Text>
        <Button
          tone="accent"
          variant="soft"
          accessibilityLabel={which === 'nightFrom' ? 'Night later' : 'Day later'}
          disabled={at >= max}
          onPress={() => onChange({ [which]: at + step })}
        >
          +
        </Button>
      </Inline>
    </Inline>
  );
}

const styles = StyleSheet.create({
  time: { minWidth: 104, textAlign: 'center' },
  count: { minWidth: 32, textAlign: 'center' },
});
