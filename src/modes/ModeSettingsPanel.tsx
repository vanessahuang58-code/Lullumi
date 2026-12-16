import { Button, Card, Inline, Stack, Switch, Text } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import { Choices } from '@/reader/Choices';

import { modeChoiceText, useModeChoice } from './ModeSwitch';
import { nightHours } from './time';
import {
  modeChoices,
  nightInteractions,
  storiesPerNightRange,
  type NightInteraction,
} from './settings';

const nightInteractionText: Readonly<Record<NightInteraction, string>> = {
  listen: '🎧 Just listen',
  little: '🌙 A little',
  full: '✨ Full',
};

const nightInteractionNote: Readonly<Record<NightInteraction, string>> = {
  listen: 'The narrator reads and the pages turn by themselves. No tapping, no choices.',
  little: 'The narrator reads every page. One gentle choice, then the story picks its own path.',
  full: 'The narrator reads every page, and your child makes every choice.',
};

/** The grown-up's Day and Night settings. */
export function ModeSettingsPanel() {
  const { settings, choose, update, help } = useModeChoice();
  const perNight = settings.storiesPerNight;
  return (
    <Stack gap="4">
      <Card padding="4" radius="lg">
        <Stack gap="3">
          <Choices
            label="Day or Night"
            options={modeChoices.map((value) => ({ value, text: modeChoiceText[value] }))}
            value={settings.choice}
            onChange={choose}
          />
          <Text role="bodySm" tone="secondary">
            {`Auto turns to Night at ${nightHours.from - 12}:00 pm and back to Day at ${nightHours.to}:00 am.`}
          </Text>
        </Stack>
      </Card>

      <Card padding="4" radius="lg">
        <Stack gap="3">
          <Choices
            label="At night, how much your child does"
            options={nightInteractions.map((value) => ({
              value,
              text: nightInteractionText[value],
            }))}
            value={settings.nightInteraction}
            onChange={(nightInteraction) => update({ nightInteraction })}
          />
          <Text role="bodySm" tone="secondary">
            {nightInteractionNote[settings.nightInteraction]}
          </Text>
        </Stack>
      </Card>

      <Card padding="4" radius="lg">
        <Inline justify="between" align="center" gap="3" wrap="nowrap">
          <Stack gap="1" style={styles.shrink}>
            <Text role="label" nativeID="per-night">
              📚 Stories per night
            </Text>
            <Text role="bodySm" tone="secondary">
              Then the stories go to sleep until tomorrow.
            </Text>
          </Stack>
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
        <Stack gap="4">
          <Toggle
            label="🎵 Background music"
            note="Lullabies at night, playful tunes by day."
            checked={settings.music}
            onChange={(music) => update({ music })}
          />
          <Toggle
            label="🌑 Lights-off listening"
            note="At night the screen fades dark on the last page while the voice keeps reading."
            checked={settings.lightsOff}
            onChange={(lightsOff) => update({ lightsOff })}
          />
          <Toggle
            label="🕯️ Extra-warm night light"
            note="A warm filter over Night mode that takes out much of the screen’s blue light."
            checked={settings.warmLight}
            onChange={(warmLight) => update({ warmLight })}
          />
          <Toggle
            label="🌙 Night Shift reminder"
            note="When you switch to Night, show how to turn on the device’s Night Shift too."
            checked={settings.askNightShift}
            onChange={(askNightShift) => update({ askNightShift })}
          />
        </Stack>
      </Card>
      {help}
    </Stack>
  );
}

function Toggle({
  label,
  note,
  checked,
  onChange,
}: {
  readonly label: string;
  readonly note: string;
  readonly checked: boolean;
  readonly onChange: (checked: boolean) => void;
}) {
  return (
    <Inline justify="between" align="center" gap="3" wrap="nowrap">
      <Stack gap="1" style={styles.shrink}>
        <Text role="label">{label}</Text>
        <Text role="bodySm" tone="secondary">
          {note}
        </Text>
      </Stack>
      <Switch checked={checked} accessibilityLabel={label} onCheckedChange={onChange} />
    </Inline>
  );
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  count: { minWidth: 32, textAlign: 'center' },
});
